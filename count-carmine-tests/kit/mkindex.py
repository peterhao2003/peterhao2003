# Writes INDEX.txt: where every section, function and data table of a game page is.
# usage: python3 -I mkindex.py [page.html] [INDEX.txt]     (defaults: base.html and INDEX.txt next to this file)
import os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, 'base.html')
dst = sys.argv[2] if len(sys.argv) > 2 else os.path.join(D, 'INDEX.txt')
L = open(src, encoding='utf-8').read().split('\n')
ver = next((m.group(1) for l in L for m in [re.search(r"const VERSION='([^']+)'", l)] if m), '?')
out = ['Index of %s, version %s (line number, then: ## section, function or data table). Lines can be very long:' % (os.path.basename(src), ver),
       'read slices with sed -n and cut -c, never the whole file. Made by mkindex.py: run it again after the page changes.', '']
for i, l in enumerate(L, 1):
    m = re.match(r'\s*/\* -{4,} (.+?) -{4,}', l)
    if m: out.append('%6d ## %s' % (i, m.group(1)[:110])); continue
    m = re.match(r'(?:async )?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)', l)
    if m: out.append('%6d    %s(%s)%s' % (i, m.group(1), m.group(2)[:60], '   [%d chars]' % len(l) if len(l) > 400 else '')); continue
    m = re.match(r'(?:const|let|var)\s+([A-Z][A-Z0-9_]{1,})\s*=\s*[\[{(]', l)
    if m: out.append('%6d    table %s%s' % (i, m.group(1), '   [%d chars]' % len(l) if len(l) > 400 else ''))
open(dst, 'w', encoding='utf-8').write('\n'.join(out) + '\n'); print(len(out) - 3, 'entries,', len(L), 'lines, version', ver)
