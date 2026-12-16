# builds edits.json for count-ai (a smarter, faster Count Carmine): python3 -I mk_edits.py
import json,os
H=os.path.dirname(os.path.abspath(__file__))
E=[]
def e(o,n):E.append({'old_text':o,'new_text':n})

# ---- 1. his move weights: the Crimson Heron comes up in a normal fight too, in every phase
e(" {thrust:5,cast:1.5,tp:1.2,wave:1.2,floor:1,geyser:1,blades:1.2,smash:1.5,lance:1.1,stars:1.1,brand:1.2},",
  " {thrust:5,cast:1.5,tp:1.2,wave:1.2,floor:1,geyser:1,blades:1.2,smash:1.5,lance:1.1,stars:1.1,brand:1.2,cahawk:.8},")
e("mirror:1.2,stars:1.1,cheq:1.1,brand:1.1,fleche:1.2,tide:.9},",
  "mirror:1.2,stars:1.1,cheq:1.1,brand:1.1,fleche:1.2,tide:.9,cahawk:.8},")
e("nova:1.3,stars:1.2,cheq:1.2,brand:1.1,fleche:1.2,duel:1.3}];",
  "nova:1.3,stars:1.2,cheq:1.2,brand:1.1,fleche:1.2,duel:1.3,cahawk:.8}];")

# ---- 2. bossPick: a jump-camper gets an answer from the air; every other pick is weighed by how you fight
e("function bossPick(){\n const nb=enemies.filter(e=>e.t==='bat'&&!e.dead).length;",
  "function bossPick(){\n {const q=caPick();if(q)return q}   /* you keep jumping: an answer that reaches the air and the ledges (see caPick) */\n const nb=enemies.filter(e=>e.t==='bat'&&!e.dead).length;")
e("if(B.last&&B.last!=='thrust')delete tb[B.last];",
  "if(B.last&&B.last!=='thrust')delete tb[B.last];\n caWeigh(tb);")

# ---- 3. bossStart: note what starts (punisher or not), and the moves that aim at where you will land
e("function bossStart(a,dx){\n B.last=a;",
  "function bossStart(a,dx){\n B.last=a;caBegin(a);")
e("B.s='tp';B.t=a==='sky'?.45:.5;",
  "B.s='tp';B.t=a==='sky'?(B.caP?Math.max(B.caF?.3:.48,B.caW-(B.ph===3?.24:.5)):.45):.5;")
e("B.s='tide';B.t=1.2;zones.push({tide:1,x:WW/2,r:WW,t:1.2,m:1.2,",
  "B.s='tide';B.t=B.caP?Math.max(B.caF?.6:.9,B.caW):1.2;zones.push({tide:1,x:WW/2,r:WW,t:B.t,m:B.t,")
e("dl:.6+i*.2,ox:k*26",
  "dl:(B.caP?B.caW:.6)+i*.2,caL:B.caP,ox:k*26")
e("{B.last=a;B.combo=B.ph===3?3:", "{B.last=a;caBegin(a);B.combo=B.ph===3?3:")
e("for(let i=0;i<n;i++)mkAir(clamp(P.x+(i-(n-1)/2)*116,50,WW-50),br(56),1+i*.12,bd(15),BRED);",
  "if(B.caP)caStars(n);else for(let i=0;i<n;i++)mkAir(clamp(P.x+(i-(n-1)/2)*116,50,WW-50),br(56),1+i*.12,bd(15),BRED);")
e("  mkAir(clamp(B.x+B.f*56,60,WW-60)",
  "  if(B.caP)caRise();mkAir(clamp(B.x+B.f*56,60,WW-60)")
e("B.s='fl1';B.t=1;B.fn=",
  "B.s='fl1';B.t=B.caF?.8:1;B.fn=")
e(" /* Circle of Blood (the Eclipse only)",
  """ /* Crimson Heron (1.5.0): he blinks beneath where you will land and crouches under a blue column as high as the top ledge, then springs straight up
    through it, rapier first. On the floor a parry dazes him, and a dash or a few steps take you out of it; up in the air or on a ledge only leaving the column helps */
 else if(a==='cahawk')caHawk();
 /* Circle of Blood (the Eclipse only)""")

# ---- 4. upB
e(" const s0=B.s;\n", " const s0=B.s;\n caTrack(dt);\n")
e("if(s0==='idle'){", "if(s0==='idle'){\n  if(caIdleAct(dt,ad,dx))return;")
e("else if(!P.on&&B.last!=='rise'&&rnd()<.5)bossStart('rise',dx);else B.t=.2}}",
  "else if(!P.on&&B.last!=='rise'&&rnd()<.5)bossStart('rise',dx);else B.t=.2}else if(caTr().far>.4)bossStart('tp',dx)}   /* you keep away: he blinks to you instead of drifting over */")
e("B.t=(fin?2.2:1.4)+frz()", "B.t=(fin?2.2:B.ph===1?1.8:B.ph===3?1.6:1.4)+frz()")   # a parried thrust dazes him longer: 1.8 s in the Duel, 1.6 s in the Eclipse (was 1.4)
e("if(B.sky){B.x=clamp(P.x-P.f*90,40,WW-40);B.base=Math.min(G-34,P.y-34)}",
  "if(B.sky){B.x=clamp(P.x-P.f*90,40,WW-40);B.base=Math.min(G-34,P.y-34);if(B.caP)caSky()}")
e("zones.push({x:B.x,r:br(110),t:0,m:1,d:bd(24),c:BRED,pc:bpc()})",
  "zones.push({x:B.x,r:br(110),t:0,m:1,d:bd(24),c:BRED,pc:bpc(),cah:CAH})")
e("if(B.t>.45){B.ax=P.x;B.ay=P.y-34}", "if(B.t>.45){B.ax=P.x;B.ay=P.y-34;if(B.caP)caAim()}")
e("else if(s0==='recover'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=[0,.72,.5,.3][B.ph]}}",
  "else if(s0==='cah1'||s0==='cah2'||s0==='cah3')caHawkUp(dt);\n else if(s0==='recover'){if(caChain())return;B.t-=dt;if(B.t<=0){B.s='idle';B.t=[0,.72,.5,.3][B.ph]*caIdle()}}")
e("else if(s0==='bats'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=1.4}}",
  "else if(s0==='bats'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=1.4*caIdle()}}")

# ---- 5. the new block, right before upB
e("function upB(dt){", open(os.path.join(H,'block.js'),encoding='utf-8').read().rstrip('\n')+"\nfunction upB(dt){")

# ---- 6. drawing
e("function drawB(){\n const s=B.s;", "function drawB(){\n const s=B.s;\n if(!drawB.gh)caDrawB(s);")
e("cr=s==='sm1'||s==='sm3'", "cr=s==='sm1'||s==='sm3'||s==='cah1'")
e("const ra=s==='fl1'?-1.45:", "const ra=s==='fl1'||s==='cah1'||s==='cah2'||s==='cah3'?-1.45:")
e("if(w||rd||pm||sw1||s==='blades'||s==='fl1')", "if(w||rd||pm||sw1||s==='blades'||s==='fl1'||s==='cah1')")
e("/* ---------- Count Carmine: a floating duellist", open(os.path.join(H,'draw.js'),encoding='utf-8').read().rstrip('\n')+"\n/* ---------- Count Carmine: a floating duellist")

json.dump(E,open(os.path.join(H,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(E),'edits written')
