import re,sys
src=open(sys.argv[1]).read()
a=src.index('const SFX={');b=src.index('}};\n',a)
tbl=src[a:b]
keys=set(re.findall(r'(?:^|[\{,])\s*([a-z0-9_]+):\{w:',tbl,re.M))
# extra keys from sfxDef blocks
for m in re.finditer(r'sfxDef\(\{',src):
  seg=src[m.end():m.end()+200000]
  keys|=set(re.findall(r'(?:^|[\{,])\s*([a-z0-9_]+):\{w:',seg[:seg.find('}});')],re.M))
def args_at(i):
  # i index just after '('; return list of arg strings
  depth=0;out=[];cur='';j=i;q=None
  while j<len(src):
    ch=src[j]
    if q:
      cur+=ch
      if ch=='\\': cur+=src[j+1]; j+=2; continue
      if ch==q: q=None
    elif ch in '\'"`': q=ch;cur+=ch
    elif ch in '([{': depth+=1;cur+=ch
    elif ch in ')]}':
      if depth==0: out.append(cur);return out
      depth-=1;cur+=ch
    elif ch==',' and depth==0: out.append(cur);cur=''
    else: cur+=ch
    j+=1
  return out
FN={'sfx':0,'sw2One':0,'sw3s':0,'sw4S':0,'sw6one':0,'jnAt':3,'jnStepSfx':2,'snTry':0}
names={}
skipdef=re.compile(r'function\s+$')
for fn,ai in FN.items():
  for m in re.finditer(r'\b'+fn+r'\(',src):
    if skipdef.search(src[max(0,m.start()-10):m.start()]): continue
    ar=args_at(m.end())
    if len(ar)<=ai: continue
    ln=src.count('\n',0,m.start())+1
    for s in re.findall(r"'([a-z][a-z0-9_]*)'",ar[ai]): names.setdefault(s,set()).add(ln)
def tblvals(nm):
  m=re.search(r'\b'+nm+r'=\{(.*?)\}[,;]',src)
  return m.group(1) if m else ''
for t in ['SW4M','SW4T','SW4C','SW3B','SW3D','SW6SH']:
  v=tblvals(t)
  for s in re.findall(r":\[?'([a-z][a-z0-9_]*)'",v): names.setdefault(s,set()).add('tbl:'+t)
sw2s=re.findall(r"'([a-z]*)'",re.search(r'SW2S=\[(.*?)\]',src).group(1))
for s in sw2s:
  if s:
    for h in ['','_heavy']: names.setdefault('swing_'+s+h,set()).add('SW2S')
mvm=re.search(r'const MV=\{',src); 
# MV keys: top-level keys of MV object
i=mvm.end();depth=0;mvkeys=[];tok=''
seg=src[i:i+300000]
d=0;j=0;start=0
while j<len(seg):
  ch=seg[j]
  if ch in '\'"`':
    q=ch;j+=1
    while seg[j]!=q: j+= 2 if seg[j]=='\\' else 1
  elif ch in '([{': d+=1
  elif ch in ')]}':
    if d==0: break
    d-=1
  elif d==0:
    m=re.match(r'\s*([A-Za-z_][A-Za-z0-9_]*)\s*:',seg[j:j+60]) if (j==0 or seg[j-1] in ',\n') else None
    if m: mvkeys.append(m.group(1))
  j+=1
sw4m=re.findall(r"(\w+):'",tblvals('SW4M'))
for k in mvkeys:
  if k not in sw4m: names.setdefault('m_'+k,set()).add('MV')
bs=src[src.index('function bossStart('):]
bs=bs[:bs.index('\nfunction ')]
cids=set(re.findall(r"a==='(\w+)'",bs))
sw4c=re.findall(r"(\w+):'",tblvals('SW4C'))
# also ids of BW tables
bw=src[src.index('const BW=['):]; bw=bw[:bw.index('];')]
cids|=set(re.findall(r'(\w+):[\d.]',bw))
for k in cids:
  if k not in sw4c: names.setdefault('c_'+k,set()).add('Count')
print('MVkeys',len(mvkeys),mvkeys)
print('count ids',sorted(cids))
miss=sorted(k for k in names if k not in keys)
print('keys',len(keys),'names',len(names),'missing',len(miss))
for k in miss: print(' ',k,sorted(map(str,names[k]))[:5])
open('missing.txt','w').write('\n'.join(miss))
open('allnames.txt','w').write('\n'.join(sorted(names)))
