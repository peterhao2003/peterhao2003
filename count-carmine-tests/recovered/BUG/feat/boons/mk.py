# builds edits.json for the stacking-boons feature
import json,os
D=os.path.dirname(os.path.abspath(__file__))
E=[]
def e(o,n):E.append({'old_text':o,'new_text':n})

# --- the boon table and its helpers ---
old_table=open(os.path.join(D,'oldtable.txt'),encoding='utf-8').read().rstrip('\n')
new_table=r"""/* boons stack up to 3 copies: the 1st gives the full effect, the 2nd and 3rd half of it each, so 3 copies = 2x (bm).
   d: what the 1st copy does; x: what the 2nd and the 3rd copy add. Boons that cannot be halved get a stronger version instead */
const BOONS={
 split:{n:'Splitting Shots',d:'Arrows, thrown knives and blood orbs gain one extra projectile.',x:['one more extra projectile, at half damage','that projectile deals full damage too'],max:3,c:'#9dff7a'},
 shock:{n:'Parry Shockwave',d:'Every parry sends a shockwave along the ground both ways.',x:['the shockwaves hit 50% harder','the shockwaves hit twice as hard'],max:3,c:'#8fdcff'},
 haste:{n:'Tailwind',d:'+12% move speed.',x:['+6% more (+18% in all)','+6% more (+24% in all)'],max:3,c:'#ffe45e'},
 might:{n:'Whetstone',d:'+15% damage.',x:['+7.5% more (+22.5% in all)','+7.5% more (+30% in all)'],max:3,c:'#ff5d7a'},
 vigor:{n:'Hearty Meal',d:'+25 max health, and heal 25 now.',x:['+12.5 max health, and heal 12.5 now','+12.5 max health, and heal 12.5 now (+50 in all)'],max:3,c:'#ff8a8a'},
 leech:{n:'Blood Price',d:'Heal 3 health for every kill.',x:['heal 4.5 a kill','heal 6 a kill'],max:3,c:'#d1103a'},
 thrift:{n:'Focus',d:'Weapon skills recharge 20% faster.',x:['30% faster','40% faster'],max:3,c:'#ffb36b'},
 hop:{n:'Cloud Boots',d:'One extra jump in the air.',x:['a second extra air jump, half as high','that second extra jump goes full height'],max:3,c:'#cfe8ff'},
 skin:{n:'Iron Skin',d:'Take 12% less damage.',x:['18% less','24% less'],max:3,c:'#c0c8d8'},
 lust:{n:'Bloodlust',d:'After a kill you deal +25% damage for 4 seconds.',x:['+37.5%','+50%'],max:3,c:'#ff3b3b'},
 trail:{n:'Razor Dash',d:'Dashing through foes cuts them for 9 damage, with any weapon (the spear\'s own dash cut gains +5).',x:['13.5 damage (spear: +7.5)','18 damage (spear: +10)'],max:3,c:'#c58bff'},
 combo:{n:'Momentum',d:'Each hit in a row adds +4% damage, up to +40%. Resets after 2 seconds without a hit.',x:['+6% a hit, up to +60%','+8% a hit, up to +80%'],max:3,c:'#ffa040'},
 lungs:{n:'Deep Breath',d:'+30 max stamina and 25% faster stamina recovery.',x:['+45 stamina and 37.5% faster in all','+60 stamina and 50% faster in all'],max:3,c:'#ffd24a'},
 greed:{n:'Lucky Coin',d:'+25% skill points from kills.',x:['+37.5% in all','+50% in all'],max:3,c:'#f0c040'},
 burn:{n:'Hot Iron',d:'Heavy attacks set foes on fire for 3 seconds.',x:['the fire lasts 4.5 seconds','the fire lasts 6 seconds'],max:3,c:'#ff7a2a'},
 wall:{n:'Bulwark',d:'Blocks cost 40% less stamina and the parry window is 0.04 s longer.',x:['60% less, and 0.06 s longer','80% less, and 0.08 s longer'],max:3,c:'#6fa8ff'},
 reach:{n:'Long Arm',d:'+15% melee reach.',x:['+22.5% in all','+30% in all'],max:3,c:'#b0e8ff'},
 quick:{n:'Quick Hands',d:'Attacks are 12% faster.',x:['18% faster','24% faster'],max:3,c:'#e0c0ff'},
 yank:{n:'Parry Pull',d:'A parry also yanks the nearest foe that is out of reach right up to you, and dazes it for 0.7 seconds unless its guard is up.',x:['the daze lasts 1.05 seconds','the daze lasts 1.4 seconds'],max:3,c:'#7fd6c8'},
 dcan:{n:'Dash Cancel',d:'You can dash out of a heavy attack at any moment of it.',x:['that dash costs half the stamina','that dash costs no stamina'],max:3,c:'#f59ad0'}};
/* a boon's strength: 0, then 1x, 1.5x, 2x for 1, 2, 3 copies (more copies, from an old save, count as 3) */
const bm=k=>[0,1,1.5,2][Math.min(3,bo(k))];
/* Splitting Shots: whole extra projectiles; with exactly 2 copies the last one of a volley deals half damage */
const splitN=()=>Math.ceil(bm('split')),splitD=(i,n)=>i===n-1&&bm('split')===1.5?.5:1;
/* boon card text: every copy's effect, then what the next copy would add */
const bdesc=k=>{const b=BOONS[k],n=bo(k);return b.d+' 2nd copy: '+b.x[0]+'. 3rd copy: '+b.x[1]+'.'+(n>=b.max?' <b>Fully stacked (x'+b.max+').</b>':n?' <b>Next copy (x'+(n+1)+'): '+b.x[n-1]+'.</b>':'')};"""
e(old_table,new_table)

