# Rebuilds files that used to be in the session scratchpad by replaying the Write / Edit / simple heredoc / cp
# operations recorded in the Claude Code transcripts. usage: python3 -I recover.py <session-id-dir-prefix> <out-dir>
import json, os, re, sys, glob
T = sys.argv[1]; OUT = sys.argv[2]
PREF = ['/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/',
        '/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/']
def rel(p):
    for q in PREF:
        if p.startswith(q): return p[len(q):]
    return None
files = sorted(glob.glob(T + '.jsonl') + glob.glob(T + '/subagents/**/*.jsonl', recursive=True))
ops = []
for fi, f in enumerate(files):
    if f.endswith('journal.jsonl'): continue
    with open(f, encoding='utf-8', errors='replace') as fh:
        for li, line in enumerate(fh):
            if '"tool_use"' not in line or 'scratchpad' not in line: continue
            try: d = json.loads(line)
            except Exception: continue
            msg = d.get('message') or {}
            c = msg.get('content')
            if not isinstance(c, list): continue
            ts = d.get('timestamp') or ''
            for k, b in enumerate(c):
                if isinstance(b, dict) and b.get('type') == 'tool_use' and b.get('name') in ('Write', 'Edit', 'Bash'):
                    ops.append((ts, fi, li, k, b['name'], b.get('input') or {}))
ops.sort(key=lambda o: (o[0], o[1], o[2], o[3]))
S = {}; stats = {'write': 0, 'edit': 0, 'edit_miss': 0, 'heredoc': 0, 'cp': 0}
ASSIGN = re.compile(r'(?:^|[;\n&|(]\s*|\s)([A-Za-z_][A-Za-z0-9_]*)=("[^"\n]*"|\'[^\'\n]*\'|[^\s;&|)]+)')
def expand(s, env):
    def r(m):
        return env.get(m.group(1) or m.group(2), m.group(0))
    return re.sub(r'\$\{([A-Za-z_][A-Za-z0-9_]*)\}|\$([A-Za-z_][A-Za-z0-9_]*)', r, s)
HERE = re.compile(r'cat\s*>\s*(\S+)\s*<<-?\s*[\'"]?([A-Za-z_]+)[\'"]?[^\n]*\n(.*?)\n\2[ \t]*(?:\n|$)', re.S)
CP = re.compile(r'(?:^|[;\n&]\s*)cp\s+(?:-[a-zA-Z]+\s+)?(\S+)\s+(\S+)')
for ts, fi, li, k, name, inp in ops:
    if name == 'Write':
        r = rel(inp.get('file_path', ''))
        if r is not None and isinstance(inp.get('content'), str): S[r] = inp['content']; stats['write'] += 1
    elif name == 'Edit':
        r = rel(inp.get('file_path', ''))
        if r is None or r not in S: continue
        o, n = inp.get('old_string', ''), inp.get('new_string', '')
        if o and o in S[r]:
            S[r] = S[r].replace(o, n) if inp.get('replace_all') else S[r].replace(o, n, 1); stats['edit'] += 1
        else: stats['edit_miss'] += 1
    else:
        cmd = inp.get('command', '')
        if not isinstance(cmd, str) or ('<<' not in cmd and 'cp ' not in cmd): continue
        env = {}
        for m in ASSIGN.finditer(cmd):
            v = m.group(2)
            if v[:1] in '"\'': v = v[1:-1]
            env[m.group(1)] = expand(v, env)
        for m in HERE.finditer(cmd):
            p = expand(m.group(1).strip('"\''), env); r = rel(p)
            if r is not None: S[r] = m.group(3) + '\n'; stats['heredoc'] += 1
        for m in CP.finditer(cmd):
            a, b = expand(m.group(1).strip('"\''), env), expand(m.group(2).strip('"\''), env)
            ra, rb = rel(a), rel(b)
            if ra in S and rb is not None:
                if rb.endswith('/') or rb in ('', ) : rb = rb + os.path.basename(ra)
                S[rb] = S[ra]; stats['cp'] += 1
n = 0
for r, txt in S.items():
    if r.endswith('/') or '..' in r: continue
    p = os.path.join(OUT, r); os.makedirs(os.path.dirname(p), exist_ok=True)
    try:
        open(p, 'w', encoding='utf-8').write(txt); n += 1
    except Exception as e: print('skip', r, e)
print('transcripts', len(files), 'ops', len(ops), stats, 'files written', n)
