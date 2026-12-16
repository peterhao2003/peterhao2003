import re,sys
src=open(sys.argv[1]).read()
lines=src.split('\n')
a=src.index('const SFX={');b=src.index('}};\n',a)
tbl=src[a:b]
keys=set(re.findall(r'^\s*([a-z0-9_]+):\{w:',tbl,re.M))
# also inline keys after ,
keys|=set(re.findall(r'[\{,]\s*([a-z0-9_]+):\{w:',tbl))
calls={}
for i,l in enumerate(lines):
  for m in re.finditer(r"\bsfx\(\s*'([a-z0-9_]+)'",l): calls.setdefault(m.group(1),[]).append(i+1)
  for m in re.finditer(r"\bsfx\(\s*\"([a-z0-9_]+)\"",l): calls.setdefault(m.group(1),[]).append(i+1)
print('keys',len(keys),'static called',len(calls))
miss=sorted(k for k in calls if k not in keys)
print('missing',len(miss))
for k in miss: print(k,calls[k][:6])
