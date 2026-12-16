# builds edits.json from the two code blocks and the small hook edits, then applies it to base.html -> page.html
import json,subprocess,os
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
A=open(D+'/blockA.js',encoding='utf-8').read();B=open(D+'/blockB.js',encoding='utf-8').read()
E=[
 # hooks: wetP is true while the hero's head is under water
 ("function wetP(){return false}","function wetP(){return wtIn(P)&&P.y-48>wtLv}   /* water: the hero's head (48 above the feet) is under the surface */"),
 # the water's tables and its rules, in the hazards section
 ("function platStep(dt){",A+"function platStep(dt){"),
 ("const h=CUR.haz;if(!h||cleared)return;","const h=CUR.haz;if(h==='flood')wtStep(dt);if(!h||cleared)return;"),
 # routes: the second option may be flooded
 ("return ROUTE[s]=o}","wtRoute(o,s);return ROUTE[s]=o}"),
 # mid-island events may also come on a flooded island
 ("a timed mid-island event on 40% of the islands that have no hazard","a timed mid-island event on 40% of the islands that have no hazard (water does not count)"),
 ("gs.ev=null;if(s>=2&&!CUR.haz&&","gs.ev=null;if(s>=2&&(!CUR.haz||CUR.haz==='flood')&&"),
 # the hero: walking speed, dash length, swimming
 ("else P.ivx=tv;if(free)P.x+=P.ivx*dt}","else P.ivx=tv;if(free)P.x+=P.ivx*wtSpd()*dt}"),
 ("P.dsp=700*(1+.08*P.sk.swi);","P.dsp=700*(1+.08*P.sk.swi)*(wtIn(P)?.75:1);"),
 (" if(P.on)P.jc=0;else if(!P.jc)P.jc=1;\n if(free&&D.w>0){"," if(P.on)P.jc=0;else if(!P.jc)P.jc=1;\n wtSwim(dt,free);   /* water: under water W is a swim stroke (it takes the tap, so no jump below) */\n if(free&&D.w>0){"),
 # the sea race hits 20% harder in the water
 ("let crit=false;if(k!=='X'&&P.crit&&rnd()<P.crit)","if(P.fish&&wtIn(P))a*=1.2;let crit=false;if(k!=='X'&&P.crit&&rnd()<P.crit)"),
 # the camp's armor text
 ("', and you move '+Math.round(a.sl*100)+'% slower.')}","', and you move '+Math.round(a.sl*100)+'% slower.')+' '+wtArmTx}"),
 # drawing: the deep layer behind, the light layer in front, the lagoon scenery, swim legs and a floating cape
 ("if(grassCv)drawGrass(grassCv,G,0);","if(grassCv)drawGrass(grassCv,G,0);if(wtY()!==null)wtBack();"),
 ("drawBlasts();\n","drawBlasts();if(wtY()!==null)wtFront();\n"),
 ("function buildDecor(){","function buildDecor(){if(th.wt)return wtDecor();"),
 ("function crumbleEdge(){",B+"function crumbleEdge(){"),
 ("cw=Math.sin(T*8)*2.5+(mv?Math.sin(ph*2)*1.5:0),lift=air?clamp(P.vy*.02,-10,12):0;","wq=air&&!camp&&wtSw(),cw=wq?Math.sin(T*2.2)*5:Math.sin(T*8)*2.5+(mv?Math.sin(ph*2)*1.5:0),lift=wq?-6+Math.sin(T*1.6)*3:air?clamp(P.vy*.02,-10,12):0;\n if(wq&&!sp&&!k0){const q=T*5.5;tf=-.3+Math.sin(q)*.45;kf=.45+.35*Math.max(0,Math.cos(q));tb=-.3-Math.sin(q)*.45;kb=.45+.35*Math.max(0,-Math.cos(q))}   /* water: swimming off the ground, the cape drifts and the legs flutter-kick */"),
]
json.dump([{"old_text":o,"new_text":n} for o,n in E],open(D+'/edits.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(subprocess.run(['python3','-I',K+'/apply.py',D+'/edits.json',K+'/base.html',D+'/page.html'],capture_output=True,text=True).stdout.strip())
