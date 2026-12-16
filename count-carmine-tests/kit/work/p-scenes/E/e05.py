import sys,re;sys.path.insert(0,__import__('os').path.dirname(__file__));from mkE import put
s=open(__import__('os').path.dirname(__file__)+'/../page.html',encoding='utf-8').read()
a=s.index('FIN[0]=c=>{');b=s.index('FIN.gen=c=>{')
blk=s[a:b]
P=[(" const ex=clamp(PT[3].x1,30,WW-30),T0=.32,",
    " /* ex: where the hero lands after the last cut, back to the boss (fe: facing away from it). Against a wall the cuts are short: the hero then lands\n    clear of the boss, on the side with room, instead of on top of it */\n const e0=clamp(PT[3].x1,30,WW-30),nd=c.hw+26,sd=e0>=X?1:-1,ex=Math.abs(e0-X)>=nd?e0:(X+sd*nd>WW-30||X+sd*nd<30?X-sd*nd:X+sd*nd),fe=ex>=X?1:-1,T0=.32,"),
   ("beats.push([t1,t1+.2,u=>scHero(ex,lerp(PT[3].y1,Yb,ease(u)),{f:PT[3].f,",
    "beats.push([t1,t1+.2,u=>scHero(lerp(PT[3].x1,ex,ease(u)),lerp(PT[3].y1,Yb,ease(u)),{f:fe,")]
# the other facings after the landing: every remaining 'f:PT[3].f' inside FIN[0]
n=blk.count('{f:PT[3].f,')
print('facings',n)
for m in re.finditer(r"\[[0-9.t+]+,[0-9.t+]+,u=>\{?(?:const e=ease\(u\);)?scHero\(ex,[^{]*\{f:PT\[3\]\.f,",blk):
    o=m.group(0)
    if o.startswith('[t1,'):continue
    P.append((o,o.replace('{f:PT[3].f,','{f:fe,')))
put('05_fin_wall',P)
