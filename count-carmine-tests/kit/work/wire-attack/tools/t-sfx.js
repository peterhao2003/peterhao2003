/* wire-attack: the hero's attacks make the right sounds, once per event (sfx replaced by a recorder) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;let REC=[];
 sfx=function(n,o){REC.push([n,o&&o.x,o&&o.p,o&&o.v,ST.time])};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* an empty meadow island, the hero at x 400 with weapon w; sh = shield kind; race */
 const setup=(w,sh,race)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;SAVE.shs=sh?{[sh]:3}:{};SAVE.she=sh||'';SAVE.race=race||'human';save();startPlay();cut=null;
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];knives=[];keys();
  P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.w=w;stats();P.hp=P.mh;P.st=P.ms;P.shcd=0;P.dg=2;P.cds=P.cds.map(()=>0);run(.05);REC=[]};
 const dummy=(x,t,hp)=>{const z=mk(t||'zombie',x,G,{tm:99});z.hp=z.mh=hp||1e6;z.s='stagger';z.tm=1e9;enemies.push(z);return z};
 const tapK=(k,sec)=>{press(k);step(DT);rel(k);run(sec||.6)};
 const n=name=>REC.filter(r=>r[0]===name).length;
 const names=()=>{const c={};REC.forEach(r=>c[r[0]]=(c[r[0]]||0)+1);return c};
 const only=(exp,label)=>{const c=names(),bad=Object.keys(exp).filter(k=>(c[k]||0)!==exp[k]);rec(label,!bad.length,{exp,got:c})};

 /* 1) swings: one press = one sound, by weapon and light/heavy; holding the key does not repeat */
 const SW=['sword','spear','axe',null,'dagger','rapier'];
 for(const w of [0,1,2,4,5]){
  setup(w);press('e');run(1.5);rel('e');only({['swing_'+SW[w]]:1},'weapon '+w+': a light attack (key held 1.5 s) makes exactly one swing_'+SW[w]);
  setup(w);press('r');run(1.5);rel('r');only({['swing_'+SW[w]+'_heavy']:1},'weapon '+w+': a heavy attack makes exactly one swing_'+SW[w]+'_heavy');}
 setup(3);tapK('e',.6);only({bow_draw:1,bow_shot:1},'bow light: one draw, one shot');
 setup(3);tapK('r',1.2);only({bow_draw:1,bow_shot_heavy:1},'bow heavy: one draw, one heavy shot');
 setup(4);P.dg=0;tapK('e',.4);only({punch:1},'daggers gone: a jab is a punch');
 setup(4);P.dg=0;tapK('r',.8);only({punch:1},'daggers gone: a straight is a punch');
 /* a chain: each light a little higher */
 setup(0);for(let i=0;i<3;i++)tapK('e',.3);{const ps=REC.filter(r=>r[0]==='swing_sword').map(r=>r[2]);rec('a light chain of three: three swings, rising pitch',ps.length===3&&ps[0]<ps[1]&&ps[1]<ps[2],{ps})}
 /* shield bash: the third light with a shield is a bash, sounding when it lands */
 setup(0,'std');for(let i=0;i<3;i++)tapK('e',.3);only({swing_sword:2,shield_bash:1},'sword and shield: two swings then one shield bash');
 setup(0,'std');P.hv=0;tapK('r',.9);tapK('r',.9);only({swing_sword_heavy:1,shield_bash:1},'sword and shield heavies: a heavy swing, then a shield slam');
 /* axe heavy bites the ground */
 setup(2);tapK('r',1.1);only({swing_axe_heavy:1,sw2_axe_ground:1},'axe heavy: swing and ground bite');

 /* 2) blows landing */
 setup(0);let z=dummy(450);tapK('e',.4);only({swing_sword:1,hit_light:1},'a light blow on a zombie: one hit_light');
 {const h=REC.find(r=>r[0]==='hit_light');rec('the hit carries the foe x',h&&h[1]===z.x,{h,zx:z.x})}
 setup(0);dummy(450);tapK('r',1);only({swing_sword_heavy:1,hit_heavy:1},'a heavy blow: one hit_heavy');
 setup(0);for(let i=0;i<5;i++)dummy(440+i*6);tapK('r',1);only({hit_heavy:1},'a heavy blow on five foes at once: one hit sound');
 setup(0);P.crit=1;dummy(450);tapK('e',.4);only({hit_crit:1,hit_light:0},'a critical blow: hit_crit instead of hit_light');
 setup(0);{const k=dummy(450,'knight');k.guard=1;tapK('e',.4);only({hit_guard:1,hit_light:0},'a light blow on a raised guard: hit_guard');
  REC=[];tapK('r',1);only({guard_break:1,hit_heavy:0},'a heavy blow breaks the guard: guard_break')}
 setup(0);{const e=dummy(450);e.esh=e.esm=30;e.els=['shield'];tapK('e',.4);only({hit_elite_shield:1,hit_light:0},'a blow on an elite shield: hit_elite_shield');
  REC=[];tapK('r',1);only({hit_elite_shield:1,guard_break:1},'the elite shield breaks: guard_break')}
 setup(0);{const w=dummy(450,'wraith');w.phz=1;w.y=G-40;tapK('e',.4);only({hit_light:0,hit_heavy:0},'a wraith phased out: no hit sound')}
 /* Storm perk: every fourth blow calls lightning */
 setup(0);P.stm=1;P.hc=0;dummy(450);for(let i=0;i<4;i++)tapK('e',.4);rec('Storm: four blows, one zap',n('sw2_zap')===1&&n('hit_light')===4,names());

 /* 3) Q throws, daggers, recall */
 setup(0);dummy(560);tapK('q',.8);only({knife_throw:1,hit_light:1},'a thrown knife: one knife_throw, one hit');
 setup(4);let zz=dummy(560);tapK('q',.8);only({dagger_throw:1,dagger_stick:1,hit_light:0},'a thrown dagger: throw, then it sticks');
 P.x=zz.x-40;REC=[];tapK('e',.3);only({dagger_pull:1,swing_dagger:0},'E by the foe pulls the dagger out');
 setup(4);P.dg=0;tapK('q',.3);only({ui_deny:1},'Q with no dagger left: a refusal');
 setup(4);P.sheath=1;dummy(560);tapK('q',.5);REC=[];run(4.5);only({sw2_dagger_recall:1},'the homing sheath recalls the dagger once');
 setup(5,'','vampire');dummy(560);tapK('q',1.5);rec('vampire Q: one orb_cast',n('orb_cast')===1,names());
 setup(3);dummy(600);tapK('e',.8);rec('bow arrows on a foe: arrow_hit, at most one per arrow',n('arrow_hit')>=1&&n('arrow_hit')<=2&&n('hit_light')===0,names());

 /* 4) the Throwing Shield */
 setup(0,'thr');dummy(520);dummy(620);press('x');step(DT);rel('x');run(2.5);
 rec('shield: one throw, a bounce per foe struck, one catch',n('shield_throw')===1&&n('shield_bounce')===2&&n('shield_catch')===1&&n('hit_light')===0,names());
 setup(1,'std');press('x');step(DT);rel('x');run(.2);only({ui_deny:1,shield_throw:0},'X without a Throwing Shield: a refusal');

 /* 5) skills: one sound at the start and one at the big moment */
 const SKX=[{skill_whirl:1},{skill_lunge:1},{swing_axe_heavy:1,skill_quake:1},{bow_draw:1,skill_arrow_rain:1},{skill_shadow_step:1},{skill_crescents:1}];
 for(let w=0;w<6;w++){setup(w);tapK('g',1.2);only(SKX[w],'weapon '+w+' skill (tap G)')}
 setup(0);tapK('g',.5);REC=[];run(WP[0].cd*P.cdm+.5);only({skill_ready:1},'the skill comes off its recharge: skill_ready once');
 /* held */
 setup(0);press('g');run(3.6);rel('g');run(.3);{const c=n('skill_whirl');rec('Whirlwind held 3 s: one whoosh per spin, no more than 8 a second',c>=10&&c<=15,{c})}
 setup(1);press('g');run(1.6);rel('g');run(.3);only({skill_lunge:2},'Lunge then Piercing Charge: two lunge sounds');
 setup(2);press('g');run(2.6);rel('g');run(.3);only({skill_quake:3},'Earthshaker: three quakes');
 setup(5,'','vampire');press('g');run(2.6);rel('g');run(.3);only({skill_crescents:1,skill_bat_swarm:1,sw2_bat_burst:1},'vampire held: crescents, bat swarm, burst');
 /* Velvet Waltz */
 setup(5,'','vampire');dummy(480);for(let i=0;i<3;i++)tapK('e',.25);rec('Velvet Waltz: the third thrust steps behind the foe with one sound',n('hero_dash_bat')===1&&n('swing_rapier')===3,names());

 /* 6) heavy in the air */
 setup(0);P.y=G-160;P.on=false;tapK('r',1.6);only({swing_sword_heavy:1,air_smash:1},'Air Smash: raised, then the landing');
 setup(3);P.y=G-160;P.on=false;tapK('r',1.6);only({bow_draw:1,sky_shot:1,sw2_sky_burst:1},'Sky Shot: draw, shot, burst');
 setup(5,'','vampire');P.y=G-160;P.on=false;tapK('r',1.6);only({swing_rapier_heavy:1,air_smash:1},'vampire jump smash: raised, landing');

 /* 7) parry shockwave boon */
 setup(0);P.bo={shock:1};parryFx(P.x,P.y-30);only({sw2_parry_wave:1},'a parry with Parry Shockwave: one wave sound');

 /* 8) the Count's blood shield */
 fresh=0;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;
 if(B){B.s='idle';B.guard=1;REC=[];hurtFoe(B,20,'H');rec('the Count\'s Blood Shield broken: c_shield_break',n('c_shield_break')===1&&n('guard_break')===0,names())}else rec('castle has the Count',false,{});

 /* 9) ten seconds of busy fighting: no name more than 8 times a second */
 for(const w of [0,1,2,3,4,5]){setup(w,w<2?'std':'',w===5?'vampire':'human');P.crit=.3;for(let i=0;i<6;i++)dummy(300+i*40);
  let t=0;run(10,tt=>{const k=['e','e','r','e','q','g','e','x'][Math.floor(tt/.3)%8];if(Math.abs(tt%.3)<DT/2){keys();press(k)}else if(tt%.3>.1)rel(k);P.st=P.ms;if(P.hp<P.mh)P.hp=P.mh});
  const c=names(),worst=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];rec('weapon '+w+': 10 s of fighting, no name above 80 plays',!worst||c[worst]<=80,c);out.data['busy'+w]=c}
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
