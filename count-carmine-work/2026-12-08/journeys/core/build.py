# usage: python3 -I build.py   (run from anywhere) -> writes core-edits.json and core.html next to this file
import json,os,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__));W=os.path.dirname(D)
base=open(os.path.join(W,'base.html'),encoding='utf-8').read()
src=lambda n:open(os.path.join(D,'src',n),encoding='utf-8').read().rstrip('\n')
a=base.index('/* ---------- island-to-island cutscene');b0=" if(k==='leave'){setupStage(wv,NEXT||undefined);return}";b=base.index(b0)+len(b0)
E=[]
def ed(o,n):E.append({'old_text':o,'new_text':n})
ed(base[a:b],src('cut.js'))
ed('/* ---------- player ---------- */\n',src('walk.js')+'\n/* @journey-scenes */\n\n/* ---------- player ---------- */\n')
ed(" if(dirty)buildCaches();\n if(mode==='win')"," if(dirty)buildCaches();\n if(cut&&cut.kind==='journey'){drawJourney();return}   /* a journey draws its own scene, no HUD */\n if(mode==='win')")
ed(" const tc=cut?(th.castle?0:"," const tc=cut&&cut.kind==='journey'?cam:cut&&cut.kind==='leave'?(th.castle?0:")   # only leaving may look past the island's ends
ed(" /* drawing a weapon: the hand starts where it was stowed and sweeps it out */\n const dw=cp<0&&!sp&&!k0&&!FG&&P.wsw>0?",
   " /* on a journey (cut.jp): climbing, mantling, shading the eyes... the weapon rides on the back while the hands and legs take the pose */\n"
   " const jp=cut&&cut.jp||null,js=!!jp&&jp.stow!==false;\n"
   " if(jp){if(js){ftool='grip';ang=0;off=0;spin=0;st=0}if(jp.fh)hov=jp.fh;if(jp.lean!==undefined)lean=jp.lean}\n"
   " /* drawing a weapon: the hand starts where it was stowed and sweeps it out */\n const dw=jp&&jp.dw>0&&!js?ease(clamp(jp.dw,0,1)):cp<0&&!sp&&!k0&&!FG&&!js&&P.wsw>0?")   # jp.dw: sheathing on a journey plays the draw backwards
ed(" const crouch=P.lt>0&&!air?clamp(P.lt/.12,0,1):0;let tf,kf,tb,kb;\n if(k0==='smash'",
   " const crouch=P.lt>0&&!air?clamp(P.lt/.12,0,1):0;let tf,kf,tb,kb;\n if(jp&&jp.lg){tf=jp.lg[0];kf=jp.lg[1];tb=jp.lg[2];kb=jp.lg[3]}\n else if(k0==='smash'")
ed("shFront=sk&&!P.blk&&!(sp&&sp.sh);","jdw=dw>.5&&!!cut&&cut.kind==='journey',shFront=sk&&!P.blk&&!(sp&&sp.sh)&&!js&&!jdw;")   # on a journey the shield stays slung while the weapon is half in its sheath
ed("if(sto&&!sto.hip)stowW(ow,sto);if(cp>=0&&!STOW[w].hip)stowW(w,STOW[w]);","if(sto&&!sto.hip)stowW(ow,sto);if((cp>=0||js)&&!STOW[w].hip)stowW(w,STOW[w]);")
ed("if(she2&&!sk)drawShield(she2,-8.6,-33+by,.2,.76);","if(she2&&(!sk||js||jdw))drawShield(she2,-8.6,-33+by,.2,.76);")
ed("if(P.gob){g.fillStyle=skin;for(const s of [-1,1]){g.beginPath();g.moveTo(.9+s*4.6,hy-2);g.lineTo(.9+s*15,",
   "if(P.gob){const gef=P.ear||0;g.fillStyle=skin;for(const s of [-1,1]){g.beginPath();g.moveTo(.9+s*4.6,hy-2);g.lineTo(.9+s*(s>0?15-6.5*gef:15),")   # a goblin on a wall folds its front ear back out of the rock
ed("if(NEXT){exit=false;matTake();startCut('leave')}","if(NEXT){exit=false;matTake();saveRun();startCut('leave')}")   # the checkpoint again after the materials are banked, so a reload mid-journey cannot count them twice
ed("if((mode!=='play'&&mode!=='title')||FG)D.enter=.15","if((mode!=='play'&&mode!=='title')||FG||cut&&cut.kind==='journey')D.enter=.15")   # a tap on the game skips a journey (touch screens have no Enter)
ed("if(cp>=0&&STOW[w].hip)stowW(w,STOW[w]);","if((cp>=0||js)&&STOW[w].hip)stowW(w,STOW[w]);")
ed("if(hov){hX=hov[0];hY=hov[1]}","if(hov){hX=hov[0];hY=hov[1]+(jp&&jp.fh?by:0)}")
ed(" if(isBow&&off>.5){const sx0"," if(jp&&jp.bh)arm2(-3.9,bsy,jp.bh[0],jp.bh[1]+by,sleeve,sleeve2);\n else if(isBow&&off>.5){const sx0")
ed(" else if(FG&&FG.enh){}"," else if(ftool==='grip'){}   /* empty hand: the weapon is stowed */\n else if(FG&&FG.enh){}")
json.dump(E,open(os.path.join(D,'core-edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
r=subprocess.run([sys.executable,'-I',os.path.join(W,'kit','apply.py'),os.path.join(D,'core-edits.json'),os.path.join(W,'base.html'),os.path.join(D,'core.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
s=open(os.path.join(D,'core.html'),encoding='utf-8').read();M='/* @journey-scenes */'
assert s.count(M)==1 and 'const JNY={};JNY.walk=JWALK;\n'+M in s,'marker'
print('marker ok;',len(E),'edits; core.html',len(s),'bytes')
