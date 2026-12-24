#!/usr/bin/env python3
"""The one place the version lives: count-carmine/version.json.

Nothing else holds the number. The game (index.html) and the desktop app read version.json when they start, and
count-carmine-app/src-tauri/tauri.conf.json is copied from it by this script, and docs/pictures/version.svg, the badge on
the project's front page (README.md), is drawn from it. Never edit version.json by hand.

  python3 scripts/version.py check                   fails if anything disagrees or index.html hardcodes a version (every pull request runs this)
  python3 scripts/version.py set 1.8.0-beta.1        the owner raises the version: version.json, tauri.conf.json and the badge
  python3 scripts/version.py shipped web 1.8.0-beta.1     record what a platform now has (after copying it to the public link,
  python3 scripts/version.py shipped tauri 1.8.0-beta.1   or after the app's release is published)
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME = os.path.join(ROOT, 'count-carmine', 'index.html')
JSONF = os.path.join(ROOT, 'count-carmine', 'version.json')
TAURI = os.path.join(ROOT, 'count-carmine-app', 'src-tauri', 'tauri.conf.json')

BADGE = os.path.join(ROOT, 'docs', 'pictures', 'version.svg')

STAGES = ['beta', 'pre', 'rc']                       # oldest to newest; no stage = final release
STAGE_NAMES = {'beta': 'Beta', 'pre': 'Pre-Release', 'rc': 'RC'}   # the same words as STAGE_NAMES in index.html
PLATFORMS = {
    'web': 'https://peterhao2003.github.io/count-carmine-game/ (index.html of peterhao2003/count-carmine-game)',
    'tauri': 'GitHub Releases of peterhao2003/peterhao2003 (tag v<version>); installed apps update from it',
}
VRX = re.compile(r'^(\d+)\.(\d+)\.(\d+)(?:-(beta|pre|rc)\.([1-9]\d*))?$')
HARD = re.compile(r"""(?:const|let|var)\s+VERSION\s*=\s*['"`]\s*v?\d""")   # a version number written into index.html


def parse(v):
    m = VRX.match(v or '')
    if not m:
        raise ValueError(f"'{v}' is not MAJOR.MINOR.PATCH, or MAJOR.MINOR.PATCH-beta.N / -pre.N / -rc.N")
    return m


def key(v):
    """Sort key: 1.8.0-beta.1 < 1.8.0-pre.1 < 1.8.0-rc.1 < 1.8.0."""
    m = parse(v)
    st = m.group(4)
    return (int(m.group(1)), int(m.group(2)), int(m.group(3)),
            STAGES.index(st) if st else len(STAGES), int(m.group(5) or 0))


def record(v):
    """The top of version.json, worked out from the version alone."""
    m = parse(v)
    num, st, n = f'{m.group(1)}.{m.group(2)}.{m.group(3)}', m.group(4) or '', int(m.group(5) or 0)
    return {
        'version': v,
        'number': num,
        'stage': st or 'release',
        'build': n,
        'prerelease': bool(st),
        'label': f'v{num} {STAGE_NAMES[st]} {n}' if st else f'v{num}',
    }


def badge(v):
    """The picture README.md shows, so that nobody has to change the number there by hand."""
    t = record(v)['label']
    w = 74 + 9 * len(t)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="28" viewBox="0 0 {w} 28" role="img" aria-label="Version {t}">'
            f'<title>Version {t}</title>'
            f'<path d="M6 .5H{w - 6}L{w - .5} 6V22L{w - 6} 27.5H6L.5 22V6Z" fill="#2a1430" stroke="#c98a1c"/>'
            f'<path d="M64 1H{w - 6}L{w - 1} 6V22L{w - 6} 27H64Z" fill="#8c1430"/>'
            '<g font-family="Georgia,serif" font-weight="700" font-size="13">'
            '<text x="12" y="18.5" fill="#d9c9e6">Version</text>'
            f'<text x="{(64 + w) / 2:g}" y="18.5" fill="#ffe39a" text-anchor="middle">{t}</text></g></svg>\n')


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def write(p, s):
    with open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(s)


def game_version():
    return load_json().get('version')


def load_json():
    if not os.path.exists(JSONF):
        raise SystemExit('error: count-carmine/version.json is missing (python3 scripts/version.py set <version> makes it)')
    return json.loads(read(JSONF))


