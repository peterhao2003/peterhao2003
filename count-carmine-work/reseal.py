#!/usr/bin/env python3
"""reseal.py GAME_HTML SAVE_JSON [OUT_JSON]
Gives a save file the game's seal, so a game from 1.5.0 on trusts it (for Claude's own use: importing a save by hand).
The key is read from the game file. Prints only "sealed", never the key or the seal."""
import hashlib,hmac,json,re,sys
g=open(sys.argv[1],encoding='utf-8').read()
m=re.findall(r"const SEALK=hmacKey\(u8\('([^']*)'\)\)",g)
if len(m)!=1:sys.exit('no seal key in '+sys.argv[1])
def stable(v):   # the game's stable(): JSON with object keys sorted, no spaces, numbers written as JavaScript writes them
    if isinstance(v,dict):return '{'+','.join(json.dumps(k,ensure_ascii=False)+':'+stable(v[k]) for k in sorted(v))+'}'
    if isinstance(v,list):return '['+','.join(stable(x) for x in v)+']'
    if isinstance(v,bool) or v is None:return json.dumps(v)
    if isinstance(v,float):
        if v!=v or v in (float('inf'),float('-inf')):return 'null'
        if v.is_integer() and abs(v)<1e21:return str(int(v))
        return json.dumps(v)
    if isinstance(v,int):return str(v)
    return json.dumps(v,ensure_ascii=False)
d=json.load(open(sys.argv[2],encoding='utf-8'))
rt=d.get('rt') or 0
canon=stable({'v':1,'save':d.get('save') or {},'run':d.get('run') or None,'rt':rt})
d['seal']=hmac.new(m[0].encode('utf-8'),canon.encode('utf-8'),hashlib.sha256).hexdigest()
open(sys.argv[3] if len(sys.argv)>3 else sys.argv[2],'w',encoding='utf-8').write(json.dumps(d,indent=2,ensure_ascii=False)+'\n')
print('sealed')
