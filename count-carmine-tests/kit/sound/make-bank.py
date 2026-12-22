#!/usr/bin/env python3
"""make-bank.py <folder with the unpacked collections> <index.html>

Cuts the recordings named in takes.txt (beside this file), gives the takes of one name one loudness, joins them into one sound file (AAC),
and puts that file (the text block "smpd") and the table of takes (SMPI) into index.html. Needs a Mac (afconvert, clang).
The collections and where they come from: docs/sound-credits.md. Each is unpacked into its own folder, named as in PACKS below.

takes.txt, one line per name:   name: source[@start-end][*fade] source ...
  source  = letter of the collection / file name without its ending; start and end in seconds, counted from where the sound begins; fade in seconds
"""
import array, base64, math, os, re, subprocess, sys, tempfile, wave

HERE = os.path.dirname(os.path.abspath(__file__))
SR, MARK, FIRST, GAP, TARGET, PEAK = 44100, .05, .16, .045, -17., -1.5
PACKS = {'k': 'kn-rpg', 'u': 'kn-ui', 'r': 'rd-rpg', 'c': 'rd-creature1', 'd': 'rd-creature2', 'm': 'rd-metalwood', 'b': 'rd-break', 'w': 'rd-water',
         'a': 'rd-100a', 'v': 'rd-100b', 'g': 'rd-bang', 't': 'rd-mud', 'p': 'ad-rpg', 's': 'ad-swish', 'q': 'ad-battle'}
SHORT = {'b': 'bfh1_', 'v': 'sfx100v2_', 's': 'swish-'}          # what the names in takes.txt leave out


def die(msg):
    raise SystemExit('error: ' + msg)


def index(folder):
    """pack/name -> path of the sound. In the RPG Sound Pack (ad-rpg) the name starts with its folder: battle_swing"""
    out = {}
    for pack in PACKS.values():
        for r, _, fs in os.walk(os.path.join(folder, pack)):
            if '__MACOSX' in r:
                continue
            for f in fs:
                b, e = os.path.splitext(f)
                if e.lower() in ('.ogg', '.wav', '.mp3', '.flac') and not f.startswith('._'):
                    out[pack + '/' + re.sub(r'[^A-Za-z0-9_.-]+', '-', (os.path.basename(r) + '_' if pack == 'ad-rpg' else '') + b)] = os.path.join(r, f)
    return out


def read(path, tmp):
    p = os.path.join(tmp, 'x.wav')
    subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@44100', '-c', '1', '--mix', path, p], check=True)
    with wave.open(p, 'rb') as w:
        a = array.array('h')
        a.frombytes(w.readframes(w.getnframes()))
    return a


def write(p, a):
    with wave.open(p, 'wb') as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(SR)
        w.writeframes(array.array('h', a).tobytes())


def onset(a):
    n = 88
    e = [math.sqrt(sum(x * x for x in a[i:i + n]) / n) for i in range(0, len(a) - n, n)]
    m = max(e)
    return next(i for i, x in enumerate(e) if x > m * .04) * n


def soft(v):
    a = abs(v) / 32768
    return v if a < .6 else (1 if v > 0 else -1) * 32768 * (.6 + .25 * math.tanh((a - .6) / .25))


