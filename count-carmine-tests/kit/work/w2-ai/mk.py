# python3 -I mk.py : builds edits.json (block.js at the anchor + small hook edits) and page.html = apply.py(edits, base.html)
import json,subprocess,os
W=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(W))
base=open(K+'/base.html',encoding='utf-8').read();blk=open(W+'/block.js',encoding='utf-8').read().rstrip('\n')+'\n'
E=[]
def ed(o,n):
  assert base.count(o)==1,('not unique',o[:80],base.count(o));E.append({'old_text':o,'new_text':n})
A='function miniAI(o,dt,dx,ad,sl){'
ed(A,blk+A)
# miniAI: the picker with the answer cap, and the answer's minimum warning set before the move's pre (zones it lays take that time)
ed("if(o.tm<=0){const id=maPick(o,ad)||pickMove(o,ad);if(!id){o.tm=.25;return}\n   const m=MV[id];o.last=id;o.mv=m;o.s='wind';o.tm=m.wt*fast;",
   "if(o.tm<=0){const id=ai2Pick(o,ad);if(!id){o.tm=.25;return}\n   const m=MV[id];o.last=id;o.mv=m;o.s='wind';o.tm=Math.max(m.wt*fast,o.ai2W||0);o.ai2W=0;")
# a follow-up answer (maStart) and every punisher (maPre) warn at least long enough to land first
ed("o.s='wind';o.tm=m.wt*(o.ph>1?.82:1);o.tel=m.tel;o.run=null;if(m.pre)m.pre(o)}",
   "o.s='wind';o.tm=Math.max(m.wt*(o.ph>1?.82:1),o.maK&&o.maK.ch?Math.max(MAW2,ai2Fall()+AI2FM):0);o.tel=m.tel;o.run=null;if(m.pre)m.pre(o)}")
ed("o.tm=k.ch?MAW2:Math.max(o.tm,MAW);sfx('mini_punish'","o.tm=Math.max(k.ch?MAW2:Math.max(o.tm,MAW),ai2Fall()+AI2FM);sfx('mini_punish'")
# the Count: the fall time had the sign of the speed wrong (a hero going up was "already down"), so answers did not wait for him to land
ed("return(v+Math.sqrt(v*v+3000*h))/1500}","return(-v+Math.sqrt(v*v+3000*h))/1500}")
# the Count: answers weighed by how well they reach a hero who hops from ledge to ledge (the Sky Blink, aimed only 0.28-0.5 s ahead, rarely does),
# and less idle while the hero camps (AI2CI, in the block)
ed("const CAP=[null,{cahawk:2.4,stars:2,sky:1.6,rise:1.2,lance:1.2},{cahawk:2.2,stars:1.8,sky:1.4,rise:1,lance:1.2,fleche:1.4,tide:1.6},{cahawk:2.2,stars:1.8,sky:1.4,rise:1,lance:1.2,fleche:1.4,tide:1.6}];",
   "const CAP=[null,{cahawk:1.8,stars:2,sky:.6,rise:2,lance:2},{cahawk:2,stars:1.8,sky:.8,rise:1.2,lance:1.6,fleche:1.4,tide:1.6},{cahawk:2,stars:1.8,sky:.8,rise:1.2,lance:1.6,fleche:1.4,tide:1.6}];")
ed("function caPick(){if(!caCamp()||!caSafe()||rnd()>(caTr().low?.96:.88))return'';","function caPick(){if(!caCamp()||!caSafe()||rnd()>(caTr().low?1:AI2CP))return'';")
ed("caIdle=()=>(CAI[DIFF]===undefined?.75:CAI[DIFF])*(caTr().low?.7:1);","caIdle=()=>(CAI[DIFF]===undefined?.75:CAI[DIFF])*(caTr().low&&caCamp()?.7:1)*(caCamp()?AI2CI:1);")
# an answer to camping that lands hurts AI2PD times as much (the mini bosses' dm, the Count's bd): jumping is punished, a grounded hero never meets it
ed("const MDM=1.6,dm=(o,b)=>b*MB[o.t].pw*(o.ph>1?1.1:1)*MDM;","const MDM=1.6,dm=(o,b)=>b*MB[o.t].pw*(o.ph>1?1.1:1)*MDM*(o.maK&&o.maK.cw?AI2PD:1);")
ed("bd=d=>d*BPD[B.ph]*BDM,","bd=d=>d*BPD[B.ph]*BDM*(B&&B.caP?AI2PD:1),")
# the Crimson Heron blinks him right onto the hero: no touch damage from that first frame (caHawkUp keeps B.ng up from the next step on)
ed(" B.cahx=clamp(L.x,40,WW-40);B.x=B.cahx;"," B.ng=.4;B.cahx=clamp(L.x,40,WW-40);B.x=B.cahx;")
# walking: 20% faster from Normal up, Easy keeps the old pace (on Easy the faster walk only made the boss bump into a grounded hero: 9-seed lab)
ed("if(ad>k1)v=o.f*M.spd*MASPD*sl*(o.ph>1?1.2:1);else if(ad<M.keep[0])v=-o.f*M.spd*MASPD*sl;","if(ad>k1)v=o.f*M.spd*ai2Wk(o,ad)*sl*(o.ph>1?1.2:1);else if(ad<M.keep[0])v=-o.f*M.spd*(AI2WK[DIFF]||MASPD)*sl;")
# a hero under 40% health is pressed harder only while he camps in the air (the owner: punish the ones who keep jumping when low). A low hero who
# fights on the floor met twice the damage on Easy (9 seeds: minis 343 vs 153 on 1.4.1, the Count 184 vs 106): shorter gaps, a closer walk, the Count's pressing picks
ed("function maGap(o){return MAGAP[DIFF|0]*(maLow()?.6:1)*(maCamp(o)?.8:1)","function maGap(o){return MAGAP[DIFF|0]*(maLow()&&maCamp(o)?.6:1)*(maCamp(o)?.8:1)")
ed("k1=maLow()&&M.melee?","k1=maLow()&&M.melee&&maCamp(o)?")
ed("if(c.low)for(const k of ['thrust','waltz','tp','smash','cahawk'])","if(c.low&&caCamp())for(const k of ['thrust','waltz','tp','smash','cahawk'])")
for e in json.load(open(W+'/extra.json')) if os.path.exists(W+'/extra.json') else []: ed(e['old_text'],e['new_text'])
json.dump(E,open(W+'/edits.json','w'),ensure_ascii=False,indent=0)
subprocess.run(['python3','-I',K+'/apply.py',W+'/edits.json',K+'/base.html',W+'/page.html'],check=True)
print(len(E),'edits')