def dump_json(d):
    write(JSONF, json.dumps(d, indent=2, ensure_ascii=False) + '\n')


def check():
    errs, warns = [], []
    d = load_json()
    v = d.get('version')
    try:
        parse(v)
    except ValueError as e:
        errs.append(f'version.json version: {e}')
    html = read(GAME)
    if HARD.search(html):
        errs.append("count-carmine/index.html writes a version into the page (const VERSION = '...'). "
                    "The version lives only in count-carmine/version.json; the page reads it. Remove it.")
    if "fetch('version.json'" not in html:
        errs.append("count-carmine/index.html does not read version.json any more (fetch('version.json'...)).")
    if not errs:
        for k, want in record(v).items():
            if d.get(k) != want:
                errs.append(f'version.json {k} is {d.get(k)!r}, should be {want!r} for {v}. Change versions with: python3 scripts/version.py set <version>')
    if os.path.exists(TAURI):
        tv = json.loads(read(TAURI)).get('version')
        if tv != v:
            errs.append(f'count-carmine-app/src-tauri/tauri.conf.json version is {tv!r}, should be {v!r}')
    if not errs and (not os.path.exists(BADGE) or read(BADGE) != badge(v)):
        errs.append('docs/pictures/version.svg (the badge in README.md) does not show this version. Run: python3 scripts/version.py set ' + v)
    pl = d.get('platforms')
    if not isinstance(pl, dict) or set(pl) != set(PLATFORMS):
        errs.append(f'version.json platforms must list exactly: {", ".join(PLATFORMS)}')
    else:
        for p, e in pl.items():
            sv = e.get('version') if isinstance(e, dict) else None
            if sv is None:
                continue
            try:
                if not errs and key(sv) > key(v):
                    errs.append(f'platforms.{p} has {sv}, newer than the version itself ({v})')
            except ValueError as ex:
                errs.append(f'platforms.{p}.version: {ex}')
    # a warning only: the newest tag in git should not be newer than the version
    try:
        tags = subprocess.run(['git', 'tag', '-l', 'v*'], cwd=ROOT, capture_output=True, text=True).stdout.split()
        good = [t[1:] for t in tags if VRX.match(t[1:])]
        if good and not errs:
            top = max(good, key=key)
            if key(top) > key(v):
                warns.append(f'tag v{top} is newer than VERSION {v}: the next build should be numbered above it')
    except OSError:
        pass
    for w in warns:
        print('warning:', w)
    if errs:
        for e in errs:
            print('error:', e)
        return 1
    print('ok', v, '|', ', '.join(f"{p} {pl[p].get('version') or 'not shipped'}" for p in PLATFORMS))
    return 0


def set_version(v):
    try:
        parse(v)
    except ValueError as e:
        raise SystemExit(f'error: {e}')
    d = load_json() if os.path.exists(JSONF) else {}
    pl = d.get('platforms') or {}
    out = record(v)
    out['platforms'] = {p: {'version': (pl.get(p) or {}).get('version'), 'where': PLATFORMS[p]} for p in PLATFORMS}
    dump_json(out)
    if os.path.exists(TAURI):
        cfg = json.loads(read(TAURI))
        cfg['version'] = v
        write(TAURI, json.dumps(cfg, indent=2, ensure_ascii=False) + '\n')
    os.makedirs(os.path.dirname(BADGE), exist_ok=True)
    write(BADGE, badge(v))
    print('version is now', v)
    return check()


def shipped(p, v):
    if p not in PLATFORMS:
        raise SystemExit(f'error: platform must be one of: {", ".join(PLATFORMS)}')
    try:
        parse(v)
    except ValueError as e:
        raise SystemExit(f'error: {e}')
    d = load_json()
    if key(v) > key(game_version()):
        raise SystemExit(f'error: {v} is newer than the version itself ({game_version()}); nothing written')
    d.setdefault('platforms', {})[p] = {'version': v, 'where': PLATFORMS[p]}
    dump_json(d)
    print(f'{p} now has {v}')
    return check()


if __name__ == '__main__':
    a = sys.argv[1:]
    if a == ['check']:
        sys.exit(check())
    if len(a) == 2 and a[0] == 'set':
        sys.exit(set_version(a[1]))
    if len(a) == 3 and a[0] == 'shipped':
        sys.exit(shipped(a[1], a[2]))
    print(__doc__)
    sys.exit(2)
