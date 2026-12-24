#!/usr/bin/env python3
"""The knight's handwriting, "Carmine Hand", the font of the menus.

    python3 scripts/carmine-hand/build.py <out folder>

glyphs.js holds every letter as the way the pen goes (lists of points), make.js draws them with a broad nib on rough
paper and turns that into two TrueType files (hand.ttf, 400, and handb.ttf, 700), sample.js writes a sample picture.
It all runs in a hidden Chrome; set CHROME to its path if it is not where it usually is on a Mac.
The script also writes font-face.css: the two rules that stand at the top of the second <style> block of
count-carmine/index.html. To change a letter: change its points, run this, look at sample.png, replace the two rules."""
import base64, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
CHROME = os.environ.get('CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    out = os.path.abspath(sys.argv[1])
    os.makedirs(out, exist_ok=True)
    js = [open(os.path.join(HERE, n), encoding='utf-8').read() for n in ('glyphs.js', 'make.js', 'sample.js')]
    page = os.path.join(out, 'page.html')
    with open(page, 'w', encoding='utf-8') as f:
        f.write('<!doctype html><meta charset=utf8><body><script>window.__e=[];addEventListener("error",e=>__e.push(e.message+" @"+e.lineno))</script>'
                + ''.join('<script>' + j + '</script>' for j in js) + '</body>')
    profile = tempfile.mkdtemp(dir=out)
    try:
        t = subprocess.run([CHROME, '--headless=new', '--mute-audio', '--no-first-run', '--disable-gpu', '--user-data-dir=' + profile,
                            '--virtual-time-budget=60000', '--dump-dom', 'file://' + page], capture_output=True, text=True, timeout=180).stdout
    finally:
        shutil.rmtree(profile, ignore_errors=True)
    made = {}
    for k in re.findall(r'<pre id="f_([\w.]+)">', t):
        data = base64.b64decode(re.search(r'<pre id="f_' + re.escape(k) + r'">([A-Za-z0-9+/=]+)</pre>', t).group(1))
        name = k if '.' in k else k.replace('_', '.')
        made[name] = data
        with open(os.path.join(out, name), 'wb') as f:
            f.write(data)
        print(name, len(data))
    if 'hand.ttf' not in made or 'handb.ttf' not in made:
        sys.exit('no fonts came out: ' + str(re.findall(r'<pre id="log">(.*?)</pre>', t, re.S)[:1]))
    with open(os.path.join(out, 'font-face.css'), 'w', encoding='utf-8') as f:
        for name, weight in (('hand.ttf', 400), ('handb.ttf', 700)):
            f.write('@font-face{font-family:"Carmine Hand";font-weight:%d;font-style:normal;font-display:block;src:url(data:font/ttf;base64,%s) format("truetype")}\n'
                    % (weight, base64.b64encode(made[name]).decode()))


main()