# --- stats(): the boons that change your numbers ---
e("const bn=k=>(P.bo&&P.bo[k])|0,rc=SAVE.race;","const bn=bm,rc=SAVE.race;   /* bn: a boon's strength (1x, 1.5x, 2x) */")
e("red*=Math.pow(.88,bn('skin'));","red*=1-.12*bn('skin');")
e("P.maxj+=bn('hop');","P.maxj+=Math.ceil(bn('hop'));")
e("*Math.pow(.8,bn('thrift'));","*(1-.2*bn('thrift'));")
# --- kills and damage ---
e("P.hp=Math.min(P.mh,P.hp+3*bo('leech'))","P.hp=Math.min(P.mh,P.hp+3*bm('leech'))")
e("if(P.lust>0)a*=1+.25*bo('lust');if(bo('combo'))a*=1+Math.min(.4,.04*(P.cbn||0)*bo('combo'));",
  "if(P.lust>0)a*=1+.25*bm('lust');if(bo('combo'))a*=1+bm('combo')*Math.min(.4,.04*(P.cbn||0));")
e("if(P.ember||(bo('burn')&&(k==='H'||k==='Q')))o.bn=3;",
  "{const hb=k==='H'||k==='Q'?bm('burn'):0;if(P.ember||hb)o.bn=Math.max(o.bn||0,3*Math.max(1,hb))}   /* Hot Iron: 3 s of fire, 4.5 s with 2 copies, 6 s with 3 */")
# --- blocking and parries ---
e("+.04*bo('wall')}","+.04*bm('wall')}")
e("wl=Math.pow(.6,bo('wall'))","wl=1-.4*bm('wall')")
e("if(bo('shock'))pw.push({x:P.x,vx:430,d:18,l:.8,hit:[]},{x:P.x,vx:-430,d:18,l:.8,hit:[]});",
  "if(bo('shock'))pw.push({x:P.x,vx:430,d:18*bm('shock'),l:.8,hit:[]},{x:P.x,vx:-430,d:18*bm('shock'),l:.8,hit:[]});")