def main(folder, page):
    files, takes = index(folder), []
    for ln in open(os.path.join(HERE, 'takes.txt'), encoding='utf-8'):
        ln = ln.split('#')[0].strip()
        if not ln:
            continue
        name, rest = ln.split(':', 1)
        for src in rest.split():
            m = re.match(r'^([a-z])/([A-Za-z0-9_-]+)(?:@([\d.]+)-([\d.]+))?(?:\*([\d.]+))?$', src)
            if not m or m.group(1) not in PACKS:
                die(f'cannot read "{src}" in takes.txt')
            k = PACKS[m.group(1)] + '/' + SHORT.get(m.group(1), '') + m.group(2)
            if k not in files:
                die(f'{k} is not in {folder} (see docs/sound-credits.md for the collections)')
            takes.append((name.strip(), files[k], float(m.group(3) or 0), float(m.group(4) or 9), float(m.group(5) or .02)))
    with tempfile.TemporaryDirectory() as tmp:
        lev = os.path.join(tmp, 'lev')
        subprocess.run(['clang', '-O2', '-o', lev, os.path.join(HERE, 'lev.c')], check=True)

        def level(paths):
            t = subprocess.run([lev] + paths, capture_output=True, text=True, check=True).stdout.strip().split('\n')
            return {q[0]: (float(q[2]), float(q[3])) for q in (l.split('\t') for l in t)}
        # a recording that several names use is stored once, as long as the longest of them needs it; a shorter use stops early and fades there
        longest = {}
        for name, path, s0, s1, fade in takes:
            if (path, s0) not in longest or s1 > longest[path, s0][0]:
                longest[path, s0] = (s1, fade)
        cut = []
        for i, ((path, s0), (s1, fade)) in enumerate(longest.items()):
            a = read(path, tmp)
            o = max(0, onset(a) - 90)
            x = a[o + int(s0 * SR):o + int(min(s1, 9) * SR)]
            n = 441                                              # the tail ends where all that follows is 46 dB under the loudest
            e = [max(abs(v) for v in x[i:i + n]) for i in range(0, max(1, len(x) - n), n)]
            pk, k = max(e), len(e) - 1
            while k > 1 and e[k] < pk * .005:
                k -= 1
            x = list(x[:min(len(x), (k + 2) * n)])
            f = min(int(fade * SR), len(x) // 2)
            for j in range(f):
                x[len(x) - 1 - j] = int(x[len(x) - 1 - j] * (j / f))
            if s0 > 0:
                for j in range(min(44, len(x))):
                    x[j] = int(x[j] * j / 44)
            p = os.path.join(tmp, 't%d.wav' % i)
            write(p, x)
            cut.append(((path, s0), p, x))
        lv = level([c[1] for c in cut])
        wav = {k: p for k, p, x in cut}
        plain, group = {}, {}                                    # one loudness for the takes of one name: what most of them reach untouched
        for k, p, x in cut:
            pk, a = lv[os.path.basename(p)]
            plain[p] = min(TARGET - a, PEAK - pk)
        for name, path, s0, s1, fade in takes:
            p = wav[path, s0]
            group.setdefault(name, []).append(lv[os.path.basename(p)][1] + plain[p])
        goal = {k: min(TARGET, sorted(v)[len(v) // 2]) for k, v in group.items()}
        tot = array.array('h', [0] * int(FIRST * SR))
        for i in range(44):                                      # the marker: a 1 ms wiggle centred on 0.050 s (snMarker finds it)
            tot[int(MARK * SR) - 22 + i] = int(26000 * math.sin(math.pi * i / 44) * (1 if i < 22 else -1))
        def gain(name, p):                                       # in dB; a take with sharp peaks gets there with its peaks rounded, by 5 dB at most
            return min(goal[name] - lv[os.path.basename(p)][1], plain[p] + 5)
        first, at = {}, {}
        for name, path, s0, s1, fade in takes:
            first.setdefault((path, s0), name)
        for k, p, x in cut:
            f = 10 ** (gain(first[k], p) / 20)
            y = [max(-32767, min(32767, int(round(soft(v * f))))) for v in x]
            at[k] = (len(tot), len(y))
            tot.extend(y)
            tot.extend([0] * int(GAP * SR))
        tab = {}                                                 # name -> [start ms, length ms] and, for a shared recording, [.., fade ms, times this loud]
        for name, path, s0, s1, fade in takes:
            st, n = at[path, s0]
            m = min(n, int((min(s1, 9) - s0) * SR))
            e = [round(st / SR * 1000, 1), round(m / SR * 1000)]
            r = round(10 ** ((gain(name, wav[path, s0]) - gain(first[path, s0], wav[path, s0])) / 20), 2)
            if m < n or r != 1:
                e += [round(fade * 1000) if m < n else 0]
                if r != 1:
                    e += [r]
            tab.setdefault(name, []).append(e)
        write(os.path.join(tmp, 'bank.wav'), tot)
        m4a = os.path.join(tmp, 'bank.m4a')
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', '-q', '127', '-s', '2', os.path.join(tmp, 'bank.wav'), m4a], check=True)
        raw = bytearray(open(m4a, 'rb').read())
        for kind in (b'mvhd', b'tkhd', b'mdhd'):                 # no date stamps: the same recordings always give the same file
            at = raw.index(kind) + 8
            raw[at:at + 8] = bytes(8)
    b = base64.b64encode(raw).decode()
    text = '\n'.join(b[i:i + 120] for i in range(0, len(b), 120)) + '\n'
    table = '{' + ',\n '.join(k + ':' + str([[int(q) if q == int(q) else q for q in e] for e in v]).replace(' ', '') for k, v in tab.items()) + '}'
    s = open(page, encoding='utf-8').read()
    i = s.index('const SMPI={') + 11
    j = s.index('};', i) + 1
    s = s[:i] + table + s[j:]
    i = s.index('id="smpd">\n') + 11
    j = s.index('</script>', i)
    s = s[:i] + text + s[j:]
    open(page, 'w', encoding='utf-8').write(s)
    print(f'{len(tab)} names, {len(takes)} takes from {len(cut)} recordings, {len(tot) / SR:.1f} s, {len(raw)} bytes of sound; written into {page}')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(2)
    main(sys.argv[1], sys.argv[2])
