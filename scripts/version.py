#!/usr/bin/env python3
"""Keeps the version in step everywhere it is written.

The game's version is `const VERSION` in count-carmine/index.html (the game reads it there, also offline).
version.json at the top of the repository is a record of it that people, tools and the app's build can read,
plus what each platform (web, tauri) has really been given. This script writes them all, and checks them.

  python3 scripts/version.py check                   fails if any of them disagree (every pull request runs this)
  python3 scripts/version.py set 1.8.0-beta.1        the owner raises the version: index.html, version.json, tauri.conf.json
  python3 scripts/version.py shipped web 1.8.0-beta.1     record what a platform now has (after copying it to the public link,
  python3 scripts/version.py shipped tauri 1.8.0-beta.1   or after the app's release is published)
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME = os.path.join(ROOT, 'count-carmine', 'index.html')
JSONF = os.path.join(ROOT, 'version.json')
TAURI = os.path.join(ROOT, 'count-carmine-app', 'src-tauri', 'tauri.conf.json')

STAGES = ['beta', 'pre', 'rc']                       # oldest to newest; no stage = final release
STAGE_NAMES = {'beta': 'Beta', 'pre': 'Pre-Release', 'rc': 'RC'}   # the same words as STAGE_NAMES in index.html
PLATFORMS = {
    'web': 'https://peterhao2003.github.io/count-carmine-game/ (index.html of peterhao2003/count-carmine-game)',
    'tauri': 'GitHub Releases of peterhao2003/peterhao2003 (tag v<version>); installed apps update from it',
}
VRX = re.compile(r'^(\d+)\.(\d+)\.(\d+)(?:-(beta|pre|rc)\.([1-9]\d*))?$')
GRX = re.compile(r"const VERSION='([^']*)'")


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


def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def write(p, s):
    with open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write(s)


def game_version():
    m = GRX.findall(read(GAME))
    if len(m) != 1:
        raise SystemExit(f"error: expected one const VERSION='...' in count-carmine/index.html, found {len(m)}")
    return m[0]


def load_json():
    if not os.path.exists(JSONF):
        raise SystemExit('error: version.json is missing (python3 scripts/version.py set <version> makes it)')
    return json.loads(read(JSONF))


def dump_json(d):
    write(JSONF, json.dumps(d, indent=2, ensure_ascii=False) + '\n')


def check():
    errs, warns = [], []
    v = game_version()
    try:
        parse(v)
    except ValueError as e:
        errs.append(f'index.html VERSION: {e}')
    d = load_json()
    if d.get('version') != v:
        errs.append(f"version.json says {d.get('version')!r} but index.html VERSION is {v!r}. "
                    "Change versions with: python3 scripts/version.py set <version>")
    elif not errs:
        for k, want in record(v).items():
            if d.get(k) != want:
                errs.append(f'version.json {k} is {d.get(k)!r}, should be {want!r} for {v}')
    if os.path.exists(TAURI):
        tv = json.loads(read(TAURI)).get('version')
        if tv != v:
            errs.append(f'count-carmine-app/src-tauri/tauri.conf.json version is {tv!r}, should be {v!r}')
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
    s = read(GAME)
    if len(GRX.findall(s)) != 1:
        raise SystemExit("error: expected one const VERSION='...' in count-carmine/index.html")
    write(GAME, GRX.sub(lambda _: f"const VERSION='{v}'", s, count=1))
    d = load_json() if os.path.exists(JSONF) else {}
    pl = d.get('platforms') or {}
    out = record(v)
    out['platforms'] = {p: {'version': (pl.get(p) or {}).get('version'), 'where': PLATFORMS[p]} for p in PLATFORMS}
    dump_json(out)
    if os.path.exists(TAURI):
        cfg = json.loads(read(TAURI))
        cfg['version'] = v
        write(TAURI, json.dumps(cfg, indent=2, ensure_ascii=False) + '\n')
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