e("stun(b,.7);pops.push({x:b.x,y:cy(b)-30,t:'Pulled!'","stun(b,.7*bm('yank'));pops.push({x:b.x,y:cy(b)-30,t:'Pulled!'")
# --- Splitting Shots: blood orbs, throwing knives, arrows ---
e("n=3+bo('split');","n=3+splitN();")
e("d:7+P.sk.kni*2,k:'K',hit:[],tr:0,orb:1","d:(7+P.sk.kni*2)*splitD(i,n),k:'K',hit:[],tr:0,orb:1")
e("const n=1+Math.ceil(P.sk.kni/2)+bo('split');","const n=1+Math.ceil(P.sk.kni/2)+splitN();")
e("d:6+P.sk.kni*2,k:'K'","d:(6+P.sk.kni*2)*splitD(i,n),k:'K'")
e("+(P.quiver?1:0)+bo('split'),","+(P.quiver?1:0)+splitN(),")
e("vy:Math.sin(an)*a.sp,a:0,d:a.d,ar:1","vy:Math.sin(an)*a.sp,a:0,d:a.d*splitD(i,n),ar:1")
# --- melee reach, dash, jump ---
e("r=a.r*(1+.15*bo('reach'))","r=a.r*(1+.15*bm('reach'))")
e(" const busy=P.stun>0||!!P.sk0;\n if(!busy&&(!P.act||(P.act==='H'&&bo('dcan')))&&P.dash<=0&&P.dcd<=0&&P.st>=P.dcost&&D.c>0){tap('c');if(P.act){P.act='';spark(P.x,P.y-30,'#f59ad0',8)}P.st-=P.dcost;",
  " const busy=P.stun>0||!!P.sk0,dco=P.dcost*(P.act==='H'?2-bm('dcan'):1);   /* 2 or 3 Dash Cancel boons: dashing out of a heavy attack costs half, then no stamina */\n if(!busy&&(!P.act||(P.act==='H'&&bo('dcan')))&&P.dash<=0&&P.dcd<=0&&P.st>=dco&&D.c>0){tap('c');if(P.act){P.act='';spark(P.x,P.y-30,'#f59ad0',8)}P.st-=dco;")
e("hurtFoe(o,(P.w===1?9:4)+5*bo('trail'),'L')","hurtFoe(o,P.w===1?9+5*bm('trail'):9*bm('trail'),'L')")
e("else if(P.jc<P.maxj){tap('w');P.vy=-520;",
  "else if(P.jc<P.maxj){tap('w');P.vy=-520*(P.jc===P.maxj-1&&bm('hop')===1.5?Math.SQRT1_2:1);   /* with 2 Cloud Boots the last air jump is half as high */\n  ")
# --- taking a boon; an old run's offer ---
e("P.bo[id]=bo(id)+1;stats();if(id==='vigor')P.hp=Math.min(P.mh,P.hp+25);return true}",
  "const m0=bm(id);P.bo[id]=bo(id)+1;stats();if(id==='vigor')P.hp=Math.min(P.mh,P.hp+25*(bm(id)-m0));return true}   /* Hearty Meal heals what it adds: 25, then 12.5, then 12.5 */")
e("const ids=bf.ids.filter(k=>BOONS[k]).slice(0,3);",
  "const ids=bf.ids.filter(k=>BOONS[k]&&(k===bf.done||bo(k)<BOONS[k].max)).slice(0,3);   /* a run saved before boons stopped at 3 copies may offer a boon that is now full */")
# --- the cards ---
e("'Boon'+(b.max>1?' · you hold '+bo(id)+' of '+b.max:''),b.n,b.d,'<button data-boon=",
  "'Boon · you hold x'+bo(id)+' of '+b.max,b.n,bdesc(id),'<button data-boon=")
e("n?(b.max>1?'You hold '+n+' of '+b.max:'You hold it'):(b.max>1?'Not taken · up to '+b.max:'Not taken'),b.n,b.d,'',n?'eq':''",
  "n?'You hold x'+n+' of '+b.max:'Not taken · stacks to x'+b.max,b.n,bdesc(k),'',n?'eq':''")
e("bn?'Boon · this run only':","bn?'Boon · this run only · you hold x'+bo(id)+' of '+BOONS[id].max:")
e("bn?BOONS[id].d:am?armorDesc(id)","bn?bdesc(id):am?armorDesc(id)")
e("'Boon'+(BOONS[k].max>1?' · '+bo(k)+' of '+BOONS[k].max:''),BOONS[k].n,BOONS[k].d,''",
  "'Boon · x'+bo(k)+' of '+BOONS[k].max,BOONS[k].n,bdesc(k),''")
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(E),'edits')
