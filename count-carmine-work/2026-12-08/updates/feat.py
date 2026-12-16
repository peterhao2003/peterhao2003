# feat.py in.html out.html : shields with more weapons, forge enhancement lengthens held G skills, a real knockback on touch
import sys
s=open(sys.argv[1],encoding='utf-8').read();E=[]
def ed(o,n):E.append((o,n))
# ---- shields: Knight's works with every weapon, Throwing with sword and spear, Tower with sword, spear and axe (bare fists: any)
ed("const shK=()=>(P.w<2||fists())&&SAVE.she&&shOwn(SAVE.she)&&!P.shOut?SAVE.she:'';",
   "/* the weapons each shield can be used with (with bare fists, every shield) */\nconst SHFIT={std:[0,1,2,3,4,5],thr:[0,1],lng:[0,1,2]};\n"
   "const shK=()=>{const k=SAVE.she&&shOwn(SAVE.she)&&!P.shOut?SAVE.she:'';return k&&(fists()||(SHFIT[k]||[]).includes(P.w))?k:''};")
ed("const sh=!!shK(),n=k==='L'?(sh?4:3):(sh?3:2);","const sh=!!shK()&&(P.w<2||fists()),n=k==='L'?(sh?4:3):(sh?3:2);   /* the shield bash and slam belong to the sword, the spear and bare fists */")
ed("const shX=lerp(9.6,3.4,st)+(mv?Math.sin(ph)*1.2:0),shY=-30.6+by+(mv?Math.abs(Math.cos(ph)):0);","let shX=lerp(9.6,3.4,st)+(mv?Math.sin(ph)*1.2:0),shY=-30.6+by+(mv?Math.abs(Math.cos(ph)):0);")
ed("if(isBow&&off>.5){const sx0=px-ca*(5+off),sy0=py-sa*(5+off);arm2(-3.9,bsy,sx0,sy0,sleeve,sleeve2)}",
   "if(isBow&&off>.5){const sx0=px-ca*(5+off),sy0=py-sa*(5+off);arm2(-3.9,bsy,sx0,sy0,sleeve,sleeve2);if(shFront){shX=sx0-2;shY=sy0+1}}   /* drawing the bow, the shield rides on the string arm */")
ed("std:{n:\"Knight's Shield\",d:'Longer parry window and cheaper blocks.'},","std:{n:\"Knight's Shield\",d:'Longer parry window and cheaper blocks. Works with every weapon.'},")
ed("then flies back to you. No parry bonus.'},","then flies back to you. No parry bonus. Works with the sword and the spear, and with bare fists.'},")
ed("but you move 20% slower.'}};","but you move 20% slower. Works with the sword, the spear and the axe, and with bare fists.'}};")
# ---- forge: each enhancement also makes the weapon's held G skill last 10% longer
ed("const SKN=['whirl','lunge','slam','rain','step','blades'];",
   "const SKN=['whirl','lunge','slam','rain','step','blades'];\n/* each forge enhancement of the weapon in hand makes its held skill last 10% longer: more time, or more volleys, slams or blinks */\n"
   "const hmul=()=>1+.1*((P.en&&P.en[P.w])|0),hlim=n=>Math.round(n*hmul());")
ed("P.ht+=dt;P.hf=1-P.ht/3;","P.ht+=dt;P.hf=1-P.ht/(3*hmul());")
ed("if(!K.g||P.ht>=3)heldEnd()","if(!K.g||P.ht>=3*hmul())heldEnd()")
ed("P.ht+=dt;P.hf=1-P.ht/1.1;","P.ht+=dt;P.hf=1-P.ht/(1.1*hmul());")
ed("if(!K.g||P.ht>=1.1||","if(!K.g||P.ht>=1.1*hmul()||")
ed("if(K.g&&P.hn<5){P.hn++;P.hf=1-P.hn/5;P.e=.12;","if(K.g&&P.hn<hlim(5)){P.hn++;P.hf=1-P.hn/hlim(5);P.e=.12;")
ed("else if(P.hk)P.hn=9;","else if(P.hk)P.hn=99;")
ed("if(K.g&&P.hn<5){P.hn++;P.hf=1-P.hn/5;P.e=0;","if(K.g&&P.hn<hlim(5)){P.hn++;P.hf=1-P.hn/hlim(5);P.e=0;")
ed("if(K.g&&P.hn<3){P.hn++;P.hf=1-P.hn/3;","if(K.g&&P.hn<hlim(3)){P.hn++;P.hf=1-P.hn/hlim(3);")
ed("P.ht+=dt;P.hf=1-P.ht/1.5;","P.ht+=dt;P.hf=1-P.ht/(1.5*hmul());")
ed("if(!K.g||P.ht>=1.5){vortexBurst();","if(!K.g||P.ht>=1.5*hmul()){vortexBurst();")
ed("quake(P.hk&&P.hn>=2?1.35:1)","quake(P.hk&&P.hn>=hlim(2)?1.35:1)")
ed("if(K.g&&P.hn<2){P.hn++;P.hf=1-P.hn/2;","if(K.g&&P.hn<hlim(2)){P.hn++;P.hf=1-P.hn/hlim(2);")
ed("'Each forge can hone one of the weapons you carry: +10% damage with it until this run ends.","'Each forge can hone one of the weapons you carry: +10% damage with it, and its held G skill lasts 10% longer, until this run ends.")
ed("'Enhance · '+(lv?'+'+lv*10+'% so far this run","'Enhance · '+(lv?'+'+lv*10+'% damage and held-skill time so far this run")
ed("': +10% damage with this weapon for the rest of the run.'","': +10% damage with this weapon, and its held G skill lasts 10% longer, for the rest of the run.'")
ed("' deals +'+P.en[f.w]*10+'% damage until this run ends.","' deals +'+P.en[f.w]*10+'% damage, and its held G skill lasts '+P.en[f.w]*10+'% longer, until this run ends.")
ed("each forge can also enhance a carried weapon for the rest of the run.","each forge can also enhance a carried weapon for the rest of the run: +10% damage, and its held G skill lasts 10% longer, each time.")
# ---- touching a foe: a real knockback (a quick slide away, a moment without control) instead of a 30 px jump
ed("if(P.hurt>0){if(!P.hk)P.x=clamp(P.x+sd*30,30,WW-30);","if(P.hurt>0){if(!P.hk){P.kbv=sd*260;P.kbt=.15;P.dash=0}")   # a touch mid-dash ends the dash: you bounce off
ed(" const free=!busy&&P.dash<=0,dir=free?"," const free=!busy&&P.dash<=0&&!(P.kbt>0),dir=free?")
ed("if(free)P.x+=P.ivx*dt}\n","if(free)P.x+=P.ivx*dt}\n /* knocked back by touching a foe: slides about 45 px and slows to a stop */\n"
   " if(P.kbv){P.x=clamp(P.x+P.kbv*dt,30,WW-30);P.kbv*=Math.pow(.004,dt);if(Math.abs(P.kbv)<15)P.kbv=0}if(P.kbt>0)P.kbt-=dt;\n")
ed("function setupStage(s,def){\n wv=s+1;","function setupStage(s,def){\n P.kbv=0;P.kbt=0;wv=s+1;")
for i,(o,n) in enumerate(E):
    c=s.count(o)
    if c!=1:print('edit',i,'found',c,'times:',repr(o[:110]));sys.exit(1)
    s=s.replace(o,n,1)
open(sys.argv[2],'w',encoding='utf-8').write(s);print(len(E),'edits applied')
