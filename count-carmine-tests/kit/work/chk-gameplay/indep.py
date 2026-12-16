# Independent replay: reads the history as text (nothing in it is executed), pulls the string constants out of the recorded
# python snippets with ast, and the recorded sed substitutions with a regex, and applies them in order to the recovered a.js.
import sys,re,ast
hist=open(sys.argv[1],encoding='utf-8').read(); rec=open(sys.argv[2],encoding='utf-8').read(); final=open(sys.argv[3],encoding='utf-8').read()
ents=re.split(r'(?m)^(?=######## )',hist)
# 1. the whole-file write
wr=[e for e in ents if re.match(r'######## \S+\s+Write',e) and '/A/a.js' in e.split('\n')[1]]
print('whole-file writes of A/a.js:',[e.split('\n')[0][9:33] for e in wr])
body=wr[-1].split('\n',2)[2]
print('recovered a.js == last whole-file write:',body.rstrip('\n')==rec.rstrip('\n'),'| trailing newline diff only' if body!=rec else '')
s=rec;n=0;log=[]
def app(when,a,b,regex=False):
    global s,n
    c=len(re.findall(a,s)) if regex else s.count(a)
    if c!=1: log.append('  !! %s: old text occurs %d times: %s'%(when,c,a[:70])); return
    s=re.sub(a,lambda m:b,s) if regex else s.replace(a,b); n+=1; log.append('  %s  %s  ->  %s'%(when,a[:50].replace('\n','\\n'),b[:50].replace('\n','\\n')))
started=False
for e in ents:
    head=e.split('\n')[0]; when=head[9:33]
    if e is wr[-1]: started=True; continue
    if not started: continue
    # python snippets whose target is A/a.js
    for m in re.finditer(r"(?s)([^\n]*)<<'EOF'\n(.*?)\nEOF\n",e):
        cmd,code=m.group(1),m.group(2)
        tgt=('A/a.js' in cmd and 'sugA' not in cmd) or ("cd $N/A " in cmd and "p='a.js'" in code)
        if not tgt or 'python3' not in cmd: continue
        try: tree=ast.parse(code)
        except SyntaxError as x: log.append('  ?? %s unparsable snippet'%when); continue
        if '.replace(' not in code: continue
        env={}
        for nd in ast.walk(tree):
            if isinstance(nd,ast.Assign) and isinstance(nd.value,ast.Constant) and isinstance(nd.value.value,str):
                for t in nd.targets:
                    if isinstance(t,ast.Name): env[t.id]=nd.value.value
        pairs=[]
        for nd in ast.walk(tree):
            if isinstance(nd,ast.Tuple) and len(nd.elts)==2 and all(isinstance(x,ast.Constant) and isinstance(x.value,str) for x in nd.elts) and not isinstance(getattr(nd,'ctx',None),ast.Store):
                pairs.append((nd.lineno,nd.col_offset,nd.elts[0].value,nd.elts[1].value))
        pairs.sort()
        for _,_,a,b in pairs: app(when,a,b)
        def val(x): return x.value if isinstance(x,ast.Constant) else env.get(getattr(x,'id',None))
        def chain(nd):
            if isinstance(nd,ast.Call) and isinstance(nd.func,ast.Attribute) and nd.func.attr=='replace' and len(nd.args)==2:
                chain(nd.func.value); a,b=val(nd.args[0]),val(nd.args[1])
                if isinstance(a,str) and isinstance(b,str): app(when,a,b)
                return True
            return False
        if not pairs:
            done=set()
            for nd in ast.walk(tree):
                if id(nd) in done: continue
                if isinstance(nd,ast.Call) and isinstance(nd.func,ast.Attribute) and nd.func.attr=='replace':
                    chain(nd)
                    x=nd
                    while isinstance(x,ast.Call) and isinstance(x.func,ast.Attribute): done.add(id(x)); x=x.func.value
    # sed edits of A/a.js
    for m in re.finditer(r'''sed -i '' "([^"]+)" \$N/A/a\.js''',e):
        for sub in m.group(1).split('; '):
            p=re.match(r's/(.*?)/(.*?)/$',sub); app(when,p.group(1),p.group(2),regex=True)
print('\n'.join(log)); print('applied',n,'changes')
print('independent replay == final gameplay.js:',s==final)
open(sys.argv[4],'w',encoding='utf-8').write(s)
