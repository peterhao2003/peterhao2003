# python3 -I mkmu.py: writes minis-usage.js (the replacement for suite/minis-usage.js) from the suite copy
import os
W=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(W))
s=open(K+'/suite/minis-usage.js',encoding='utf-8').read()
def rp(o,n):
  global s
  assert s.count(o)==1,o[:60];s=s.replace(o,n)
rp("""    Each fight is on Easy. The hero takes his health back every frame, and moves like a player: he closes in and strikes, backs off, wanders and jumps now and then
    ('mixed': in close 40% of the time), or stays in close nearly all the time ('melee': 90%).""",
"""    Each fight is on Easy. The hero takes his health back every frame, and moves like a player: he closes in and strikes, backs off and wanders
    ('mixed': in close 40% of the time), or stays in close nearly all the time ('melee': 90%). He fights on the ground: a hop now and then (0.15 a second).
    A 'hopping' hero jumps 0.8 times a second at random (about half the time in the air): the bosses answer that with moves that reach the air,
    yet in 60 s and 120 s fights every move must still show up. A 'jumper' hops from ledge to ledge and across the floor without a pause:
    there the boss's own punisher must be his most used move and moves that reach the air (punisher and answers) most of what he does.""")
rp("let PR=.4;const sim=s=>{","let PR=.4,JR=.15,JUMPER=0;const sim=s=>{")
rp("if(jt>0){jt-=DT;if(jt<=0)rel('w')}else if(P.on&&rnd()<DT*.8){press('w');jt=.1}",
   "if(JUMPER){if(jt>0){jt-=DT;if(jt<=0)rel('w')}else if(P.on||P.vy>-60&&P.jc<P.maxj&&!K.w){press('w');jt=.08}}\n   else if(jt>0){jt-=DT;if(jt<=0)rel('w')}else if(P.on&&rnd()<DT*JR){press('w');jt=.1}")
rp("for(const [ft0,fn0,pr,req] of (window.__SETS||[[45,8,'mixed',1],[45,8,'melee',1],[60,6,'mixed',1],[60,6,'melee',1],[120,3,'mixed',1],[30,8,'mixed',0],[30,8,'melee',0]])){FT=ft0;FN=fn0;PR=pr==='melee'?.9:.4;",
   "for(const [ft0,fn0,pr,req] of (window.__SETS||[[45,8,'mixed',1],[45,8,'melee',1],[60,6,'mixed',1],[60,6,'melee',1],[120,3,'mixed',1],[60,6,'hopping',1],[120,3,'hopping',1],[45,8,'hopping',0],[45,3,'jumper',1],[30,8,'mixed',0],[30,8,'melee',0]])){FT=ft0;FN=fn0;PR=pr==='melee'?.9:.4;JR=pr==='hopping'?.8:.15;JUMPER=pr==='jumper'?1:0;")
rp("""  if(req)rec(t+' ('+pr+' hero)""","""  if(JUMPER){const pn=MAP[t],reach=[pn].concat(MAA[t]),bad=fs.filter(f=>{const n=Object.values(f.c).reduce((a,b)=>a+b,0),r=reach.reduce((a,k)=>a+(f.c[k]||0),0);
    return Object.keys(f.c).some(k=>k!==pn&&(f.c[k]||0)>(f.c[pn]||0))||r<n*.6||f.lost});
   sum[t].reachShare=fs.map(f=>{const n=Object.values(f.c).reduce((a,b)=>a+b,0);return n?Math.round(reach.reduce((a,k)=>a+(f.c[k]||0),0)/n*100):0}).join(' ');
   if(req)rec(t+' (jumper): in each of '+FN+' fights of '+FT+' s his punisher ('+pn+') is his most used move and moves that reach the air are 60% or more of his moves',!bad.length,bad.map(f=>f.c));
   continue}
  if(req)rec(t+' ('+pr+' hero)""")
rp("out.data['usage'+FT+pr]","out.data['usage'+FT+pr]")
open(W+'/minis-usage.js','w',encoding='utf-8').write(s)
print('ok')
