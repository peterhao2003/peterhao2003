
/* the game's version, MAJOR.MINOR.PATCH: new features raise the middle number, fixes the last one. The git tags carry the same numbers */
const VERSION='1.4.1';
/* the highest difficulty (0 Easy, 1 Normal, 2 Hard, 3 God). Up here because saves are cleaned while the page loads, before the difficulty tables further down */
const DMAX=3;
/* ---------- hooks shared by features (1.5.0) ----------
   sfx(name,o): plays the sound effect called name. A name without a recipe is silent, and it never throws. o is optional: {v: volume 0..1, p: pitch factor, x: world x, for left/right}
   heavyWx(): heavy weather on this island (rain, a lightning or wind hazard, a gust or lightning event)
   wetP(): is the hero under water right now
   noScene(): tests set window.__noCamp to skip every scripted scene (making camp, journeys, finishing moves) */
function sfx(name,o){}
const heavyWx=()=>th.amb==='rain'||CUR.haz==='lightning'||CUR.haz==='wind'||!!(gs.ev&&(gs.ev.k==='gust'||gs.ev.k==='bolts'));
function wetP(){return false}
const noScene=()=>!!window.__noCamp;
/* ================= core ================= */
const $=id=>document.getElementById(id),cv=$('c');
let g=cv.getContext('2d',{alpha:false});
const W=800,H=450,G=370,GR=700,rnd=Math.random,PI=Math.PI,TAU=PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sgn=v=>v<0?-1:1;
const hsh=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
function RNG(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let WW=1600,S=1,dirty=true;

/* ---------- input: K = held, D = buffered taps ---------- */
const K={},D={};
const alias={arrowleft:'a',arrowright:'d',arrowup:'w',arrowdown:'s',' ':'w',shift:'c',escape:'tab'};
function press(k){if(!K[k])D[k]=.15;K[k]=1}
function rel(k){K[k]=0}
function tap(k){if(D[k]>0){D[k]=0;return true}return false}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const tg=e.target&&e.target.tagName;if(tg==='TEXTAREA'||tg==='INPUT')return;let k=e.key.toLowerCase();k=alias[k]||k;if(e.key==='Tab'||e.key===' '||e.key.startsWith('Arrow'))e.preventDefault();if(!e.repeat)press(k)});
addEventListener('keyup',e=>{let k=e.key.toLowerCase();rel(alias[k]||k)});
addEventListener('blur',()=>{for(const k in K)K[k]=0});
document.querySelectorAll('#pad button').forEach(b=>{const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();press(k)});
 ['pointerup','pointerleave','pointercancel'].forEach(v=>b.addEventListener(v,()=>rel(k)))});
cv.addEventListener('pointerdown',()=>{try{cv.focus({preventScroll:true})}catch(e){}if((mode!=='play'&&mode!=='title')||FG)D.enter=.15});

/* ---------- save: perks, relics, shields and their upgrades persist; skills do not ---------- */
/* four save slots: each is a whole game of its own (its unlocks and its run). Slot 1 uses the storage keys from before slots existed, so an older save simply becomes slot 1.
   SLOTS.s[n] = {n: name, ph + salt: password lock, t: last change, del: when it was deleted, sum: one line for the save menu, ask: the password offer was shown} */
/* one tab at a time on this computer: a newer tab of the game takes over and the older one stops and saves nothing more,
   so an old tab left open can never write over newer progress. Inside Claude and as a plain file this does nothing */
const sameMac=typeof location==='object'&&location.protocol==='http:'&&(location.hostname==='localhost'||location.hostname==='127.0.0.1');
let SLEEP=false;const TABID=Math.random().toString(36).slice(2)+Date.now().toString(36);
function sleepTab(){
 if(SLEEP)return;SLEEP=true;try{clearTimeout(CL.tm);clearTimeout(CL.mt);CL.dirty=false;CL.merged=0}catch(e){}
 /* the message cannot show over a full-screen game, so leave full screen first */
 try{if(document.fullscreenElement){const q=document.exitFullscreen();if(q&&q.catch)q.catch(()=>{})}}catch(e){}
 const d=document.createElement('div');d.id='sleep';d.setAttribute('role','alertdialog');d.setAttribute('aria-labelledby','sleep-h');
 d.innerHTML='<div><h2 id="sleep-h">The game is open in another tab</h2><p>To keep your progress safe, only one tab can play at a time, so this one has stopped and saves nothing.</p><button id="sleep-go" type="button">Play in this tab instead</button></div>';
 document.body.appendChild(d);const b=document.getElementById('sleep-go');b.onclick=()=>location.reload();try{b.focus()}catch(e){}}
if(sameMac&&typeof addEventListener==='function'){
 /* a copy Chrome loads ahead of time without showing it stays quiet, and starts fresh if it is shown */
 if(document.prerendering){SLEEP=true;document.addEventListener('prerenderingchange',()=>location.reload(),{once:true})}
 else try{localStorage.setItem('cc_tab',TABID)}catch(e){}
 addEventListener('storage',e=>{if(e.key!=='cc_tab'||!e.newValue)return;let c=null;try{c=localStorage.getItem('cc_tab')}catch(x){}if(c&&c!==TABID)sleepTab()});
 /* a tab brought back with the Back button may have missed another tab's progress: load it fresh */
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()})}
let SLOT=1,SLOTS={cur:1,s:{}};
try{const m=JSON.parse(localStorage.getItem('cc_slots'));if(m&&typeof m==='object'&&m.s&&typeof m.s==='object'){const c=m.cur|0;SLOTS.cur=c>=1&&c<=4?c:1;for(let n=1;n<=4;n++)if(m.s[n]&&typeof m.s[n]==='object')SLOTS.s[n]=m.s[n]}}catch(e){}
SLOT=SLOTS.cur;
const sKey=n=>n===1?'cc_save3':'cc_save3_'+n,rKey=n=>n===1?'cc_run1':'cc_run1_'+n;
const SAVE0=()=>({perks:[],relics:[],eq:[],pe:[],pl:{},shs:{},she:'',races:[],race:'human',tier:0,tsel:0,dsel:0,best:0,t:0,ar:{},aw:[],al:{},tl:1,wf:{},wl:[0],mat:{iron:0,wood:0},gk:0});
let SAVE=SAVE0();
function readSave(n){SAVE=SAVE0();
try{const s=JSON.parse(localStorage.getItem(sKey(n)));if(s&&typeof s==='object'){
 for(const k of ['perks','relics','eq','pe'])if(Array.isArray(s[k]))SAVE[k]=s[k];
 if(s.pl&&typeof s.pl==='object')SAVE.pl=s.pl;
 if(s.shs&&typeof s.shs==='object')SAVE.shs=s.shs;
 SAVE.she=typeof s.she==='string'?s.she:null;   /* '' is a shield taken off on purpose; null is an old save from before 'she', which gets its first shield */
 if(Array.isArray(s.races))SAVE.races=s.races;if(typeof s.race==='string')SAVE.race=s.race;
 for(const k of ['tier','tsel','dsel','best'])if(typeof s[k]==='number')SAVE[k]=s[k]|0;
 if(typeof s.t==='number'&&isFinite(s.t))SAVE.t=s.t;
 if(s.ar&&typeof s.ar==='object'&&!Array.isArray(s.ar))SAVE.ar=s.ar;if(Array.isArray(s.aw))SAVE.aw=s.aw;if(typeof s.tl==='number')SAVE.tl=s.tl|0;if(s.al&&typeof s.al==='object'&&!Array.isArray(s.al))SAVE.al=s.al;
 if(s.wf&&typeof s.wf==='object'&&!Array.isArray(s.wf))SAVE.wf=s.wf;if(Array.isArray(s.wl))SAVE.wl=s.wl;if(s.mat&&typeof s.mat==='object')SAVE.mat={iron:s.mat.iron|0,wood:s.mat.wood|0};if(typeof s.gk==='number')SAVE.gk=s.gk|0;
 if(s.shield&&!SAVE.shs.std)SAVE.shs.std=clamp(s.sl|0,1,5);
 if(!Array.isArray(s.pe)&&s.perk)SAVE.pe=[s.perk]}}catch(e){}}
readSave(SLOT);
function saveRaw(){if(SLEEP)return;try{localStorage.setItem(sKey(SLOT),JSON.stringify(SAVE))}catch(e){}}
let SLOTSOK=false;
function save(){SAVE.t=Date.now();saveRaw();if(SLOTSOK)touchSlot();cloudPush()}

/* ---------- data ---------- */
const BASE=[
 [{x:80,y:285,w:170},{x:550,y:285,w:170},{x:300,y:205,w:200}],
 [{x:40,y:285,w:130},{x:330,y:285,w:140},{x:630,y:285,w:130},{x:185,y:205,w:130},{x:485,y:205,w:130}],
 [{x:60,y:290,w:200},{x:540,y:290,w:200},{x:230,y:210,w:120},{x:450,y:210,w:120}],
 [{x:30,y:285,w:100},{x:170,y:215,w:110},{x:320,y:285,w:160},{x:520,y:215,w:110},{x:670,y:285,w:100}],
 [{x:120,y:285,w:560},{x:200,y:205,w:130},{x:470,y:205,w:130}],
 [{x:60,y:290,w:150},{x:260,y:230,w:120},{x:430,y:285,w:130},{x:600,y:230,w:140}]];
const LAY=BASE.map(l=>l.concat(l.map(p=>({x:p.x+800,y:p.y,w:p.w}))));
const ARENA=[{x:110,y:285,w:180},{x:710,y:285,w:180},{x:400,y:210,w:200}];
const WP=[
 {n:'Sword',lc:'#59b8ff',hc:'#ff4a4a',L:{d:6,t:.28,h:.08,r:80,s:5},H:{d:21,t:.8,h:.46,r:105,s:18},ab:'Whirl Slash',cd:6,info:'Balanced blade. With a shield equipped, a shield bash joins the combo and a shield slam joins the heavy attacks. Skill: Whirl Slash hits both sides. Hold G: Whirlwind, keep spinning for up to 3 seconds while you walk.'},
 {n:'Spear',lc:'#ffe45e',hc:'#ff4a4a',L:{d:5,t:.22,h:.06,r:118,s:4},H:{d:16,t:.7,h:.4,r:138,s:16},ab:'Lunge',cd:5,info:'Long reach. With a shield equipped, a shield bash joins the combo and a braced shield thrust joins the heavy attacks. Dashing with it damages foes. Skill: Lunge. Hold G: Piercing Charge, a long run through every foe in the way.'},
 {n:'Axe',lc:'#ffa040',hc:'#ff4a4a',L:{d:13,t:.4,h:.15,r:80,s:8},H:{d:44,t:.95,h:.58,r:98,s:26},ab:'Quake Slam',cd:8,info:'Devastating. Heavy hits floor foes and crack the ground. Skill: Quake Slam shatters platforms and sends shockwaves both ways. Hold G: Earthshaker, three slams in a row, the last one bigger.'},
 {n:'Bow',lc:'#9dff7a',hc:'#ff4a4a',L:{d:7,t:.3,h:.1,r:0,s:5,sp:820},H:{d:24,t:.8,h:.5,r:0,s:18,sp:1100},ab:'Arrow Rain',cd:7,info:'Locks on only while you are in the air or shooting down from above (red outline, V changes target); from the ground the arrows fly straight. E fires two arrows, R a piercing shot. Skill: Arrow Rain. Hold G: Arrow Storm, stand still and loose up to six volleys into the air that fall on foes on both sides.'},
 {n:'Daggers',lc:'#c58bff',hc:'#ff4a4a',L:{d:5,t:.16,h:.05,r:60,s:3},H:{d:14,t:.45,h:.22,r:68,s:10},ab:'Shadow Step',cd:9,info:'Very fast. Q throws a dagger that sticks in a foe and makes it bleed. Press E next to the foe to pull it out, or pick it up when the foe dies. With both daggers thrown you fight with your fists, and with your shield if you carry one. Skill: Shadow Step, which needs a dagger in hand. Hold G: Shadow Dance, blink between up to six foes.'},
 {n:"Carmine's Rapier",lc:'#ff7a92',hc:'#ff2d55',L:{d:6,t:.2,h:.06,r:104,s:4},H:{d:19,t:.62,h:.3,r:150,s:15},ab:'Crimson Crescents',hb:'Crescents',cd:7,info:"The Count's own blade, dropped only when you beat him on Hard or God: very fast thrusts with a long reach and a lunging heavy attack. Skill: Crimson Crescents, two blades of blood that fly out and come back. Hold G: Crescent Storm, three more volleys. As a vampire you also fight with his powers: Q throws homing blood orbs, your dash is a blink that cuts through foes, R in the air is his jump smash, every third thrust is a Velvet Waltz step behind your target, you drain more health, and holding G turns you into a bat swarm that ends in a vortex burst."}];
/* held skills (keep G down): recharge time in seconds, and names */
const HCD=[24,20,28,24,30,22],HNM=['Whirlwind','Piercing Charge','Earthshaker','Arrow Storm','Shadow Dance','Crescent Storm'];
const SKN=['whirl','lunge','slam','rain','step','blades'];
const SK=[{k:'vit',n:'Vitality',d:'+15 max health per level'},{k:'end',n:'Endurance',d:'+15 max stamina per level'},{k:'mig',n:'Might',d:'+10% damage per level'},{k:'swi',n:'Swiftness',d:'+6% speed, faster and longer dashes'},{k:'reg',n:'Regeneration',d:'+0.8 health per second when not hit recently'},{k:'kni',n:'Knife Mastery',d:'Faster knives, harder dagger throws, one more knife every second level'}];
const PK={
 vamp:{n:'Vampiric',d:'Heal 25% of the damage you deal, +5% per level. Dropped only by Count Carmine.'},
 fast:{n:'Super Fast',d:'Much faster, more stamina, quicker stamina recovery.'},
 glass:{n:'Glass Cannon',d:'Huge damage, but only half your health.'},
 tank:{n:'Super Buff',d:'Very tough with fast health regen, but 20% slower.'},
 berserk:{n:'Berserker',d:'The lower your health, the harder you hit (up to +60%, +10% per level).'},
 storm:{n:'Stormcaller',d:'Every 4th hit calls lightning on the target and the foes next to it.'},
 second:{n:'Second Wind',d:'Once per stage a killing blow leaves you alive with 40% health (+10% per level).'},
 lucky:{n:'Fortune',d:'14% chance of a double-damage critical hit (+4% per level) and extra skill points.'}};
const RL={
 phantom:{n:'Phantom Cloak',d:'You cannot be hit while dashing.'},
 chrono:{n:'Chrono Charm',d:'Weapon skill cooldowns are 30% shorter.'},
 iron:{n:'Iron Heart',d:'+40 max health. Hits that take a share of your health (touching a foe, the heaviest boss attacks) take a quarter less.',pcr:.25},
 quiver:{n:'Deep Quiver',d:'The bow fires one extra arrow.'},
 feather:{n:'Sky Feather',d:'One extra jump in the air.'},
 ember:{n:'Ember Stone',d:'Your hits set foes on fire for 3 seconds.'},
 frost:{n:'Frost Charm',d:'Parried foes stay stunned 1.2 s longer. Heavy hits slow foes.'},
 lens:{n:"Hunter's Lens",d:'+30% damage to mini bosses and the Count.'},
 sheath:{n:'Homing Sheath',d:'Thrown daggers fly back to you after 3.5 s. Thrown shields fly faster.'}};
/* armor: sold by the merchant, kept forever, worn in four slots. pr = share of damage it stops, sl = how much it slows you, c = price.
   The chestplate took over from the old Thornmail perk and the boots from the old Quake Boots relic. */
const AR={
 helm:{n:'Warded Helm',slot:'Helmet',pr:.05,sl:.08,c:16},
 chest:{n:'Thornmail Chestplate',slot:'Chestplate',pr:.2,sl:.3,c:24},
 legs:{n:'Reliquary Leggings',slot:'Leggings',pr:.15,sl:.24,c:22},
 boots:{n:'Quake Boots',slot:'Boots',pr:.05,sl:.08,c:14}};
const worn=k=>!!SAVE.ar[k]&&SAVE.aw.includes(k),relCap=()=>2+(worn('legs')?1:0);
/* each piece can be upgraded 3 times with iron: +5 points of protection for 10 iron. All armor together never stops more than 75% */
const ARUP=3,ARCOST=10,ARCAP=.75,armLv=k=>clamp((SAVE.al&&SAVE.al[k])|0,0,ARUP),armPr=k=>AR[k].pr+.05*armLv(k);
function cleanArmLv(){const al={};for(const k in AR)if(SAVE.ar[k]&&armLv(k))al[k]=armLv(k);SAVE.al=al}
/* forging: you start with the sword only; the other weapons are made at a forge from iron and wood, and you carry two at a time */
const FORGE={1:{iron:10,wood:5},2:{iron:15,wood:5},3:{iron:0,wood:10},4:{iron:6,wood:3}};
const forged=w=>w===0||!!SAVE.wf[w];
function carried(){const l=(Array.isArray(SAVE.wl)?SAVE.wl:[]).filter((w,i,a)=>Number.isInteger(w)&&w>=0&&w<WP.length&&forged(w)&&a.indexOf(w)===i).slice(0,2);return l.length?l:[0]}
/* weapon 5, Carmine's rapier, is not forged: the Count drops it only when he is beaten on Hard or God (see check). A save that already has it keeps it, and nothing here hands it out */
function cleanForge(){const wf={};for(const k of [1,2,3,4,5])if(SAVE.wf&&SAVE.wf[k])wf[k]=1;SAVE.wf=wf;SAVE.wl=carried();const m=SAVE.mat||{};SAVE.mat={iron:clamp(m.iron|0,0,9999),wood:clamp(m.wood|0,0,9999)};SAVE.gk=clamp(SAVE.gk|0,0,999999)}
const SH={
 std:{n:"Knight's Shield",d:'Longer parry window and cheaper blocks.'},
 thr:{n:'Throwing Shield',d:'X throws it: it bounces from one foe to the next, then flies back to you, hurting the foes in its way for 60% of its damage. It can be thrown again 3 seconds after a throw. No parry bonus.'},
 lng:{n:'Tower Shield',d:'The longest parry window and the cheapest blocks, but you move 20% slower.'}};
const RC={
 human:{n:'Human',d:'The knight you set out as. No bonuses.'},
 vampire:{n:'Vampire',d:'Regenerate from the damage you deal: 12% of it comes back as health. Dashes turn you into bats, so nothing can hit you while you dash, and they cost less stamina and recharge faster. With the rapier of Count Carmine in your hand you fight with his powers; he drops it only when you beat him on Hard or God.',lock:'beat Count Carmine'},
 wolfkin:{n:'Wolfkin',d:'Built for the hunt: +15% move speed and 15% faster attacks, +10% damage below half health, but 15% less max health.',lock:'reach the 5th endless isle'},
 goblin:{n:'Goblin',d:'Quick and slippery: 20% faster attacks, and a 1 in 5 chance to duck under a blow or a shot that would have hit you.',lock:'defeat 50 goblins'},
 sylph:{n:'Sylph',d:'A creature of the air: one extra air jump, hold jump to glide, +25% damage while airborne, but 20% less max health.',lock:'climb a tall island to its beacon'}};
const EN={
 totem:{hp:38,sp:1},tgob:{hp:70,sp:0},
 slime:{hp:22,sp:2,dmg:6},goblin:{hp:34,sp:2,r:62,dmg:9,wt:.5,spd:95},zombie:{hp:42,sp:3,r:54,dmg:9,wt:.7,spd:50},
 wolf:{hp:30,sp:3,dmg:10,spd:170},bat:{hp:8,sp:2,fly:1},rogue:{hp:26,sp:3,r:55,dmg:8,wt:.3,spd:165},archer:{hp:28,sp:3},sniper:{hp:14,sp:5,dmg:24},
 skeleton:{hp:38,sp:3,r:92,dmg:10,wt:.55,spd:80},harpy:{hp:26,sp:3,fly:1,dmg:10},spitter:{hp:30,sp:4},
 bomber:{hp:16,sp:3,dmg:18,wt:.55,spd:145},shaman:{hp:30,sp:4},knight:{hp:75,sp:5,r:70,dmg:13,wt:.65,spd:65,guard:1},
 soldier:{hp:48,sp:3,r:64,dmg:10,wt:.5,spd:90,guard:1},wraith:{hp:40,sp:4,fly:1,dmg:12},brute:{hp:110,sp:7,r:78,dmg:20,wt:.9,spd:45},
 warlord:{hp:520,sp:30,mini:1,nm:'Gorrak the Warlord'},archmage:{hp:440,sp:32,mini:1,nm:'Archmage Velisca'},
 golem:{hp:800,sp:36,mini:1,nm:'The Quarry Golem'},necro:{hp:620,sp:38,mini:1,nm:'Mortis the Necromancer'},
 duelist:{hp:720,sp:40,mini:1,nm:'Sable the Masked Duelist'},champion:{hp:1100,sp:50,mini:1,guard:1,nm:'The Crimson Champion'}};
const SC={brute:1.3,warlord:1.75,archmage:1.25,golem:2.1,necro:1.3,duelist:1.2,champion:1.6};
const CST={knight:24,brute:34,soldier:18,skeleton:18};
const NS=22,MINI={4:'warlord',8:'archmage',12:'golem',15:'necro',18:'duelist',21:'champion'};
const STN=['Sunlit Meadow','Bouncing Hills','Cloud Steps','Windy Spans',"Warlord's Crater",'Golden Hour','Graveyard Drift','Amber Woods','Arcane Observatory','Thunder Bridge','Rainy Reach','Frostbite Fields','Golem Quarry','Silent Snow','Twilight Ridge',"Necromancer's Marsh",'Bone Garden','Moon Crypt',"Duelist's Bridge",'Ashen Span','Eclipse Steps','Crimson Gate'];
const STH=['meadow','meadow','highsky','highsky','volcano','sunset','dusk','autumn','arcane','storm','storm','snow','quarry','snow','dusk','grave','night','night','moon','sunset','night','crimson'];
const POOL=[['slime','slime','goblin'],['goblin','zombie','wolf','bat'],['zombie','rogue','archer','sniper','skeleton','harpy','goblin'],['bomber','sniper','spitter','shaman','wolf','skeleton','knight'],['knight','sniper','spitter','wraith','soldier','harpy','goblin','bomber'],['brute','sniper','wraith','shaman','rogue','soldier','archer','goblin'],['brute','sniper','knight','wraith','bomber','spitter','harpy','skeleton'],['brute','sniper','knight','wraith','soldier','shaman','goblin','rogue']];   /* the sniper (from isle 7) is never last in a pool: the last foe of a pool is always in the list */
function stageList(s){
 if(MINI[s])return[MINI[s]];
 if(s===0)return['slime','slime','slime'];
 if(s===6||s===16){const n=7+Math.floor(s/4);return Array.from({length:n},(_,i)=>i%4===3?'bomber':(i%5===4&&s>10?'skeleton':'zombie'))}
 const pool=POOL[Math.min(7,Math.floor(s/3))],n=Math.min(12,4+Math.floor(s*.45)),l=[];
 for(let i=0;i<n;i++)l.push(pool[Math.floor(rnd()*pool.length)]);
 l[0]=pool[pool.length-1];return l}
const TH={
 meadow:{sky:['#2f8fe8','#7cc8ff','#dff4ff'],mt:['#9fc4e6','#7aa6d0'],hill:['#86d58c','#5fbf6e'],gr:['#2f8f3a','#4fb84a','#8be06a'],dirt:['#9a6540','#4e3020'],leaf:['#2f9a4a','#58c462','#9be07a'],trunk:'#6b4428',amb:'pollen',orb:'#fff6b0',cl:'#ffffff',fl:1},
 highsky:{sky:['#1f78d8','#5fb6ff','#c9ecff'],mt:['#b6d4ee','#8fb6dc'],hill:['#8fe0b0','#62c894'],gr:['#2a9a5a','#4cc47a','#8fe8a8'],dirt:['#8c6a4c','#4a3626'],leaf:['#2a9a6a','#55c88a','#9fe8b8'],trunk:'#6b4a30',amb:'pollen',orb:'#ffffff',cl:'#ffffff',fl:1},
 sunset:{sky:['#e2542e','#ff9d5c','#ffe1a0'],mt:['#c0705a','#9a4f4a'],hill:['#c9b060','#a88a46'],gr:['#7a8a2a','#a8b040','#e0d868'],dirt:['#8a4f30','#45261a'],leaf:['#b0702a','#d99a3a','#f0c860'],trunk:'#5a3420',amb:'pollen',orb:'#fff0b8',cl:'#ffd9b0',fl:1},
 autumn:{sky:['#d87a3e','#f5b877','#fdebc8'],mt:['#b88a6a','#94664e'],hill:['#c98a4a','#a86a36'],gr:['#8a6a20','#c08a2a','#eab850'],dirt:['#7a4a2c','#40241a'],leaf:['#b8401e','#e0702a','#f5b040'],trunk:'#4f2e1c',amb:'leaves',orb:'#ffe9b0',cl:'#ffe6c8',fl:0},
 dusk:{sky:['#33246e','#8a5fc0','#ffb0c0'],mt:['#6a5a9a','#4f447c'],hill:['#5f8a84','#447068'],gr:['#2a6a5a','#3f8f74','#7ac8a0'],dirt:['#5c4050','#2e2030'],leaf:['#2f6a6a','#4a9088','#8ac8b0'],trunk:'#3c2a34',amb:'fireflies',orb:'#ffd9e8',cl:'#e8b8e0',fl:0},
 storm:{sky:['#2c3444','#56627a','#a0acbc'],mt:['#56627a','#414c60'],hill:['#58786a','#42604f'],gr:['#2a5a3a','#3f7a4c','#6aa870'],dirt:['#54463c','#2a221e'],leaf:['#2a5a44','#3f7a5a','#6aa07a'],trunk:'#33281f',amb:'rain',orb:null,cl:'#7a869a',fl:0},
 snow:{sky:['#5c8cc8','#a8cdf0','#f0f8ff'],mt:['#d0e2f4','#a8c4e0'],hill:['#e4f0fa','#c4d8ec'],gr:['#b8d0e4','#dcecf8','#ffffff'],dirt:['#7a7480','#3e3a48'],leaf:['#2a6a5a','#3f8a70','#e8f4ff'],trunk:'#4a3a30',amb:'snow',orb:'#ffffff',cl:'#ffffff',fl:0,pine:1},
 night:{sky:['#0a0c28','#1c2050','#4a3a78'],mt:['#22264e','#191c3c'],hill:['#243a4a','#1a2c3a'],gr:['#1c4a40','#2a6a58','#58a888'],dirt:['#3a3040','#1a1420'],leaf:['#1c4a4a','#2a6a66','#5aa898'],trunk:'#241a22',amb:'fireflies',orb:'#e8ecff',moon:1,stars:1,cl:'#3a3a68',fl:0},
 volcano:{ar:'spires',sky:['#1a0806','#5a1408','#e0541a'],mt:['#3a120a','#240a06'],gr:['#5a4038','#7a5a4c','#a08070'],dirt:['#3a2420','#140a08'],amb:'embers',orb:'#ff8a3a',glow:'#ff5a1a',cl:'#5a2a1a'},
 arcane:{ar:'pillars',sky:['#0c0630','#3a1a80','#a05ae0'],mt:['#241452','#180c3a'],gr:['#4a4070','#6a5c98','#9a8cc8'],dirt:['#2a2048','#100a20'],amb:'runes',orb:'#d8b0ff',glow:'#a060ff',cl:'#4a2a8a',stars:1,rune:1},
 quarry:{ar:'spires',sky:['#101820','#28404c','#5a8a8a'],mt:['#1c2c34','#121c22'],gr:['#4a5458','#6a767a','#98a4a8'],dirt:['#2c3236','#101416'],amb:'dust',orb:'#8ae8e0',glow:'#3ac8c0',cl:'#2a4a52',crys:1},
 grave:{ar:'tombs',sky:['#060c0a','#143024','#3a7a54'],mt:['#10241c','#0a1612'],gr:['#2e4038','#42584c','#6a8a74'],dirt:['#1e2a24','#0a100c'],amb:'fireflies',orb:'#b8ffc8',glow:'#4aff8a',cl:'#1c3a2a',moon:1},
 moon:{ar:'towers',sky:['#060a20','#16245a','#5a78c8'],mt:['#141e44','#0c1430'],gr:['#44506e','#62709a','#94a4d0'],dirt:['#262e48','#0e1220'],amb:'snow',orb:'#f0f4ff',glow:'#8aa8ff',cl:'#243468',moon:1,stars:1,big:1},
 crimson:{ar:'towers',sky:['#140408','#5a0c1c','#d0483a'],mt:['#2e0a12','#1c060a'],gr:['#5a3a40','#7c5058','#a87880'],dirt:['#341c20','#12080a'],amb:'embers',orb:'#ffb0a0',glow:'#ff3a4a',cl:'#5a1a24',big:1},
 castle:{castle:1,sky:['#1c1626','#2c2238','#1a1420'],mt:['#2c2238','#1a1420'],gr:['#4a4258','#6a6080','#9a90b0'],dirt:['#3a3348','#16121e'],amb:'dust',glow:'#ff9a3c',cl:'#2c2238'}};
/* older saves: the Thornmail perk becomes the chestplate (keeping its level) and the Quake Boots relic becomes the boots */
function oldGear(s){
 if(Array.isArray(s.perks)&&s.perks.includes('thorns')){SAVE.ar.chest=1;if(Array.isArray(s.pe)&&s.pe.includes('thorns')&&!SAVE.aw.includes('chest'))SAVE.aw.push('chest');SAVE.tl=Math.max(SAVE.tl|0,(s.pl&&s.pl.thorns)|0,1)}
 if(Array.isArray(s.relics)&&s.relics.includes('boots')){SAVE.ar.boots=1;if(Array.isArray(s.eq)&&s.eq.includes('boots')&&!SAVE.aw.includes('boots'))SAVE.aw.push('boots')}}
/* make a save that was just read safe to use: drop what no longer exists, clamp every number */
function cleanSave(){
oldGear(SAVE);delete SAVE.pl.thorns;cleanForge();
for(const k in SAVE.ar)if(!AR[k]||!SAVE.ar[k])delete SAVE.ar[k];else SAVE.ar[k]=1;
SAVE.aw=SAVE.aw.filter((k,i,a)=>AR[k]&&SAVE.ar[k]&&a.indexOf(k)===i);SAVE.tl=clamp(SAVE.tl|0,1,5);cleanArmLv();
SAVE.perks=SAVE.perks.filter(k=>PK[k]);SAVE.relics=SAVE.relics.filter(k=>RL[k]);
SAVE.pe=SAVE.pe.filter(k=>SAVE.perks.includes(k)).slice(0,2);SAVE.eq=SAVE.eq.filter(k=>SAVE.relics.includes(k)).slice(0,relCap());
for(const k in SAVE.shs)if(!SH[k])delete SAVE.shs[k];else SAVE.shs[k]=clamp(SAVE.shs[k]|0,0,5);
if(SAVE.she!==''&&(!SH[SAVE.she]||!SAVE.shs[SAVE.she]))SAVE.she=Object.keys(SH).find(k=>SAVE.shs[k])||'';
SAVE.races=SAVE.races.filter(k=>RC[k]&&k!=='human');if(SAVE.race!=='human'&&!SAVE.races.includes(SAVE.race))SAVE.race='human';
SAVE.tier=clamp(SAVE.tier|0,0,5);SAVE.tsel=clamp(SAVE.tsel|0,0,SAVE.tier);SAVE.dsel=clamp(SAVE.dsel|0,0,DMAX);SAVE.best=Math.max(0,SAVE.best|0)}
cleanSave();

/* ---------- state ---------- */
let P,B=null,enemies=[],knives=[],eshots=[],ghosts=[],pops=[],cracks=[],rings=[],zones=[],chests=[],drops=[],pw=[],bolts=[],timers=[],later=[],fx=[],amb=[],stones=[],PL=[],STAGES=[];
let newPerk='',newRace='',newWeap=0,shake=0,flash=0,hurtV=0,msg={t:'',l:0,m:1},T=0,DT=0,mode='title',menuOpen=false,pending=false,exit=false,cleared=false,wv=1,fade=0,hst=0,cam=0,camP=0,cut=null,th=TH.meadow,lagHp=1,hint={},ST,SS;
function say(t,s){msg={t,l:s,m:s}}
function hintOnce(k,t){if(hint[k])return;hint[k]=1;say(t,2.6)}
function spark(x,y,c,n){if(fx.length>700)return;for(let i=0;i<n;i++)fx.push({x,y,vx:(rnd()-.5)*340,vy:-rnd()*280,l:.3+rnd()*.3,c,s:3+rnd()*3,rd:1,gl:1})}
function debris(x,y,c,n){if(fx.length>700)return;for(let i=0;i<n;i++)fx.push({x:x+(rnd()-.5)*30,y,vx:(rnd()-.5)*260,vy:-80-rnd()*260,l:.5+rnd()*.5,c,s:3+rnd()*5})}
function ring(x,y,R,c){rings.push({x,y,l:.4,m:.4,R,c})}
/* a star-shaped flash where a blow lands */
let bursts=[];
function impact(x,y,c,big,a,s){if(bursts.length<60)bursts.push({x,y,c,big:big?1:0,a:a===undefined?rnd()*PI:a,l:big?.22:.16,m:big?.22:.16,s:s||1})}
/* an area attack on the ground; c is the attacker's colour */
function mkZone(x,r,t,d,c,pc){zones.push({x,r,t,m:t||1,d,c:c||ZRED,pc})}
/* an air burst: a warned circle up in the air. It hits a hero who is off the ground inside it (jumping, or on a platform) and never one standing on the ground,
   so jumping is not always the answer. Its lower edge is at head height (AIRB above the ground), which makes it the mirror of a ground circle:
   a ground circle hits feet less than 36 above the ground, an air burst only feet more than 36 above it */
const AIRB=66,AIRH='A burst in the air! Keep your feet on the ground, or get out of the circle';
function mkAir(x,r,t,d,c,pc){zones.push({air:1,x,y:G-AIRB-r,r,t,m:t||1,d,c:c||ZRED,pc})}
const airHit=z=>Math.hypot(P.x-z.x,P.y-30-z.y)<z.r;
function airBurst(z){const c=z.c||ZRED;ring(z.x,z.y,z.r*1.25,c);ring(z.x,z.y,z.r*.7,'#ffffff');
 if(fx.length<600)for(let i=Math.round(clamp(z.r/4,12,30));i>0;i--){const a=rnd()*TAU,v=90+rnd()*z.r*2.6;fx.push({x:z.x+Math.cos(a)*z.r*.3,y:z.y+Math.sin(a)*z.r*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.3+rnd()*.35,c:rnd()<.3?'#ffffff':c,s:2.5+rnd()*3,rd:1,gl:1,nog:1})}}
function after(t,fn){timers.push({t,fn})}
/* how many sixtieths of a second have passed for o: keeps streaks and trails the same at any frame rate */
function tk60(o,dt){o.fa=(o.fa||0)+dt*60;const n=Math.floor(o.fa);o.fa-=n;return Math.min(n,3)}
function defer(fn){later.push(fn)}
const pcost=l=>l+1,scost=l=>1+Math.floor(l/3);
const fmt=s=>Math.floor(s/60)+'m '+Math.floor(s%60)+'s';

function stats(){
 const L=k=>P.pk.includes(k)?(P.pls[k]||1):0,R=k=>P.eq.includes(k);
 let hp=100+P.sk.vit*15,st=100+P.sk.end*15,mul=1+P.sk.mig*.1,sp=270*(1+P.sk.swi*.06),regen=1+P.sk.reg*.8,sr=22,red=1,l;
 if(R('iron'))hp+=40;
 P.ls=(l=L('vamp'))?.2+.05*l:0;
 P.vamp=SAVE.race==='vampire';if(P.vamp)P.ls+=P.w===5?.2:.12;P.dcost=P.vamp?14:22;P.dcdM=(P.vamp?.4:.55)+1.5;
 if((l=L('fast'))){sp*=1.2+.05*l;st+=20*l;sr*=1.3+.1*l}
 if((l=L('glass'))){mul*=1.6+.15*l;hp*=.5}
 if((l=L('tank'))){hp*=1.5+.15*l;regen+=2+l;sp*=.8;red*=.8-.02*l}
 P.bz=(l=L('berserk'))?.5+.1*l:0;
 P.stm=L('storm');
 P.sw=(l=L('second'))?.3+.1*l:0;
 l=L('lucky');P.crit=l?.1+.04*l:0;P.spb=l?.2+.05*l:0;
 P.pcr=P.eq.reduce((a,k)=>a*(1-((RL[k]&&RL[k].pcr)||0)),1);P.ember=R('ember');P.frost=R('frost');P.lens=R('lens');P.sheath=R('sheath');P.phantom=R('phantom');P.quiver=R('quiver');
 P.maxj=2+(R('feather')?1:0);
 /* run-only boons and race traits */
 const bn=bm,rc=SAVE.race;   /* bn: a boon's strength (1x, 1.5x, 2x) */
 mul*=1+.15*bn('might');mul*=1+.1*((P.en&&P.en[P.w])|0);   /* a weapon enhanced at a forge: +10% each time, this run only */
 sp*=1+.12*bn('haste');hp+=25*bn('vigor');st+=30*bn('lungs');sr*=1+.25*bn('lungs');red*=1-.12*bn('skin');
 P.maxj+=Math.ceil(bn('hop'));P.spb+=.25*bn('greed');P.aspd=1+.12*bn('quick');P.glide=0;P.airD=0;P.wolf=rc==='wolfkin';P.sylph=rc==='sylph';
 if(P.wolf){sp*=1.15;P.aspd*=1.15;hp*=.85}
 if(P.sylph){P.maxj+=1;P.glide=1;P.airD=.25;hp*=.8}
 P.gob=rc==='goblin';if(P.gob)P.aspd*=1.2;
 /* armor: every worn piece stops some damage and slows you. Vampires are not slowed, but their helm, chestplate and boots work at half strength */
 {const vh=P.vamp?.5:1;let apr=0,asl=0;for(const k in AR)if(worn(k)){apr+=armPr(k)*(k==='legs'?1:vh);asl+=AR[k].sl}
  apr=Math.min(apr,ARCAP);red*=1-apr;if(!P.vamp)sp*=1-asl;P.apr=apr;P.asl=P.vamp?0:asl;
  P.th=worn('chest')?(8+4*SAVE.tl)*vh:0;P.boots=worn('boots')?vh:0;P.helm=worn('helm')?2*vh:0}
 P.mh=Math.round(hp);P.ms=Math.round(st);P.mul=mul;P.spd=sp;P.rg=regen;P.sr=sr;P.red=red;P.kd=1.1-P.sk.kni*.07;P.cdm=(R('chrono')?.7:1)*(1-.2*bn('thrift'));
 P.hp=Math.min(P.hp,P.mh);P.st=Math.min(P.st,P.ms)}
function clearAll(){mats=[];bursts=[];blasts=[];streaks=[];enemies=[];knives=[];eshots=[];ghosts=[];pops=[];cracks=[];rings=[];zones=[];chests=[];drops=[];pw=[];bolts=[];timers=[];later=[]}
function init(){
 SAVE.perks.forEach(k=>{if(!SAVE.pl[k])SAVE.pl[k]=1});
 P={x:180,y:G,vy:0,on:true,hp:100,st:100,f:1,act:'',sk0:'',e:0,did:0,hurt:0,blk:0,bt:0,stun:0,drop:0,lh:9,kt:0,w:0,wt:0,vyp:0,cds:[0,0,0,0,0,0],sp:0,hs:[],en:{},wsw:0,
  dash:0,dd:1,dsp:0,dcd:0,lock:null,aim:0,jc:0,dg:2,dgt:0,shOut:null,swUsed:0,hlUsed:0,dk:0,camp:0,hc:0,lt:0,mv:false,aid:0,hk:0,ht:0,hn:0,hf:0,gh:0,cdt:[0,0,0,0,0,0],spf:0,bo:{},ivx:0,lust:0,cbn:0,cbt:0,cmb:0,hv:-1,sv:0,shc:false,sb:false,lat:9,jt:9,flip:0,ln:0,
  pk:SAVE.pe.slice(),pls:SAVE.pl,eq:SAVE.eq.slice(),sk:{vit:0,end:0,mig:0,swi:0,reg:0,kni:0}};
 P.w=carried()[0];stats();P.hp=P.mh;P.st=P.ms;FG=null;
 B=null;clearAll();fx=[];newRace='';newPerk='';newWeap=0;shake=0;flash=0;hurtV=0;cut=null;stones=[];pending=false;exit=false;cleared=false;menuOpen=false;CAMPA=null;$('menu').hidden=true;
 STAGES=Array.from({length:NS},(_,s)=>stageList(s));
 ROUTE={};CUR=routeOpts(0)[0];NEXT=null;BOFF=null;TIER=clamp(SAVE.tsel|0,0,SAVE.tier|0);DIFF=clamp(SAVE.dsel|0,0,DMAX);newTier=0;GX0=0;camY=0;HPMUL=1;DMUL=1;NTOT=0;gs={};hz={t:2,g:0,dir:1};
 ST={kills:0,dealt:0,taken:0,time:0,chests:0,sp:0};SS={kills:0,dealt:0,taken:0,time:0}}
/* making camp: CAMPA runs from 0 to CAMPD seconds while the hero pitches the tent and lights the fire */
let CAMPA=null;const CAMPD=.95;
/* the title scene is the dusk island without its own moon: the blood moon is painted over it */
const TTH=Object.assign({},TH.dusk,{orb:''});
function preview(){wv=1;th=TTH;WW=1600;cam=0;PL=[];if(P){P.x=540;P.y=G;P.f=1}dirty=true;initAmb()}
function startPlay(){init();mode='play';CKA=null;svAsk=0;setupStage(0)}
function mk(t,x,y,ex){const e=EN[t],sc=SC[t]||1,hp=Math.round(e.hp*HPMUL);return Object.assign({t,x,y,vy:0,hp,mh:hp,f:-1,s:'idle',tm:rnd()+.6,guard:e.guard||0,a:rnd()*6,cd:0,on:false,d:0,sc,mini:e.mini||0,ph:1,phz:t==='wraith'?1:0,stuck:0,reach:50+22*sc,ng:.6},ex)}
function pickItem(){
 const used=chests.map(c=>c.item),pool=Object.keys(PK).filter(k=>k!=='vamp'&&!SAVE.perks.includes(k)).concat(Object.keys(RL).filter(k=>!SAVE.relics.includes(k)),Object.keys(SH).filter(k=>!SAVE.shs[k]).map(k=>'sh:'+k)).filter(k=>!used.includes(k));
 return pool.length?pool[Math.floor(rnd()*pool.length)]:''}
function spawnChest(){
 const ps=PL.filter(p=>p.x>300&&!p.mvx&&!p.cr&&!p.bo),p=ps[Math.floor(rnd()*ps.length)]||{x:600,w:100,y:G};
 chests.push({x:p.x+p.w/2,y:p.y,vy:0,open:0,item:Object.keys(SH).some(k=>SAVE.shs[k])?pickItem():'sh:std'})}
function heal(){P.hp=P.mh;P.st=P.ms;spark(P.x,P.y-30,'#7dff9b',24);ring(P.x,P.y-30,60,'#7dff9b')}
function openChest(ch){
 if(CKA)CKA.co=1;defer(saveRun);
 ST.chests++;spark(ch.x,ch.y-20,'#ffd24a',30);ring(ch.x,ch.y-10,60,'#ffd24a');shake=6;
 const it=ch.item;
 if(!it||(it.startsWith('sh:')?SAVE.shs[it.slice(3)]:(SAVE.perks.includes(it)||SAVE.relics.includes(it)))){gainSP(6,true);say('The chest holds skill points',2.4);return}
 if(it.startsWith('sh:')){const k=it.slice(3);SAVE.shs[k]=1;if(!SAVE.she)SAVE.she=k;say('Found the '+SH[k].n+'! Equip it in the camp (Tab)',3.6)}
 else if(PK[it]){SAVE.perks.push(it);SAVE.pl[it]=SAVE.pl[it]||1;say('Perk unlocked: '+PK[it].n+'. Equip it in the camp (Tab)',3.6)}
 else{SAVE.relics.push(it);say('Relic unlocked: '+RL[it].n+'. Equip it in the camp (Tab)',3.6)}
 save()}
/* ================= physics and combat ================= */
const FLY={bat:1,harpy:1,wraith:1};
function land(o,dt,drop){
 const py=o.y;o.vy+=1500*dt;o.y+=o.vy*dt;o.on=false;
 if(o.vy>=0){
  if(o.y>=G&&o.x>GX0-5&&o.x<WW+5&&(GX0<=0||py<=G+1)){o.y=G;o.vy=0;o.on=true;return}
  if(!drop)for(const p of PL)if(!p.dead&&o.x>p.x-6&&o.x<p.x+p.w+6&&py<=p.y+1&&o.y>=p.y){o.y=p.y;o.vy=0;o.on=true;return}}
 if(o.y>H+200){o.x=clamp(o.x,30,WW-30);o.y=G;o.vy=0;o.on=true}}
const cy=o=>o===B?o.y:(FLY[o.t]?o.y:o.y-18*(o.sc||1));
const fy=o=>o===B?o.y+34:(FLY[o.t]?o.y+24:o.y);
const bossBusy=()=>B&&(B.s==='intro'||B.s==='trans'||B.s==='tp'||B.s==='dying'||B.s==='swarm2');
const foes=()=>{const l=enemies.filter(e=>!e.dead&&e.s!=='down'&&!e.inv);if(B&&!bossBusy())l.push(B);return l};
const allFoes=()=>{const l=enemies.filter(e=>!e.dead);if(B)l.push(B);return l};
/* kill income is scaled by SPK; fractions carry over so the cut is exact. raw = fixed rewards */
function gainSP(n,raw){P.spf=(P.spf||0)+(raw?n:n*SPK*(1+(P.spb||0)));const w=Math.floor(P.spf+1e-9);if(w<1)return;P.spf-=w;P.sp+=w;ST.sp+=w;pops.push({x:P.x,y:P.y-72,t:'+'+w+' SP',l:1.1,c:'#ffd24a'})}
function kill(o){
 if(o.dead)return;
 if(o.t==='zombie'&&!o.rev){o.rev=1;o.hp=o.mh*.5;o.s='down';o.tm=2.5;o.bl=0;o.bn=0;spark(o.x,o.y-10,'#7a9a5a',14);return}
 o.dead=1;lootFrom(o);ghosts.push(Object.assign({},o,{dl:.45,stuck:0}));spark(o.x,cy(o),'#ffd24a',14);ST.kills++;SS.kills++;
 if(o.t==='tgob'){gainSP(12,true);chests.push({x:clamp(o.x,80,WW-150),y:o.y-30,vy:-320,open:0,item:gs.nol?'':pickItem()});say('Treasure goblin caught! It drops a chest',3)}
 else if(!o.boss)gainSP(EN[o.t].sp*(o.els?2:1)*(o.spm||1));
 /* elite powers on death, and kill-triggered boons */
 if(has(o,'split')&&!o.child)for(const sd of [-1,1]){const c=mk(o.t,clamp(o.x+sd*22,20,WW-20),o.y,{child:1,boss:1,rev:1,tm:.5,vy:-260});c.sc=(o.sc||1)*.72;c.hp=c.mh=Math.max(4,Math.round(o.mh*.35));enemies.push(c)}
 if(has(o,'boom'))zones.push({x:o.x,r:72,t:.75,m:.75,d:12,c:'#ff8a3a'});
 if(bo('leech'))P.hp=Math.min(P.mh,P.hp+3*bm('leech'));if(bo('lust'))P.lust=4;
 if(o.mini)miniDown(o)}
function miniDown(o){
 shake=20;flash=.45;hst=.15;ring(o.x,cy(o),160,'#ffd24a');ring(o.x,cy(o),90,'#ffffff');debris(o.x,cy(o),'#ffd24a',24);
 enemies.forEach(e=>{if(e!==o&&!e.dead){e.dead=1;spark(e.x,cy(e),'#ffffff',10);ghosts.push(Object.assign({},e,{dl:.45,stuck:0}))}});
 eshots=[];zones=[];timers=[];PL.forEach(p=>{p.warn=0});
 chests.push({x:clamp(o.x,80,WW-150),y:o.y-30,vy:-320,open:0,item:gs.nol?'':pickItem()});
 say(EN[o.t].nm+' is defeated! A chest drops',3.2)}
function dmg(o,a,c,crit){const d=a*P.mul;o.hp-=d;impact(o.x+(rnd()-.5)*12*(o.sc||1),cy(o)+(rnd()-.5)*14,c||'#ffffff',crit||a>=16,(P.x<o.x?0:PI)+(rnd()-.5)*1.2);ST.dealt+=d;SS.dealt+=d;if(P.ls)P.hp=Math.min(P.mh,P.hp+d*P.ls);
 pops.push({x:o.x+(rnd()-.5)*14,y:cy(o)-26*(o.sc||1),t:Math.max(1,Math.round(d))+(crit?'!':''),l:crit?1:.8,c:crit?'#ffe14a':(c||'#ffffff'),big:crit});return d}
function stun(o,t){if(!o||o===B||o.dead||o.mini||o.s==='down'||o.guard>0||o.t==='totem')return;const was=o.s==='stagger';o.s='stagger';o.tm=Math.max(was?o.tm||0:0,t);if(o.t==='wraith')o.phz=0}
function afterHit(o){if(o===B)check();else if(o.hp<=0)kill(o);else if(o.mini)miniPhase(o)}
/* k: L light, H heavy, A skill, Q quake, K knife or arrow, D thrown dagger, T thrown shield, X indirect (thorns, lightning, pull) */
function hurtFoe(o,a,k){
 if(o===B){if(bossBusy())return false}
 else{if(o.dead||o.s==='roar'||o.s==='down'||o.inv)return false;
  if(o.t==='wraith'&&o.phz){if(k!=='X'&&k!=='K')pops.push({x:o.x,y:o.y-30,t:'Phased',l:.6,c:'#99aadd'});return false}
  if(o.duck>0&&k!=='H'&&k!=='Q'){pops.push({x:o.x,y:cy(o)-26,t:'Ducked',l:.7,c:'#bbbbbb'});return false}
  if(warded(o)){if(k!=='X'&&!(o.wp>0)){o.wp=.6;pops.push({x:o.x,y:cy(o)-30,t:'Warded',l:.7,c:'#c58bff'})}return false}
  if(o.esh>0){o.esh-=a*P.mul*(k==='H'||k==='Q'?2:1);o.hf=.08;spark(o.x,cy(o),'#6fb8ff',6);if(o.esh<=0){o.esh=0;ring(o.x,cy(o),50,'#6fb8ff');pops.push({x:o.x,y:cy(o)-30,t:'Shield broken',l:.8,c:'#6fb8ff'})}return false}}
 const col=k==='L'?WP[P.w].lc:k==='H'?WP[P.w].hc:k==='X'?'#ffe14a':'#ffd24a';
 if(o.guard>0){
  if(k==='H'||k==='A'||k==='Q'){o.guard=0;shake=Math.max(shake,10);hst=Math.max(hst,.08);flash=Math.max(flash,.12);spark(o.x,cy(o),'#ff3b5c',24);ring(o.x,cy(o),60,'#ff3b5c');say('Guard broken! Strike now',1.2);
   if(o===B){B.s='stagger';B.t=2.4;B.sb=6;B.combo=0;B.base=G-34;dmg(B,12/P.mul,col)}
   else{o.gt=o.t==='champion'?5:7;o.s='stagger';o.tm=2;o.run=null;o.inv=0;dmg(o,a,col)}
   o.hf=.12;afterHit(o);return true}
  spark(o.x-o.f*30,cy(o),'#ffffff',5);if(k==='L'){P.x=clamp(P.x-P.f*14,30,WW-30);P.st=Math.max(0,P.st-6)}
  return false}
 if(o.s==='stagger')a*=1.6;
 if(P.bz)a*=1+P.bz*(1-P.hp/P.mh);
 if(P.lens&&(o===B||o.mini))a*=1.3;
 if(P.lust>0)a*=1+.25*bm('lust');if(bo('combo'))a*=1+bm('combo')*Math.min(.4,.04*(P.cbn||0));if(P.wolf&&P.hp<P.mh*.5)a*=1.1;if(P.airD&&!P.on)a*=1+P.airD;
 let crit=false;if(k!=='X'&&P.crit&&rnd()<P.crit){a*=2;crit=true}
 if(o.loot>0){for(let i=0;i<o.loot;i++)dropDagger(o.x,cy(o));o.loot=0;pops.push({x:o.x,y:cy(o)-40,t:'Dagger knocked loose!',l:1,c:'#c58bff'})}   /* a thief that is hit lets go of the dagger */
 dmg(o,a,col,crit);o.hf=.12;
 spark(o.x,cy(o),col,k==='H'||k==='Q'?16:7);shake=Math.max(shake,k==='H'||k==='Q'?8:3);
 if(k==='H'||k==='A'||crit){const an=(rnd()-.5)*1.5,c0=Math.cos(an)*38*(o.sc||1),s0=Math.sin(an)*38*(o.sc||1);streak(o.x-c0,cy(o)-s0,o.x+c0,cy(o)+s0,col,k==='H'?7:5,.2)}hst=Math.max(hst,k==='H'||k==='Q'?.07:.03);
 if(k!=='X'){P.cbn=(P.cbn||0)+1;P.cbt=2;{const hb=k==='H'||k==='Q'?bm('burn'):0;if(P.ember||hb)o.bn=Math.max(o.bn||0,3*Math.max(1,hb))}/* Hot Iron: 3 s of fire, 4.5 s with 2 copies, 6 s with 3 */if(P.frost&&(k==='H'||k==='Q'))o.ch=3;
  if(P.stm&&++P.hc>=4){P.hc=0;zap(o)}}
 afterHit(o);return true}
function zap(o){const L=P.stm,x=o.x,y=cy(o);bolts.push({x,y,l:.22,sd:rnd()*100});flash=Math.max(flash,.1);
 defer(()=>{foes().forEach(t=>{if(Math.abs(t.x-x)<75&&Math.abs(cy(t)-y)<90)hurtFoe(t,14+5*L,'X')})})}
function clearEnemies(){enemies.forEach(o=>{if(!o.dead&&o.stuck>0){for(let i=0;i<o.stuck;i++)dropDagger(o.x,cy(o));o.stuck=0}if(!o.dead&&o.loot>0){for(let i=0;i<o.loot;i++)dropDagger(o.x,cy(o));o.loot=0}});enemies=[]}
function check(){
 if(!B||B.s==='dying')return;
 if(B.hp<=0){if(!SAVE.races.includes('vampire')){SAVE.races.push('vampire');newRace='vampire';save()}
  /* the Vampiric perk drops only from the Count */
  if(!SAVE.perks.includes('vamp')){SAVE.perks.push('vamp');SAVE.pl.vamp=SAVE.pl.vamp||1;newPerk='vamp';save()}
  /* and so does his rapier, but only on Hard or God */
  if(DIFF>=2&&!SAVE.wf[5]){SAVE.wf[5]=1;newWeap=5;save()}
  if(TIER>=(SAVE.tier|0)&&(SAVE.tier|0)<5){SAVE.tier=(SAVE.tier|0)+1;newTier=SAVE.tier;save()}B.hp=0;B.s='dying';B.t=2.4;B.guard=0;clearEnemies();eshots=[];zones=[];timers=[];shake=20;flash=.5;hst=.2;say('Count Carmine falls!',2.4);return}
 if(B.ph===1&&B.hp<=B.mh*2/3)phase(2);else if(B.ph===2&&B.hp<=B.mh/3)phase(3)}
function phase(n){B.ph=n;B.s='trans';B.t=1.8;B.combo=0;B.guard=n===2?1:0;B.base=G-34;clearEnemies();eshots=[];zones=[];timers=[];shake=14;flash=.4;
 ring(B.x,B.y,200,'#ff3b5c');
 say(n===2?'Blood Shield: break it with a heavy attack or a skill. His attacks now hit harder and reach further':'Eclipse: block the flurry, parry the golden finisher. His attacks are at their strongest and widest',4.2)}

/* ---------- shields ---------- */
const shOwn=k=>(SAVE.shs[k]|0)>0;
/* with both daggers thrown the hero fights bare-handed: punches, plus the shield if one is carried */
const fists=()=>P.w===4&&P.dg<=0;
const shK=()=>(P.w<2||fists())&&SAVE.she&&shOwn(SAVE.she)&&!P.shOut?SAVE.she:'';
const shL=()=>{const k=shK();return k?SAVE.shs[k]|0:0};
const PCD=1;   /* seconds without a parry after a missed one */
const pwin=()=>{const k=shK(),L=shL();return .22+(k==='std'?.05*L:k==='lng'?.08*L:0)+.04*bm('wall')};
const smax=()=>{const k=shK();return(k==='std'||k==='lng')&&shL()>=5};
const sm=()=>{const k=shK(),L=shL(),wl=1-.4*bm('wall');if(!k)return wl;if(k==='thr')return(1-.06*L)*wl;if(L>=5)return 0;return(1-(k==='lng'?.15:.1)*L)*wl};
const frz=()=>P.frost?1.2:0;

/* d is scaled by armor, difficulty and Peril. pc is a share of max health that the hit takes at the least, whatever the armor, difficulty or Peril
   (touching a foe, the heaviest boss attacks); a health relic makes that share smaller (P.pcr). iv = how long you are untouchable after it */
function hurtP(d,pc,iv){
 if(P.hurt>0||cut||mode!=='play'||(B&&B.s==='dying'))return;
 let x=d*P.red*DMUL;if(pc)x=Math.max(x,pc*P.mh*(P.pcr||1));x*=P.hk?.5:1;P.hp-=x;impact(P.x,P.y-30,'#ff4d6d',1);ST.taken+=x;SS.taken+=x;P.hurt=iv||.7;P.lh=0;shake=Math.max(shake,9);hurtV=.35;spark(P.x,P.y-30,'#ff4d6d',12);
 if(P.hp<=0&&!lastStand()){P.hp=0;mode='lose'}}
/* a killing blow can be survived once per island by the Second Wind perk, and once more by the Warded Helm */
function lastStand(){
 if(P.sw&&!P.swUsed){P.swUsed=1;P.hp=Math.max(1,P.mh*P.sw);P.hurt=2;flash=.4;ring(P.x,P.y-30,120,'#7dff9b');say('Second Wind!',1.8);return true}
 if(P.helm&&!P.hlUsed){P.hlUsed=1;P.hp=1;P.hurt=P.helm;flash=.4;ring(P.x,P.y-30,120,'#ffd24a');ring(P.x,P.y-30,70,'#ffffff');say('The Warded Helm holds! You are untouchable for a moment',2.2);return true}
 return false}
/* the goblin race ducks under 1 hit in 5 */
function ducks(){if(!P.gob||rnd()>=.2)return false;P.dk=.4;P.hurt=Math.max(P.hurt,.35);pops.push({x:P.x,y:P.y-70,t:'Ducked!',l:.9,c:'#8fce6a',big:1});spark(P.x,P.y-40,'#8fce6a',8);return true}
/* touching a foe hurts: a share of your max health, the same on every difficulty and Peril, untouchable for 0.4 s after it.
   Small foes 5%, rising with a foe's usual health to 15% for a brute, a split-off child 5%, a mini boss 15%, Count Carmine 20%, 25% and 30% in his three phases.
   No touch from: totems, the treasure goblin, a rogue running off with a dagger, a see-through wraith, a dazed foe, a foe that has only just appeared or landed,
   slimes and bats (touching you is already their attack), a wolf mid-leap, a harpy mid-swoop, a mini boss mid-charge or mid-leap, and the Count while he
   jumps, dives, sweeps as bats, thrusts, lunges or drags you in (those moves have their own hits). A shield raised towards the foe stops it, and so does
   every dash that makes you untouchable (bat dash, Phantom Cloak) and every weapon skill, until a moment after them */
const TOUCHB={sm1:1,sm2:1,sm3:1,dive1:1,dive2:1,dive3:1,grab1:1,grab2:1,swarm1:1,swarm2:1,vortex:1,strike:1,stagger:1,tp:1};
let touchTip=0;
function touchPc(o){if(o===B)return[0,.2,.25,.3][B.ph]||.2;if(o.mini)return .15;if(o.child)return .05;return clamp(.05+.1*(((EN[o.t]&&EN[o.t].hp)||8)-8)/102,.05,.15)}
function touchBox(o){if(o===B)return{x:16,y0:B.y-40,y1:B.y+34};const s=o.sc||1;if(FLY[o.t])return{x:14,y0:o.y-16,y1:o.y+16};return{x:12*s,y0:o.y-40*s,y1:o.y}}
const touchOff=o=>o.t==='totem'||o.t==='tgob'||o.t==='slime'||o.t==='bat'||o.loot>0||o.d>0||o.s==='stagger'||o.s==='down'||!!o.inv||(o.t==='wraith'&&(o.phz||o.s==='wind'))||(o.t==='wolf'&&o.s==='leap')||(o.t==='harpy'&&o.s==='swoop')||(o.mini&&o.s==='run');
function touchFoes(dt){
 if(P.dash>0&&(P.phantom||P.vamp)||P.sk0)P.tgh=.3;else if(P.tgh>0)P.tgh-=dt;
 /* a foe that cannot touch you now (dazed, down, see-through or winding up as a wraith, mid-leap, mid-swoop, mid-charge, running off with a dagger)
    can touch you only 0.4 s after that ends, so a foe never turns harmful while you already stand inside it */
 for(const o of enemies){if(touchOff(o))o.ng=.4;else if(o.ng>0)o.ng-=dt}
 if(B){if(bossBusy()||TOUCHB[B.s])B.ng=.4;else if(B.ng>0)B.ng-=dt}
 if(P.hurt>0||P.tgh>0||cut||mode!=='play')return;
 for(const o of foes()){
  if(o.ng>0)continue;
  const b=touchBox(o);if(Math.abs(P.x-o.x)>=12+b.x||P.y-52>=b.y1||P.y<=b.y0)continue;
  const sd=P.x<o.x?-1:P.x>o.x?1:-P.f;
  if(P.blk&&P.f===-sd)continue;   /* the shield faces the foe */
  hurtP(0,touchPc(o),.4);
  if(P.hurt>0){if(!P.hk)P.x=clamp(P.x+sd*30,30,WW-30);pops.push({x:P.x,y:P.y-70,t:'Touched',l:.7,c:'#ff8a8a'});
   if(!touchTip){touchTip=1;say('Touching a foe hurts. Keep your distance, or dash through when your dash makes you untouchable',3.2)}}
  return}}
/* how far a lunge can carry you before you would bump into the foe in front of you */
function lungeRoom(n){for(const o of foes()){if(o.t==='totem'||o.t==='tgob')continue;const dd=(o.x-P.x)*P.f,b=touchBox(o);if(dd>0&&Math.abs(cy(o)-(P.y-26))<60)n=Math.min(n,Math.max(0,dd-(12+b.x)-6))}return n}
/* Parry Pull boon: a parry yanks the nearest foe that is out of reach (more than 110 away, less than 460) to just in front of you and dazes it.
   Never the Count, a mini boss, a totem, the treasure goblin, a bat he carries, a wraith while it is see-through or a foe the totems protect */
function parryPull(){let b=null,bd=460;for(const o of foes()){if(o===B||o.mini||o.t==='totem'||o.t==='tgob'||o.t==='sniper'||o.d>0||(o.t==='wraith'&&o.phz)||warded(o)||Math.abs(cy(o)-(P.y-26))>140)continue;const d=Math.abs(o.x-P.x);if(d>110&&d<bd){bd=d;b=o}}
 if(!b)return;const x0=b.x,y0=cy(b);b.x=clamp(P.x+(b.x>P.x?1:-1)*52,20,WW-20);streak(x0,y0,b.x,cy(b),'#7fd6c8',4,.3);spark(x0,y0,'#7fd6c8',10);spark(b.x,cy(b),'#ffffff',8);stun(b,.7*bm('yank'));pops.push({x:b.x,y:cy(b)-30,t:'Pulled!',l:.8,c:'#7fd6c8'})}
function parryFx(x,y){P.pok=1;impact(x,y,'#ffffff',1,0);impact(x,y,'#8fdcff',1,PI/2);streak(x-46,y-30,x+46,y+30,'#8fdcff',6,.24);streak(x+46,y-30,x-46,y+30,'#ffffff',5,.24);if(bo('shock'))pw.push({x:P.x,vx:430,d:18*bm('shock'),l:.8,hit:[]},{x:P.x,vx:-430,d:18*bm('shock'),l:.8,hit:[]});if(bo('yank'))parryPull();P.st=Math.min(P.ms,P.st+20);spark(x,y,'#ffffff',24);ring(x,y,50,'#ffffff');shake=Math.max(shake,10);flash=Math.max(flash,.14);hst=Math.max(hst,.05);pops.push({x:P.x,y:P.y-66,t:'PARRY!',l:.9,c:'#ffffff',big:1})}
/* returns 0 miss, 1 hit, 2 parried, 3 blocked */
function foeHit(o,dm,cost,reach,opt){
 if(P.hurt>0||cut||mode!=='play')return 0;
 if(!(Math.abs(P.x-o.x)<reach&&(P.x-o.x)*o.f>-10&&Math.abs(P.y-fy(o))<45))return 0;
 const unb=opt&&opt.unb;
 if(!unb&&P.blk&&P.bt<=pwin()){parryFx((P.x+o.x)/2,P.y-30);if(P.th)defer(()=>hurtFoe(o,P.th*2,'X'));return 2}
 if(!unb&&P.blk){P.st-=cost*sm();P.x=clamp(P.x+o.f*22,30,WW-30);spark((P.x+o.x)/2,P.y-30,'#8fdcff',8);shake=Math.max(shake,4);
  if(P.st<=0){P.st=0;P.blk=0;P.stun=.9;pops.push({x:P.x,y:P.y-66,t:'Guard broken!',l:1,c:'#ff8a3d'})}
  if(P.th)defer(()=>hurtFoe(o,P.th,'X'));return 3}
 if(ducks())return 0;
 hurtP(dm,opt&&opt.pc);if(!P.hk)P.x=clamp(P.x+o.f*34,30,WW-30);P.act='';if(P.th)defer(()=>hurtFoe(o,P.th,'X'));return 1}

/* ---------- island-to-island cutscene: scripted hops, no physics, cannot touch chests ---------- */
function rightStones(){stones=[{x:WW+50,y:300,w:90},{x:WW+190,y:270,w:90},{x:WW+330,y:300,w:90}]}
function startCut(kind){
 let pts;
 if(kind==='leave'){
  if(CUR.tall){const x=P.x,y=P.y;stones=[{x:x+60,y:y-12,w:90},{x:x+200,y:y-42,w:90},{x:x+340,y:y-12,w:90}];pts=[{x,y},{x:x+105,y:y-12},{x:x+245,y:y-42},{x:x+385,y:y-12},{x:x+530,y:y+8}]}
  else{rightStones();pts=[{x:P.x,y:P.y}];if(P.y<G-5)pts.push({x:Math.min(P.x+50,WW-26),y:G});pts.push({x:WW-24,y:G,run:1},{x:WW+95,y:300},{x:WW+235,y:270},{x:WW+375,y:300},{x:WW+520,y:320})}}
 else if(th.castle){stones=[];P.x=-30;P.y=G;pts=[{x:-30,y:G},{x:80,y:G,run:1}]}
 else{stones=[{x:-420,y:300,w:90},{x:-280,y:270,w:90},{x:-140,y:300,w:90}];P.x=-375;P.y=300;pts=[{x:-375,y:300},{x:-235,y:270},{x:-95,y:300},{x:70,y:G}]}
 cut={kind,pts,i:0,u:0};P.vy=0;P.f=1;P.act='';P.sk0='';P.hk=0;P.blk=0;P.dash=0;P.stun=0;P.mv=false;P.on=true;
 if(kind==='arrive'){fade=1;cam=th.castle?0:clamp(P.x-W/2,-520,WW-W+520);camP=cam}}
function upCut(dt){
 if(cut.kind==='journey')return jnStep(dt);
 const a=cut.pts[cut.i],b=cut.pts[cut.i+1],run=!!b.run,dur=Math.max(.18,Math.abs(b.x-a.x)/(run?300:340));
 cut.u+=dt/dur;const u=Math.min(1,cut.u);
 P.x=lerp(a.x,b.x,u);P.y=run?b.y:lerp(a.y,b.y,u)-184*u*(1-u);P.on=run||u>=1;P.vy=run?0:(u<.5?-200:200);P.mv=run;if(run)P.wt+=14*dt;P.f=1;
 if(cut.kind==='leave'&&cut.i>=cut.pts.length-2)fade=Math.max(fade,u);
 if(cut.u>=1){if(!run)for(let i=0;i<6;i++)fx.push({x:b.x,y:b.y-2,vx:(rnd()-.5)*140,vy:-rnd()*60,l:.3,c:'#c9a46b',s:4,rd:1});if(!run)P.lt=.1;cut.i++;cut.u=0}
 if(cut.i>=cut.pts.length-1||tap('enter'))endCut()}
function endCut(){
 const k=cut.kind;cut=null;
 if(k==='leave'){const jf=CUR;setupStage(wv,NEXT||undefined);jnBegin(jf);return}
 stones=[];P.x=th.castle?80:70;P.y=G;P.vy=0;P.on=true;P.jc=0;P.mv=false;P.hurt=0;P.wsw=.3;arrived();
 const g0=CUR.goal;
 if(g0==='boss')say('Count Carmine rises from his throne',2.8);
 else if(g0==='mini')say(EN[CUR.mini].nm+' blocks the way!',3);
 else{say(CUR.name+': '+GOALS[g0],g0==='clear'?2.8:4);if(CUR.haz)after(g0==='clear'?3:4.2,()=>{if(!cleared)say('Hazard: '+HZN[CUR.haz],3.2)});if(gs.ev)after(g0==='clear'?3:4.2,()=>{if(!cleared&&gs.ev)say('Event: '+EVN[gs.ev.k],3.4)})}}

/* ---------- journeys between islands ----------
   After the hero hops off an island (startCut('leave')) the next island is set up at once (setupStage, exactly as before) and a JOURNEY
   plays: a full-screen scene of 4 to 9 s painted in the destination's theme colours (th), with the real hero drawing; then the usual
   arrival (startCut('arrive')). The journey lives in cut (cut.kind==='journey'), so cut=null cancels it (the hero already stands at the
   island's arrival spot), Enter skips it, and noScene() never starts one. The destination's arrival checkpoint is written as the journey
   starts, so a page closed mid-journey continues on the new island, with the usual hop-in.
   ADDING A JOURNEY: jnDef('name',{pick,dur,start,step,draw,castle,out})
    pick(from,to)  weight of this journey for a trip from island def `from` to island def `to` (0 = never). The castle (to.goal==='boss')
                   only takes journeys marked castle:1, and those go nowhere else. The journey played last is skipped when another fits.
    dur            seconds (a number, or a function (s) => seconds): 4 to 7, the castle road 8
    start(s)       once: build the cached layers (jnLayer), place things. s is the journey state (= cut): s.t time, s.u = t/dur, s.dur,
                   s.from, s.to (island defs), s.th (the destination's TH colours), s.rd (a random number 0..1 fixed for this trip)
    step(s,dt)     moves things and plays sounds (jnAt(s,key,t,name): a sound once when s.t passes t)
    draw(s)        paints the whole screen (800 x 450, screen units). The island card, 'Enter skips' and the fades are added after it
    out            the colour the journey fades out to, as 'r,g,b' (default night blue-black)
   Helpers: jnHero(x,y,o)  the real hero (drawP) with its feet at x,y; o = {f,mv,wt,on,vy,lt,sc,sh} (sc scale, sh false: no shadow)
            jnLayer(s,k,w,h,fn)  an off-screen picture built once per trip (fn draws into it with g); blit(it,x,y) or jnTile it
            jnTile(cv,x,y)  a picture that repeats sideways, shifted by x (parallax: x = -camera*factor)
            jnSky(s)        the destination's sky with its sun or moon and stars (cached)
            jnIsle(w,top,seed,dir,c)  paints a floating island (grass top at y=top) in the colours c, trees or spires on top
            jnStepSfx(s,ph,name)  a footstep sound each time the stride phase ph passes half a stride
            jnR(seed) a seeded random generator, jnE(u) a smooth ease, jnAmb(dx) the island's weather particles moved by dx */
const JN={},JNL=[];let jnLast='';
const jnOn=()=>!!cut&&cut.kind==='journey';
function jnDef(k,o){if(!JN[k])JNL.push(k);JN[k]=o;return o}
function jnPick(from,to){
 const bos=to.goal==='boss';let c=JNL.map(k=>({k,w:!!JN[k].castle===bos?Math.max(0,+JN[k].pick(from,to)||0):0})).filter(o=>o.w>0);
 if(c.some(o=>o.k!==jnLast))c=c.filter(o=>o.k!==jnLast);
 let r=rnd()*c.reduce((a,o)=>a+o.w,0);for(const o of c)if((r-=o.w)<0)return o.k;return c.length?c[c.length-1].k:''}
/* called by endCut right after the next island is set up; from = the island just left */
function jnBegin(from){
 if(noScene()||mode!=='play'||!from)return;
 const k=jnPick(from,CUR);if(!k)return;const d=JN[k];
 cut=null;stones=[];P.x=th.castle?80:70;P.y=G;P.vy=0;P.on=true;P.mv=false;P.jc=0;
 arrived();   /* the destination's arrival checkpoint now: closing the page mid-journey continues on the new island */
 const s={kind:'journey',jn:k,t:0,u:0,from,to:CUR,th,rd:rnd(),lay:{},once:{},stepN:-1,dx:0};
 s.dur=clamp(+(typeof d.dur==='function'?d.dur(s):d.dur)||6,3,10);jnLast=k;
 s.card=jnCardTxt();d.start(s);cut=s;sfx('jn_start')}
function jnStep(dt){const s=cut,d=JN[s.jn];SS.time-=dt;s.t+=dt;   /* the trip does not count as time spent on the island */
 s.u=clamp(s.t/s.dur,0,1);if(d.step)d.step(s,dt);if(cut===s&&(s.t>=s.dur||tap('enter')))jnEnd(s)}
/* the journey is over (or skipped): the usual arrival; the castle road already ends inside the hall */
function jnEnd(s){cut=null;sfx('jn_arrive');startCut('arrive');if(JN[s.jn].castle){endCut();fade=0;flash=1}}
function jnDraw(){
 const s=cut,d=JN[s.jn];g.save();d.draw(s);g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over';
 jnCard(s);
 g.textAlign='center';g.font='11px '+FB;g.fillStyle='rgba(255,255,255,.7)';g.fillText('Enter skips',W/2,H-14);
 const f=Math.max(1-s.t/.5,(s.t-(s.dur-.45))/.45);
 if(f>0){g.fillStyle='rgba('+(d.out||'10,5,25')+','+Math.min(1,f).toFixed(2)+')';g.fillRect(0,0,W,H)}}
/* the card: which island this is and what waits there, in the HUD's words */
function jnCardTxt(){
 const c=CUR,t=(wv>NS+1?'Endless isle '+depth():'Isle '+wv+' of '+(NS+1))+' · '+c.name;
 const gl=c.goal==='mini'?EN[c.mini].nm+' guards this island':c.goal==='boss'?GOALS.boss:GOALS[c.goal]+(c.kind==='elite'?' · elite foes':'');
 return[t,gl,c.haz&&HZN[c.haz]?'Hazard: '+HZN[c.haz]:'']}
function jnCard(s){
 const a=clamp(Math.min((s.t-.5)/.45,(s.dur-.6-s.t)/.45),0,1);if(a<=0)return;
 const L=s.card;if(!s.cw){g.font='700 17px '+FD;let w=g.measureText(L[0]).width;g.font='12px '+FB;w=Math.max(w,g.measureText(L[1]).width,g.measureText(L[2]).width);s.cw=Math.min(620,Math.ceil(w)+70)}
 const w=s.cw,h=L[2]?72:56,c=jnLayer(s,'card',w,h,()=>{
  g.fillStyle='rgba(14,8,22,.74)';rr(1,1,w-2,h-2,10);g.fill();g.strokeStyle='rgba(232,194,122,.75)';g.lineWidth=1.2;rr(4.5,4.5,w-9,h-9,7);g.stroke();
  g.fillStyle='#e8c27a';for(const x of [16,w-16]){g.beginPath();g.moveTo(x,17);g.lineTo(x+5,23);g.lineTo(x,29);g.lineTo(x-5,23);g.closePath();g.fill()}
  g.textAlign='center';g.fillStyle='#ffffff';g.font='700 17px '+FD;g.fillText(L[0],w/2,29);
  g.fillStyle='#f3e6c8';g.font='12px '+FB;g.fillText(L[1],w/2,47);if(L[2]){g.fillStyle='#ffb27a';g.font='11px '+FB;g.fillText(L[2],w/2,63)}});
 g.globalAlpha=a;blit(c,Math.round(W/2-w/2),Math.round(16-(1-a)*8));g.globalAlpha=1}
/* the real hero, drawn with its feet at screen x,y in one of the poses it already has; P is put back as it was afterwards */
const JNP=['x','y','f','mv','wt','on','vy','lt','lock','act','sk0','dash','hurt','shOut','stun','blk'];
function jnHero(x,y,o){
 o=o||{};const sv=JNP.map(n=>P[n]),c=o.sc||1;
 P.x=0;P.y=0;P.f=o.f||1;P.mv=!!o.mv;P.wt=o.wt||0;P.on=o.on!==false;P.vy=o.vy||0;P.lt=o.lt||0;P.lock=null;P.act='';P.sk0='';P.dash=0;P.hurt=0;P.shOut=null;P.stun=0;P.blk=0;
 g.save();g.translate(x,y);if(c!==1)g.scale(c,c);
 if(o.sh!==false){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,2,15,4,0,0,TAU);g.fill()}
 try{drawP()}finally{g.restore();JNP.forEach((n,i)=>{P[n]=sv[i]})}}
function jnLayer(s,k,w,h,fn){let c=s.lay[k];if(!c){const p=mkCv(w,h);onto(p[1],fn);c=s.lay[k]=p[0]}return c}
function jnTile(cv,x,y){const w=cv.lw;let a=x%w;if(a>0)a-=w;for(;a<W;a+=w)g.drawImage(cv,Math.round(a*S)/S,y,w,cv.lh)}
const jnE=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
function jnR(seed){let a=(seed*9301+49297)%233280||1;return()=>(a=(a*9301+49297)%233280)/233280}
function jnAt(s,k,t,name,o){if(s.once[k]||s.t<t)return false;s.once[k]=1;if(name)sfx(name,o);return true}
function jnStepSfx(s,ph,name){const n=Math.floor(ph/PI);if(n!==s.stepN){if(s.stepN>=0)sfx(name,{v:.35});s.stepN=n}}
/* the island's own weather (rain, snow, leaves, fireflies, embers ...) drifting with the journey's camera */
function jnAmb(dx){const c0=cam,p0=camP;cam=dx;camP=0;try{drawAmb()}finally{cam=c0;camP=p0}}
function jnSky(s){
 const c=s.th;return blit(jnLayer(s,'sky',W,H,()=>{
  g.fillStyle=lg(0,0,0,H,c.sky[0],c.sky[1],c.sky[2]);g.fillRect(0,0,W,H);
  const r=jnR(7),dark=!!(c.stars||c.moon);
  if(dark)for(let i=0;i<90;i++){g.globalAlpha=.25+r()*.6;g.fillStyle='#ffffff';const z=r()<.12?1.8:1;g.fillRect(r()*W,r()*H*.6,z,z)}
  g.globalAlpha=1;
  if(c.orb){const x=610,y=92;halo(x,y,150,c.orb,.55);halo(x,y,70,c.orb,.6);g.fillStyle=c.orb;circ(x,y,dark?22:30);g.fill();
   if(dark){g.fillStyle='rgba(0,0,0,.12)';circ(x-7,y-4,6);g.fill();circ(x+6,y+7,4);g.fill()}}}),0,0)}
/* a floating island: flat grass top at y=top across x 0..w, a rock body tapering to a tip below; dir = the side its edge faces
   (1 right, -1 left); c = TH colours. Trees for green themes, glowing spires for the rest */
function jnIsle(w,top,seed,dir,c){
 const r=jnR(seed),dk=c.dirt,gr=c.gr,tip=top+170+r()*60,tx=w*(.45+r()*.1);
 const pts=[];for(let i=0;i<=14;i++){const u=i/14;pts.push([u*w,top+10+(tip-top-10)*Math.pow(Math.sin(PI*u),.75)*(1-.25*Math.abs(u-tx/w))+(i%14?(r()-.5)*16:0)])}
 g.fillStyle=lg(0,top,0,tip,dk[0],dk[1],mix(dk[1],'#000000',.35));g.beginPath();g.moveTo(0,top);pts.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(w,top);g.closePath();g.fill();
 g.save();g.clip();g.strokeStyle=hexA(mix(dk[1],'#000000',.4),.45);g.lineWidth=2;
 for(let k=0;k<5;k++){const y=top+26+k*26;g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=40)g.lineTo(x,y+Math.sin(x*.05+k*2)*5);g.stroke()}
 g.fillStyle=hexA(mix(dk[0],'#ffffff',.25),.35);for(let k=0;k<26;k++){const x=r()*w,y=top+18+r()*(tip-top)*.7;g.beginPath();g.ellipse(x,y,4+r()*8,2+r()*3,0,0,TAU);g.fill()}
 g.fillStyle=lg(dir>0?w:0,0,dir>0?w-60:60,0,'rgba(255,255,255,.14)','rgba(255,255,255,0)');g.fillRect(0,top,w,tip-top);g.restore();
 /* hanging roots */
 g.strokeStyle=mix(c.trunk||dk[1],'#000000',.2);g.lineWidth=1.6;for(let k=0;k<9;k++){const x=20+r()*(w-40),l=14+r()*30;g.beginPath();g.moveTo(x,top+12);g.quadraticCurveTo(x+(r()-.5)*14,top+12+l*.6,x+(r()-.5)*10,top+12+l);g.stroke()}
 /* the grass cap with a scalloped lip and blades */
 g.fillStyle=gr[0];g.beginPath();g.moveTo(-4,top-3);g.lineTo(w+4,top-3);for(let x=w+4;x>=-4;x-=12)g.quadraticCurveTo(x-6,top+16+r()*5,x-12,top+9);g.closePath();g.fill();
 g.fillStyle=gr[1];g.fillRect(-4,top-4,w+8,8);g.fillStyle=gr[2];g.fillRect(-4,top-4,w+8,2.5);
 g.fillStyle=gr[1];for(let x=0;x<w;x+=5){const h=3+r()*6;g.beginPath();g.moveTo(x,top-3);g.lineTo(x+1.5+r(),top-3-h);g.lineTo(x+3.5,top-3);g.fill()}
 if(c.fl){const fc=['#ffffff','#ffe14a','#ff8ab0','#b08aff'];for(let k=0;k<14;k++){g.fillStyle=fc[k%4];circ(r()*w,top-4-r()*4,1.8);g.fill()}}
 /* what grows on top: trees (never in front of the bridge end), else rock spires with glowing tips */
 const t0=th;th=c;try{
  const n=3+Math.floor(r()*2);for(let k=0;k<n;k++){const x=dir>0?20+r()*(w-130):110+r()*(w-130),sc=.7+r()*.45;
   if(c.leaf){g.save();g.translate(0,top);tree(x,sc,r);g.restore()}
   else{const h=50+r()*70;g.fillStyle=lg(x-10,0,x+10,0,mix(c.mt[0],'#000000',.1),c.mt[1]);g.beginPath();g.moveTo(x-12,top);g.lineTo(x-3,top-h);g.lineTo(x+3,top-h+6);g.lineTo(x+12,top);g.closePath();g.fill();
    if(c.glow){halo(x,top-h,22,c.glow,.8);g.fillStyle=c.glow;circ(x-1,top-h+2,2.6);g.fill()}}}
 }finally{th=t0}}
/* a bank of clouds that repeats every w (tiles cleanly) */
function jnClouds(w,h,seed,col,sh,n,sc){const r=jnR(seed);for(let i=0;i<n;i++){const x=r()*w,y=h*.35+r()*h*.45,s=sc*(.8+r()*.7);for(const dx of [-w,0,w])if(x+dx>-90*s&&x+dx<w+90*s)cloud(x+dx,y,s,col,sh)}
 g.fillStyle=col;g.fillRect(0,h*.72,w,h*.28)}
/* ---- the rope bridge: a plank bridge sagging between two sky islands; the fallback for every island ----
   world units: the bridge hangs from x=0 (the island left behind) to x=L (the destination), its ends at y=0, sagging SAG in the middle.
   The camera starts wide on the whole bridge and closes in as the hero crosses, so the destination grows nearer */
const JNB={L:880,N:40,SAG:58,CR:17,PW:19};
const jnBy=x=>x<=0||x>=JNB.L?0:JNB.SAG*Math.sin(PI*x/JNB.L);
/* the bridge's surface at x: its sag, the dip under the hero's weight, and each plank's own spring */
function jnBdip(s,x){const h=s.hx;if(h<=0||h>=JNB.L)return 0;const d=(x-h)/85;return 15*Math.sin(PI*h/JNB.L)*Math.exp(-d*d)}
function jnBsway(s,x){const e=Math.sin(PI*clamp(x/JNB.L,0,1));return e*(Math.sin(s.t*1.6+x*.006)*2.6+s.gust*Math.sin(s.t*8.5+x*.012)*5.5)}
const jnBrope=(s,x,o)=>jnBy(x)*.8-36-o+jnBdip(s,x)*.55+jnBsway(s,x);
jnDef('bridge',{pick:()=>1,dur:6.4,
 start(s){
  const c=s.th,fc=TH[s.from.th]||c,r=jnR(Math.floor(s.rd*1e5)+3);
  Object.assign(s,{hx:-110,hy:0,jv:0,mode:'walk',mt:0,wt:0,f:1,lt:0,gust:0,gt:-9,cxs:0,
   pk:Array.from({length:JNB.N},()=>({d:0,v:0})),cr:{st:0,t:0,x:0,y:0,vy:0,a:0,va:0},sp:[],wd:[],
   birds:Array.from({length:5},(_,i)=>({x:W+30+i*26+r()*18,y:96+Math.abs(i-2)*13+r()*8,p:r()*6,s:.8+r()*.3}))});
  s.isA=jnLayer(s,'isA',640,330,()=>{g.translate(0,50);jnIsle(640,0,11,1,fc);jnPosts(628)});
  s.isB=jnLayer(s,'isB',680,330,()=>{g.translate(0,50);jnIsle(680,0,29+Math.floor(s.rd*50),-1,c);jnPosts(14)});
  const haze=mix(c.mt[1],c.sky[1],.5),haze2=mix(c.mt[0],c.sky[2],.55);
  s.far=jnLayer(s,'far',1100,260,()=>{const q=jnR(5);
   g.fillStyle=haze2;g.beginPath();g.moveTo(0,260);for(let x=0;x<=1100;x+=55)g.lineTo(x,200-Math.abs(Math.sin(x*.011+1))*70-q()*20);g.lineTo(1100,260);g.closePath();g.fill();
   for(let i=0;i<5;i++){const x=60+i*215+q()*60,w=70+q()*90,y=60+q()*90;g.fillStyle=haze;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.quadraticCurveTo(x+w*.6,y+w*.7,x+w*.45,y+w*.9);g.quadraticCurveTo(x+w*.3,y+w*.5,x,y);g.fill();
    g.fillStyle=mix(haze,c.sky[2],.25);g.fillRect(x,y-2,w,3);for(let k=0;k<3;k++){g.beginPath();el(x+w*(.2+k*.27),y-5,7+q()*5,6+q()*4);g.fill()}}});
  const cb=mix(c.cl,c.sky[2],.25),cs=mix(c.cl,c.sky[0],.3);
  s.cl1=jnLayer(s,'cl1',1000,150,()=>jnClouds(1000,150,21,cb,mix(cb,c.sky[0],.35),11,1.5));
  s.cl2=jnLayer(s,'cl2',1200,130,()=>jnClouds(1200,130,33,c.cl,cs,10,1.9));
  s.mid=[0,1].map(i=>jnLayer(s,'mid'+i,240,190,()=>{g.translate(10,40);g.scale(.42,.42);jnIsle(500,0,41+i*17,i?-1:1,c)}));
  s.pl=jnLayer(s,'plank',JNB.PW+2,8,()=>{g.fillStyle='#4a2c16';rr(0,0,JNB.PW+2,8,2);g.fill();g.fillStyle=lg(0,1,0,7,'#b07c48','#8a5a32');rr(1,1,JNB.PW,6,1.5);g.fill();
   g.fillStyle='rgba(255,230,190,.35)';g.fillRect(2,1.5,JNB.PW-2,1.2);g.fillStyle='#3a2210';g.fillRect(3,3.5,1.4,1.4);g.fillRect(JNB.PW-2.4,3.5,1.4,1.4)})},
 step(s,dt){
  const L=JNB.L,on=s.hx>0&&s.hx<L,sy=()=>jnBy(s.hx)+jnBdip(s,s.hx);
  s.mt+=dt;s.lt=Math.max(0,s.lt-dt);
  if(s.mode==='walk'||s.mode==='hurry'){const v=s.mode==='walk'?170:235;s.hx+=v*dt;s.wt+=(s.mode==='walk'?12:16)*dt;s.hy=sy();
   const ci=JNB.CR,cx=(ci+.5)*L/JNB.N;if(s.mode==='walk'&&s.hx>=cx-5){s.mode='hop';s.mt=0;s.jv=-250;s.cr.st=1;s.cr.t=0;sfx('jn_plank_crack');jnSplint(s,cx,jnBy(cx),10)}
   if(s.hx>=L+95){s.hx=L+95;s.mode='end'}
   jnStepSfx(s,s.wt,on?'jn_step_wood':'jn_step_grass');
   if(on&&Math.floor(s.wt/PI)!==s.lastN){s.lastN=Math.floor(s.wt/PI);const i=clamp(Math.floor(s.hx/L*JNB.N),0,JNB.N-1);s.pk[i].v+=60}}
  else if(s.mode==='hop'){s.hx+=150*dt;s.jv+=900*dt;s.hy+=s.jv*dt;const y=sy();
   if(s.cr.st===1&&s.mt>.16){s.cr.st=2;const cx=(JNB.CR+.5)*L/JNB.N;Object.assign(s.cr,{x:cx,y:jnBy(cx)+jnBdip(s,cx),vy:-40,a:0,va:(rnd()<.5?-1:1)*(3+rnd()*2)});jnSplint(s,cx,s.cr.y,14)}
   if(s.jv>0&&s.hy>=y){s.hy=y;s.mode='look';s.mt=0;s.lt=.14;s.pk[clamp(Math.floor(s.hx/L*JNB.N),0,JNB.N-1)].v+=140;sfx('jn_step_wood',{v:.5})}}
  else if(s.mode==='look'){s.hy=sy();s.f=s.mt>.12&&s.mt<.62?-1:1;if(s.mt>.75){s.mode='hurry';s.f=1}}
  else s.hy=sy();
  /* the planks spring back after each step */
  for(const p of s.pk){p.v+=(-170*p.d-9*p.v)*dt;p.d+=p.v*dt}
  if(s.cr.st===2){const q=s.cr;q.vy+=760*dt;q.y+=q.vy*dt;q.a+=q.va*dt}
  for(let i=s.sp.length-1;i>=0;i--){const p=s.sp[i];p.l-=dt;if(p.l<=0){s.sp.splice(i,1);continue}p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt}
  /* two gusts: the ropes swing harder and streaks of wind race past */
  for(const t0 of [1.9,4.2])if(s.t>=t0&&s.t<t0+1.4){if(jnAt(s,'g'+t0,t0,'jn_wind',{v:.6}))s.gt=t0}
  s.gust=s.t>=s.gt&&s.t<s.gt+1.4?Math.sin(PI*(s.t-s.gt)/1.4):0;
  if(s.gust>.25&&rnd()<dt*18)s.wd.push({x:-60,y:40+rnd()*330,v:900+rnd()*500,l:30+rnd()*70});
  for(let i=s.wd.length-1;i>=0;i--){const w=s.wd[i];w.x+=w.v*dt;if(w.x>W+120)s.wd.splice(i,1)}
  if(s.t>1.3){jnAt(s,'bird',1.5,'jn_bird',{v:.5});for(const b of s.birds)b.x-=110*b.s*dt}},
 draw(s){
  const c=s.th,L=JNB.L,e=jnE((s.t-.2)/4.9),z=lerp(.64,1,e),cx=Math.min(lerp(L*.5,s.hx+150,e),L+330),Y0=250-18*e,pc=cx*z;
  s.dx=pc-(s.pc===undefined?pc:s.pc);s.pc=pc;
  jnSky(s);
  if(c.orb&&!c.stars){g.save();g.translate(610,92);for(let i=0;i<4;i++){g.save();g.rotate(PI*(.18+i*.13)+Math.sin(s.t*.4+i)*.02);pillar(0,-10,70+i*20,-520,c.orb,.07+.03*Math.sin(s.t*1.3+i*2));g.restore()}g.restore()}
  jnTile(s.far,-pc*.08,120);
  jnTile(s.cl1,-pc*.22-s.t*10,318);
  s.mid.forEach((m,i)=>{const x=(i?740:170)-pc*.32+(i?60:0),y=(i?150:200)+Math.sin(s.t*1.1+i*2)*5;g.drawImage(m,(((x+300)%1300)+1300)%1300-300,y,m.lw,m.lh)});
  /* birds crossing, wings beating */
  if(s.t>1.3){g.strokeStyle=hexA(mix(c.sky[0],'#000000',.55),.8);g.lineWidth=1.6;g.lineCap='round';g.beginPath();
   for(const b of s.birds){const w=Math.sin(s.t*11+b.p)*4.5,x=b.x,y=b.y+Math.sin(s.t*2+b.p)*3;g.moveTo(x-7,y-w);g.quadraticCurveTo(x-3,y-1,x,y+1);g.quadraticCurveTo(x+3,y-1,x+7,y-w)}g.stroke()}
  /* the near world, zoomed: the islands, the bridge and the hero */
  g.save();g.translate(W/2,Y0);g.scale(z,z);g.translate(-cx,0);
  g.drawImage(s.isA,-628,-50,s.isA.lw,s.isA.lh);g.drawImage(s.isB,L-14,-50,s.isB.lw,s.isB.lh);
  const n=JNB.N,dx=L/n,px=i=>(i+.5)*dx,py=i=>jnBy(px(i))+jnBdip(s,px(i))+s.pk[i].d;
  jnRope(s,-4,'#7a5a36',1.8);   /* the far rope, behind the planks */
  g.strokeStyle='#6a4a2a';g.lineWidth=1;g.beginPath();for(let i=1;i<n;i+=2){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i);g.moveTo(x,py(i));g.lineTo(x,jnBrope(s,x,4))}g.stroke();
  for(let i=0;i<n;i++){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i),y=py(i),a=Math.atan2(py(Math.min(n-1,i+1))-py(Math.max(0,i-1)),dx*2);
   g.save();g.translate(x,y);g.rotate(a+(i===JNB.CR&&s.cr.st===1?.18*Math.sin(s.t*40):0));g.drawImage(s.pl,-dx/2+1,-3,s.pl.lw,s.pl.lh);
   if(i===JNB.CR&&s.cr.st===1){g.strokeStyle='#2a1406';g.lineWidth=1.2;g.beginPath();g.moveTo(-2,-3);g.lineTo(1,0);g.lineTo(-1,2);g.lineTo(2,5);g.stroke()}g.restore()}
  /* the loose plank tumbling into the clouds */
  if(s.cr.st===2&&s.cr.y<900){g.save();g.translate(s.cr.x,s.cr.y);g.rotate(s.cr.a);g.drawImage(s.pl,-dx/2,-4,s.pl.lw,s.pl.lh);g.restore()}
  for(const p of s.sp){g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.w/2,-1,p.w,2.2);g.restore()}
  const hm=s.mode==='walk'||s.mode==='hurry';
  jnHero(s.hx,s.hy-3,{f:s.f,mv:hm,wt:s.wt,on:s.mode!=='hop',vy:s.jv,lt:s.lt,sc:1.05});
  jnRope(s,0,'#c9a46b',2.4);   /* the near rope, in front of the hero */
  g.restore();
  jnTile(s.cl2,-pc*.55-s.t*16,352);
  /* wind streaks */
  if(s.wd.length){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.3;g.beginPath();for(const w of s.wd){g.moveTo(w.x,w.y);g.lineTo(w.x+w.l,w.y-w.l*.05)}g.stroke()}
  jnAmb(s.dx*.5)}});
function jnPosts(x){g.fillStyle='#4a2c16';g.fillRect(x-4,-50,8,52);g.fillStyle='#7a4e2a';g.fillRect(x-3,-50,6,50);g.fillStyle='#c9a46b';g.fillRect(x-4.5,-40,9,3);g.fillRect(x-4.5,-26,9,3);g.fillStyle='#5a3a1e';g.fillRect(x-5,-53,10,4)}
function jnRope(s,o,col,w){const L=JNB.L;g.strokeStyle=col;g.lineWidth=w;g.lineJoin='round';g.beginPath();g.moveTo(-14,-46-o*.2);for(let x=0;x<=L;x+=L/20)g.lineTo(x,jnBrope(s,x,o));g.lineTo(L+14,-46-o*.2);g.stroke()}
function jnSplint(s,x,y,n){for(let i=0;i<n;i++)s.sp.push({x:x+(rnd()-.5)*16,y,vx:(rnd()-.5)*160,vy:-60-rnd()*160,a:rnd()*6,va:(rnd()-.5)*20,w:3+rnd()*5,l:1.2,c:rnd()<.5?'#8a5a32':'#c08a52'})}
/* ---- the forest trail: a walk along a path through layered woods, for meadow, autumn, dusk, sunset and night islands ----
   screen units; the camera scrolls at a steady pace while the hero walks a little faster, drifting from the left towards the middle */
const JNF={GY:380,TH:['meadow','autumn','dusk','sunset','night']};
const jnFx=(s,t)=>150+178*t,jnFc=t=>118*t;   /* the hero's world x and the camera's at time t */
jnDef('forest',{pick:(f,t)=>JNF.TH.includes(t.th)?2:0,dur:6.2,
 start(s){
  const c=s.th,r=jnR(Math.floor(s.rd*1e5)+9),GY=JNF.GY,dark=!!c.stars||s.to.th==='dusk',lf=c.leaf,haze=c.sky[1];
  const an=s.to.th==='night'||s.to.th==='dusk'?'owl':s.to.th==='meadow'?(s.rd<.5?'rabbit':'deer'):'deer';
  Object.assign(s,{wt:0,an:{k:an,x:jnFx(s,1.05)+300,st:'graze',t:0,f:-1,ph:0,y:0,vy:0},lv:[],ff:[],dark});
  /* far: a ridge, then a row of hazy trees */
  s.ridge=jnLayer(s,'ridge',1100,200,()=>{const q=jnR(3);g.fillStyle=mix(c.mt[0],haze,.35);g.beginPath();g.moveTo(0,200);for(let x=0;x<=1100;x+=44)g.lineTo(x,90-Math.sin(x*.0057*TAU/6.2)*30-q()*16);g.lineTo(1100,200);g.closePath();g.fill();
   g.fillStyle=mix(c.mt[1],haze,.3);g.beginPath();g.moveTo(0,200);for(let x=0;x<=1100;x+=30)g.lineTo(x,130-Math.sin(x*.0114*TAU/12.5+2)*22-q()*10);g.lineTo(1100,200);g.closePath();g.fill()});
  const trees=(w,base,n,s0,s1,seed)=>{const q=jnR(seed),t0=th;th=c;try{for(let i=0;i<n;i++){const x=(i+.2+q()*.6)*w/n,sc=s0+q()*(s1-s0);for(const ox of [-w,0,w]){const X=x+ox;if(X<-90*sc||X>w+90*sc)continue;g.save();g.translate(0,base);const qq=jnR(seed*7+i);tree(X,sc,qq);g.restore()}}}finally{th=t0}};
  s.far=jnLayer(s,'far',1000,260,()=>{trees(1000,250,13,.75,1.05,5);g.globalCompositeOperation='source-atop';g.fillStyle=hexA(haze,.55);g.fillRect(0,0,1000,260)});
  s.mid=jnLayer(s,'mid',1300,350,()=>{trees(1300,330,7,1.35,1.75,8);
   g.fillStyle=mix(lf[0],'#000000',.15);for(let i=0;i<14;i++){const x=r()*1300;g.beginPath();el(x,330,26+r()*20,14+r()*6);el(x+20,326,18,12);g.fill()}
   g.globalCompositeOperation='source-atop';g.fillStyle=hexA(haze,.16);g.fillRect(0,0,1300,350)});
  /* the path: a grass bank behind, the trodden dirt, the grass in front with flowers, ferns, stones and mushrooms */
  s.path=jnLayer(s,'path',1200,110,()=>{const q=jnR(13),gr=c.gr,dk=c.dirt,y0=GY-40;
   g.fillStyle=gr[0];g.fillRect(0,0,1200,110);g.fillStyle=gr[1];for(let x=0;x<1200;x+=4){const h=4+q()*9;g.beginPath();g.moveTo(x,6);g.lineTo(x+2,6-h);g.lineTo(x+4,6);g.fill()}
   g.fillStyle=lg(0,6,0,30,gr[1],gr[0]);g.fillRect(0,6,1200,24);
   g.fillStyle=lg(0,30,0,58,mix(dk[0],'#ffffff',.12),dk[0],mix(dk[0],dk[1],.4));g.beginPath();g.moveTo(0,32);for(let x=0;x<=1200;x+=60)g.lineTo(x,31+Math.sin(x*.0105)*2.5);g.lineTo(1200,58);for(let x=1200;x>=0;x-=60)g.lineTo(x,57+Math.sin(x*.0157)*2.5);g.closePath();g.fill();
   g.fillStyle=hexA(mix(dk[0],'#ffffff',.3),.35);g.fillRect(0,40,1200,5);
   for(let i=0;i<70;i++){const x=q()*1200,y=34+q()*22;g.fillStyle=q()<.5?mix(dk[1],dk[0],.5):mix(dk[0],'#ffffff',.25);g.beginPath();el(x,y,1.5+q()*2.5,1+q()*1.4);g.fill()}
   g.fillStyle=lg(0,56,0,110,gr[1],mix(gr[0],'#000000',.25));g.beginPath();g.moveTo(0,110);g.lineTo(0,58);for(let x=0;x<=1200;x+=6)g.lineTo(x,58-(x%12?5+q()*5:0));g.lineTo(1200,110);g.closePath();g.fill();
   g.fillStyle=gr[2];for(let x=0;x<1200;x+=9){const h=5+q()*10;g.beginPath();g.moveTo(x,64);g.lineTo(x+2,64-h);g.lineTo(x+4.5,64);g.fill()}
   for(let i=0;i<18;i++){const x=q()*1200,y=78+q()*24;g.strokeStyle=mix(lf[0],'#000000',.1);g.lineWidth=2;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+k*7,y-14,x+k*12,y-10+Math.abs(k)*3);g.stroke()}}
   for(let i=0;i<10;i++){const x=q()*1200,y=70+q()*10;g.fillStyle='#efe6d8';g.fillRect(x-1,y-6,2.4,7);g.fillStyle=q()<.5?'#d0402a':'#c8925a';g.beginPath();g.ellipse(x+.2,y-6,5,3.4,0,PI,TAU);g.fill();g.fillStyle='#ffffff';g.fillRect(x-2,y-8,1.4,1.4)}
   for(let i=0;i<12;i++){const x=q()*1200;g.fillStyle=mix('#8a8a90',dk[0],.4);g.beginPath();el(x,62+q()*30,4+q()*5,3+q()*2);g.fill()}
   if(c.fl||s.to.th==='meadow'){const fc=['#ffffff','#ffe14a','#ff8ab0','#b08aff'];for(let i=0;i<40;i++){const x=q()*1200,y=62+q()*40;g.strokeStyle=gr[0];g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+6);g.stroke();g.fillStyle=fc[i%4];circ(x,y,2);g.fill()}}});
  /* hanging leaves along the top, and dark trunks and bushes that pass close in front */
  s.can=jnLayer(s,'can',1200,120,()=>{const q=jnR(17),cc=mix(lf[0],'#000000',.35);g.fillStyle=cc;g.beginPath();for(let x=0;x<1200;x+=22){el(x,0,26+q()*10,18+q()*26)}g.fill();
   g.fillStyle=mix(lf[0],'#000000',.15);g.beginPath();for(let x=8;x<1200;x+=34)el(x,6,14+q()*8,10+q()*14);g.fill();
   g.strokeStyle=mix(lf[0],'#000000',.3);g.lineWidth=1.4;for(let i=0;i<9;i++){const x=q()*1200,l=40+q()*60;g.beginPath();g.moveTo(x,10);g.quadraticCurveTo(x+6,l*.5,x+2,l);g.stroke();g.fillStyle=lf[1];for(let k=14;k<l;k+=10){g.beginPath();el(x+3+Math.sin(k)*3,k,3.2,1.8);g.fill()}}});
  s.fg=jnLayer(s,'fg',1700,H,()=>{const q=jnR(23),dk=mix(c.trunk,'#000000',.55),bl=mix(lf[0],'#000000',.6);
   for(const x of [380,1260]){g.fillStyle=lg(x-30,0,x+30,0,dk,mix(c.trunk,'#000000',.35),dk);g.beginPath();g.moveTo(x-26,H);g.quadraticCurveTo(x-18,H*.5,x-22,-10);g.lineTo(x+22,-10);g.quadraticCurveTo(x+16,H*.5,x+30,H);g.closePath();g.fill();
    g.strokeStyle=hexA(mix(c.trunk,'#000000',.7),.7);g.lineWidth=2;for(let k=0;k<6;k++){g.beginPath();g.moveTo(x-12+k*5,40+k*50);g.lineTo(x-10+k*5,90+k*50);g.stroke()}}
   g.fillStyle=bl;for(let i=0;i<9;i++){const x=q()*1700;g.beginPath();el(x,H+6,50+q()*40,26+q()*20);el(x+40,H+10,40,22);g.fill()}});
  s.sign=jnLayer(s,'sign',190,110,()=>{
   g.font='700 11px '+FD;const n1=s.to.name,n2=s.from.name||'',w1=Math.min(150,g.measureText(n1).width+22),w2=Math.min(130,g.measureText(n2).width+18);
   g.fillStyle='#4a2c16';g.fillRect(91,14,8,96);g.fillStyle='#7a4e2a';g.fillRect(92,14,5,96);
   const board=(x,y,w,d,txt,f)=>{g.fillStyle='#3a2210';g.beginPath();g.moveTo(x,y-1);g.lineTo(x+d*w,y-1);g.lineTo(x+d*(w+10),y+9);g.lineTo(x+d*w,y+19);g.lineTo(x,y+19);g.closePath();g.fill();
    g.fillStyle=lg(0,y,0,y+18,'#c89a62','#9a6a3a');g.beginPath();g.moveTo(x,y+1);g.lineTo(x+d*(w-1),y+1);g.lineTo(x+d*(w+7),y+9);g.lineTo(x+d*(w-1),y+17);g.lineTo(x,y+17);g.closePath();g.fill();
    g.fillStyle='#3a2210';g.font=f;g.textAlign='center';g.fillText(txt,x+d*w/2,y+13,w-8)};
   board(95,18,w1,1,n1,'700 11px '+FD);if(n2)board(95,42,w2,-1,n2,'700 9px '+FD)});
  if(lf)for(let i=0;i<16;i++)s.lv.push({x:rnd()*W,y:rnd()*H,vy:28+rnd()*22,p:rnd()*6,sz:3+rnd()*2.5,c:lf[i%3]});
  if(s.dark)for(let i=0;i<20;i++)s.ff.push({x:rnd()*W,y:170+rnd()*200,p:rnd()*6,q:rnd()*6})},
 step(s,dt){
  const a=s.an,hx=jnFx(s,s.t);s.wt+=11*dt;jnStepSfx(s,s.wt,'jn_step_grass');a.t+=dt;a.ph+=dt;
  if(a.st==='graze'&&a.x-hx<250){a.st='alert';a.t=0}
  else if(a.st==='alert'&&a.t>.6){a.st='bolt';a.t=0;a.f=1;a.vy=a.k==='owl'?-60:0;sfx('jn_animal')}
  else if(a.st==='bolt'){a.x+=(a.k==='owl'?190:a.k==='rabbit'?300:340)*dt;if(a.k==='owl'){a.vy-=40*dt;a.y+=a.vy*dt}}
  for(const l of s.lv){l.y+=l.vy*dt;l.x+=(Math.sin(s.t*1.8+l.p)*30-38)*dt;if(l.y>H+10){l.y=-10;l.x=rnd()*W*1.2}if(l.x<-10)l.x+=W+20}},
 draw(s){
  const c=s.th,GY=JNF.GY,cx=jnFc(s.t),hx=jnFx(s,s.t),a=s.an,lf=c.leaf;s.dx=cx-(s.pcx===undefined?cx:s.pcx);s.pcx=cx;
  jnSky(s);jnTile(s.ridge,-cx*.08,150);jnTile(s.far,-cx*.22,112);
  /* shafts of light through the trees: warm by day, pale moonbeams at night */
  const lc=s.dark?'#cfe0ff':(c.orb||'#fff6b0');
  for(let i=0;i<4;i++){let x=((180+i*330-cx*.6)%1320+1320)%1320-160;g.save();g.translate(x,-20);g.rotate(PI+.36);pillar(0,0,60+i%2*30,520,lc,(s.dark?.08:.14)+.05*Math.sin(s.t*.9+i*1.7));g.restore()}
  jnTile(s.mid,-cx*.55,32);
  jnTile(s.path,-cx,GY-46);
  blit(s.sign,820-cx-95,GY-112);
  jnAnimal(s,a.x-cx,GY-6+a.y,a);
  jnHero(hx-cx,GY,{f:1,mv:true,wt:s.wt,sc:1.25});
  /* leaves tumbling down, fireflies blinking */
  if(s.lv.length){for(const l of s.lv){const k=Math.cos(s.t*3+l.p);g.fillStyle=l.c;g.beginPath();g.ellipse(l.x,l.y,l.sz*Math.max(.2,Math.abs(k)),l.sz*.55,s.t*1.5+l.p,0,TAU);g.fill()}}
  for(const f of s.ff){const x=f.x+Math.sin(s.t*.9+f.p)*24-s.dx,y=f.y+Math.sin(s.t*1.3+f.q)*14,b=.5+.5*Math.sin(s.t*3.4+f.p*3);f.x=((f.x-s.dx)%W+W)%W;halo(x,y,10,'#d8ff7a',b*.9);g.fillStyle='#f4ffc0';g.globalAlpha=b;g.fillRect(x-1,y-1,2,2);g.globalAlpha=1}
  jnTile(s.can,-cx*.8,0);
  jnTile(s.fg,-cx*1.5,0);
  jnAmb(s.dx*.7)}});
/* the forest animal: a deer, a rabbit or an owl. It grazes (or dozes), looks up at the hero, then bolts away */
function jnAnimal(s,x,y,a){
 g.save();g.translate(x,y);const up=a.st==='graze'?0:1,b=a.st==='bolt';
 if(a.k==='owl'){
  g.fillStyle='#4a2c16';g.fillRect(-14-(a.y?0:0),-2,28,10);g.fillStyle='#6b4428';rr(-12,-34,24,34,3);g.fill();g.fillStyle='#a87a4a';g.beginPath();el(0,-34,12,4);g.fill();   /* the stump */
  g.translate(0,-38+a.y);const fl=b?Math.sin(a.ph*16):0;
  if(b){g.fillStyle='#5a4030';for(const d of [-1,1]){g.beginPath();g.moveTo(d*4,-10);g.quadraticCurveTo(d*20,-26-fl*12,d*30,-8-fl*14);g.quadraticCurveTo(d*16,-2,d*4,-2);g.fill()}}
  g.fillStyle='#7a5a3a';g.beginPath();el(0,-11,9,12);g.fill();g.fillStyle='#c8a878';g.beginPath();el(0,-8,5.5,7.5);g.fill();
  const tn=a.st==='alert'?Math.sin(clamp(a.t/.3,0,1)*PI*.5)*3:0;
  g.fillStyle='#7a5a3a';g.beginPath();el(tn,-24,8.5,7.5);g.moveTo(tn-8,-28);g.lineTo(tn-6,-34);g.lineTo(tn-3,-29);g.moveTo(tn+8,-28);g.lineTo(tn+6,-34);g.lineTo(tn+3,-29);g.fill();
  const op=up?3:.8;g.fillStyle='#ffe14a';g.beginPath();el(tn-3.4,-24,2.8,op);el(tn+3.4,-24,2.8,op);g.fill();g.fillStyle='#1a1008';g.fillRect(tn-4,-25,1.6,1.6);g.fillRect(tn+2.8,-25,1.6,1.6);
  g.fillStyle='#e0a030';g.beginPath();g.moveTo(tn-1.2,-21.5);g.lineTo(tn+1.2,-21.5);g.lineTo(tn,-19);g.fill()}
 else if(a.k==='rabbit'){
  const hop=b?Math.abs(Math.sin(a.t*11))*16:0;g.translate(0,-hop);g.scale(a.f,1);
  g.fillStyle='rgba(0,0,0,.2)';g.beginPath();el(0,hop+1,12,3);g.fill();
  g.fillStyle='#b8a090';g.beginPath();el(0,-8,11,8);g.fill();g.fillStyle='#ffffff';circ(-10,-9,3.5);g.fill();
  const hy=up?-20:-12,hx=up?7:9;g.fillStyle='#b8a090';g.beginPath();el(hx,hy,6,5.4);g.fill();
  g.beginPath();g.ellipse(hx-2,hy-9,2.2,7,-.2-(b?.5:0),0,TAU);g.ellipse(hx+1.5,hy-9,2.2,7,.15-(b?.5:0),0,TAU);g.fill();g.fillStyle='#e8b0b0';g.beginPath();g.ellipse(hx+1.5,hy-9,1,5,.15-(b?.5:0),0,TAU);g.fill();
  g.fillStyle='#1a1008';g.fillRect(hx+2,hy-1.5,1.8,1.8)}
 else{
  const ph=b?a.t*12:0,leap=b?Math.abs(Math.sin(a.t*6))*24:0;g.translate(0,-leap);g.scale(a.f,1);const k=b?Math.sin(ph):0;
  g.fillStyle='rgba(0,0,0,.2)';g.beginPath();el(0,leap+1,20,3.5);g.fill();
  g.strokeStyle='#6a3e1e';g.lineWidth=3;g.lineCap='round';
  for(const [lx,o] of [[-12,0],[-9,1.6],[10,.8],[13,2.4]]){const sw=b?Math.sin(ph+o)*9:0;g.beginPath();g.moveTo(lx,-16);g.lineTo(lx+sw*.6,-8);g.lineTo(lx+sw,0);g.stroke()}
  g.fillStyle='#9a6038';g.beginPath();el(0,-20,18,8.5);g.fill();g.fillStyle='#d8b088';g.beginPath();el(1,-15,12,3.5);g.fill();
  g.fillStyle='#ffffff';g.beginPath();el(-18,-22,3,4);g.fill();
  const nx=13,ny=-24,hx2=up?nx+9:nx+12,hy2=up?ny-20:ny+8;g.strokeStyle='#9a6038';g.lineWidth=7;g.beginPath();g.moveTo(nx,ny);g.lineTo(hx2-2,hy2+3);g.stroke();
  g.fillStyle='#9a6038';g.beginPath();g.ellipse(hx2+2,hy2,7,4.4,up?.25:.9,0,TAU);g.fill();g.fillStyle='#2a1808';circ(hx2+(up?8:5),hy2+(up?2:5),1.6);g.fill();
  g.fillStyle='#7a4a28';g.beginPath();g.ellipse(hx2-3,hy2-5,2.2,4.5,-.7+(a.st==='alert'?Math.sin(a.t*20)*.3:0),0,TAU);g.fill();
  g.strokeStyle='#e8d8b8';g.lineWidth=1.6;g.beginPath();g.moveTo(hx2-1,hy2-4);g.lineTo(hx2-5,hy2-14);g.lineTo(hx2-10,hy2-17);g.moveTo(hx2-4,hy2-11);g.lineTo(hx2,hy2-16);g.stroke()}
 g.restore()}
/* ---- the castle road: only on the way to Count Carmine. A causeway and a long stair up to his castle under the blood moon; torches
   flare as the hero passes, bats burst from the towers, the great doors swing open and the hero walks into the light of the hall ----
   world units: the causeway at y=0 up to x=520, the stair up to (880,-180), the landing and the doors (centre DX) at y=-180 */
const JNC={S0:520,S1:880,SY:-180,DX:1040,DW:92,DH:136,TOR:[30,150,270,390,500,610,700,790,975,1105]};
const jnCy=x=>x<=JNC.S0?0:x>=JNC.S1?JNC.SY:JNC.SY*(x-JNC.S0)/(JNC.S1-JNC.S0);   /* the height of the road at x */
jnDef('castle',{castle:1,pick:()=>1,dur:8.3,out:'255,240,214',
 start(s){
  Object.assign(s,{hx:20,mode:'walk',mt:0,wt:0,tl:JNC.TOR.map(()=>-1),bats:[],door:-1});
  const ST='#4a4258',SD='#2a2436',SL='#6a6080';
  /* stone blocks: courses every 14, joints staggered */
  const blocks=(x0,y0,x1,y1,a)=>{g.strokeStyle='rgba(10,6,16,'+a+')';g.lineWidth=1;g.beginPath();for(let y=y0;y<y1;y+=14){g.moveTo(x0,y);g.lineTo(x1,y);for(let x=x0+((y-y0)/14%2?14:0);x<x1;x+=28){g.moveTo(x,y);g.lineTo(x,Math.min(y1,y+14))}}g.stroke()};
  const merl=(x0,x1,y,h,w)=>{for(let x=x0;x<x1-4;x+=w*2)g.fillRect(x,y-h,w,h+1)};
  /* the castle on its crag: world x 840..1420, y -740..330 */
  s.cas=jnLayer(s,'cas',580,1070,()=>{g.translate(-840,740);
   g.fillStyle=lg(0,-180,0,330,'#2a2034','#120c18');g.beginPath();g.moveTo(862,-180);g.lineTo(1400,-180);g.lineTo(1380,0);g.lineTo(1330,150);g.lineTo(1250,330);g.lineTo(900,330);g.lineTo(880,120);g.lineTo(860,-60);g.closePath();g.fill();
   g.strokeStyle='rgba(120,90,140,.25)';g.lineWidth=2;g.beginPath();g.moveTo(870,-150);g.lineTo(900,40);g.lineTo(930,300);g.moveTo(1380,-120);g.lineTo(1340,120);g.stroke();
   /* the keep behind, darker, with a spire */
   g.fillStyle='#211a2c';g.fillRect(990,-610,210,440);g.fillStyle='#2a2238';merl(990,1200,-610,12,14);
   g.fillStyle='#3a1020';g.beginPath();g.moveTo(1060,-610);g.lineTo(1095,-735);g.lineTo(1130,-610);g.closePath();g.fill();
   for(const [x,y] of [[1015,-560],[1170,-560],[1015,-500],[1170,-480]]){g.fillStyle='#ffb84a';rr(x-4,y-9,8,14,4);g.fill();halo(x,y-2,16,'#ff9a3c',.5)}
   /* the front wall */
   g.fillStyle=lg(0,-430,0,-180,ST,SD);g.fillRect(900,-430,400,252);g.fillStyle=ST;merl(900,1300,-430,14,16);blocks(900,-430,1300,-180,.28);
   /* towers: shaded like round stone, conical roofs */
   for(const [x,w,top,rt] of [[915,74,-560,-650],[1290,84,-600,-700]]){
    g.fillStyle=lg(x-w/2,0,x+w/2,0,SD,SL,ST,SD);g.fillRect(x-w/2,top,w,-180-top);blocks(x-w/2,top,x+w/2,-180,.22);
    g.fillStyle=SL;g.fillRect(x-w/2-6,top-6,w+12,12);g.fillStyle=lg(x-w/2,0,x+w/2,0,'#3a0c18','#7a1a2e','#2a0810');g.beginPath();g.moveTo(x-w/2-10,top-6);g.lineTo(x,rt);g.lineTo(x+w/2+10,top-6);g.closePath();g.fill();
    g.strokeStyle='#c99a3a';g.lineWidth=1.5;g.beginPath();g.moveTo(x,rt);g.lineTo(x,rt-16);g.stroke();
    for(const yy of [top+50,top+130,top+220]){g.fillStyle='#120c18';rr(x-5,yy-12,10,22,5);g.fill();g.fillStyle='#ff9a3c';rr(x-3,yy-9,6,16,3);g.fill();halo(x,yy,18,'#ff9a3c',.45)}}
   /* the gatehouse round the door, with a rose window */
   g.fillStyle=lg(0,-480,0,-180,SL,ST);g.fillRect(975,-480,130,300);g.fillStyle=SL;merl(975,1105,-480,12,13);blocks(975,-480,1105,-180,.25);
   halo(JNC.DX,-400,46,'#ff2d55',.55);g.fillStyle='#1a0a12';circ(JNC.DX,-400,21);g.fill();g.fillStyle='#b01830';circ(JNC.DX,-400,17);g.fill();
   g.strokeStyle='#1a0a12';g.lineWidth=2;g.beginPath();for(let i=0;i<8;i++){const a=i*PI/4;g.moveTo(JNC.DX,-400);g.lineTo(JNC.DX+Math.cos(a)*17,-400+Math.sin(a)*17)}g.stroke();g.fillStyle='#ffcf6a';circ(JNC.DX,-400,4);g.fill();
   /* the arch of the doorway */
   g.fillStyle=SD;archPath(JNC.DX,-180-JNC.DH-12,JNC.DW+24,JNC.DH+12);g.fill();g.strokeStyle=SL;g.lineWidth=3;archPath(JNC.DX,-180-JNC.DH-10,JNC.DW+20,JNC.DH+10);g.stroke();
   g.fillStyle='#0c0610';archPath(JNC.DX,-180-JNC.DH,JNC.DW,JNC.DH);g.fill();
   /* the landing's front edge */
   g.fillStyle=SL;g.fillRect(862,-182,540,5);g.fillStyle=ST;g.fillRect(862,-177,540,12);blocks(862,-177,1400,-165,.3)});
  /* the causeway on its arches and the stair: world x -340..900, y -240..330 */
  s.road=jnLayer(s,'road',1240,570,()=>{g.translate(340,240);
   g.fillStyle=lg(0,0,0,330,ST,'#1a1424');g.beginPath();g.moveTo(-340,0);g.lineTo(JNC.S0,0);for(let i=0;i<20;i++){const x=JNC.S0+i*18,y=-i*9;g.lineTo(x,y-9);g.lineTo(x+18,y-9)}g.lineTo(JNC.S1+4,JNC.SY);g.lineTo(JNC.S1+4,330);g.lineTo(-340,330);g.closePath();g.fill();
   blocks(-340,16,JNC.S1,330,.22);
   g.globalCompositeOperation='destination-out';for(let x=-300;x<JNC.S0-60;x+=140)archPath(x+70,42,96,300),g.fill();archPath(640,40,70,300);g.fill();archPath(770,-10,60,350);g.fill();g.globalCompositeOperation='source-over';
   g.strokeStyle=SL;g.lineWidth=3;for(let x=-300;x<JNC.S0-60;x+=140){g.beginPath();g.arc(x+70,90,48,PI,0);g.stroke()}
   /* step noses and the deck edge */
   g.fillStyle=SL;g.fillRect(-340,-2,JNC.S0+340,4);for(let i=0;i<20;i++){g.fillRect(JNC.S0+i*18,-i*9-11,18,3)}
   g.fillStyle=SD;g.fillRect(-340,2,JNC.S0+340,14)});
  /* the parapet behind the road: merlons along the causeway, a sloped wall up the stair */
  s.par=jnLayer(s,'par',1240,120,()=>{g.translate(340,100);g.fillStyle='#3a3448';g.fillRect(-340,-20,JNC.S0+340,20);merl(-340,JNC.S0,-20,12,14);
   g.beginPath();g.moveTo(JNC.S0,0);g.lineTo(JNC.S0,-20);g.lineTo(JNC.S1,JNC.SY-20);g.lineTo(JNC.S1,JNC.SY);g.closePath();g.fill()});
  const mt='#1c0a16';
  s.mt=jnLayer(s,'mt',1100,220,()=>{const q=jnR(4);g.fillStyle='#2a0e1c';g.beginPath();g.moveTo(0,220);for(let x=0;x<=1100;x+=40)g.lineTo(x,120-Math.abs(Math.sin(x*.0114+.5))*80-q()*20);g.lineTo(1100,220);g.closePath();g.fill();
   g.fillStyle=mt;g.beginPath();g.moveTo(0,220);for(let x=0;x<=1100;x+=30)g.lineTo(x,170-Math.abs(Math.sin(x*.0171+2))*50-q()*12);g.lineTo(1100,220);g.closePath();g.fill()});
  s.rc=jnLayer(s,'rc',1000,140,()=>jnClouds(1000,140,52,'rgba(120,30,50,.55)','rgba(60,10,30,.5)',8,1.3));
  s.mist=jnLayer(s,'mist',1100,150,()=>jnClouds(1100,150,61,'#3a1a34','#24101e',12,1.7));
  s.sky=jnLayer(s,'csky',W,H,()=>{g.fillStyle=lg(0,0,0,H,'#0a0410','#2a0a1e','#5a1426');g.fillRect(0,0,W,H);const q=jnR(9);
   for(let i=0;i<70;i++){g.globalAlpha=.2+q()*.6;g.fillStyle='#ffe8f0';g.fillRect(q()*W,q()*H*.55,1.2,1.2)}g.globalAlpha=1;
   const x=250,y=104;halo(x,y,190,'#ff2d40',.5);halo(x,y,90,'#ff5a50',.6);g.fillStyle=radg(x-14,y-14,4,64,'#ff8a70','#d8343a','#8a1020');circ(x,y,58);g.fill();
   g.fillStyle='rgba(90,10,20,.35)';for(const [a,b,r] of [[-18,-10,12],[14,8,16],[-6,22,9],[22,-20,7]]){circ(x+a,y+b,r);g.fill()}})},
 step(s,dt){
  const C=JNC;s.mt+=dt;
  if(s.mode==='walk'||s.mode==='stairs'||s.mode==='land'){const v=s.mode==='walk'?175:s.mode==='stairs'?135:150;s.hx+=v*dt;s.wt+=(s.mode==='stairs'?11:12)*dt;jnStepSfx(s,s.wt,'jn_step_stone');
   if(s.hx>=C.S1)s.mode='land';else if(s.hx>=C.S0)s.mode='stairs';
   if(s.hx>=985){s.hx=985;s.mode='wait';s.mt=0;s.door=s.t;sfx('jn_doors')}}
  else if(s.mode==='wait'){if(s.mt>.95){s.mode='enter';s.mt=0}}
  else if(s.mode==='enter'){s.hx=Math.min(1062,s.hx+95*dt);s.wt+=10*dt}
  C.TOR.forEach((x,i)=>{if(s.tl[i]<0&&s.hx>=x-(i>=8?95:40)){s.tl[i]=s.t;sfx('jn_torch',{v:.5})}});
  /* bats burst from the towers twice */
  if(jnAt(s,'bats',2.9,'jn_bats'))for(let i=0;i<16;i++)s.bats.push({x:915+(rnd()-.5)*30,y:-640+rnd()*30,vx:-90-rnd()*200,vy:-30-rnd()*150,a:rnd()*6,sc:.45+rnd()*.35,p:rnd()*6});
  if(jnAt(s,'bats2',4.7,'jn_bats',{v:.6}))for(let i=0;i<9;i++)s.bats.push({x:1095+(rnd()-.5)*30,y:-720+rnd()*30,vx:-60-rnd()*180,vy:-60-rnd()*120,a:rnd()*6,sc:.4+rnd()*.3,p:rnd()*6});
  for(let i=s.bats.length-1;i>=0;i--){const b=s.bats[i];b.a+=dt*22;b.x+=b.vx*dt;b.y+=(b.vy+Math.sin(s.t*5+b.p)*50)*dt;b.vy*=Math.pow(.6,dt);if(b.y<-1300||b.x<-900)s.bats.splice(i,1)}
  if(s.t<.1)jnAt(s,'w',0,'jn_wind',{v:.4})},
 draw(s){
  const C=JNC,hy=jnCy(s.hx),e=jnE((s.t-.4)/6),z=lerp(.5,1.02,e),cx=lerp(640,s.hx+110,e),cy=lerp(-300,hy-95,e),pc=cx*z,da=s.door<0?0:jnE((s.t-s.door-.12)/.9);
  blit(s.sky,0,0);
  jnTile(s.rc,-pc*.05-s.t*14,40);
  jnTile(s.mt,-pc*.1,250);
  g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);
  g.drawImage(s.cas,840,-740,s.cas.lw,s.cas.lh);
  /* the hall behind the doors: warm light, a red carpet, columns, a chandelier */
  if(da>0){g.save();archPath(C.DX,-180-C.DH,C.DW,C.DH);g.clip();
   g.fillStyle=radg(C.DX,-205,6,120,'#fff4d0','#ffc060','#a0401a');g.fillRect(C.DX-C.DW/2,-180-C.DH,C.DW,C.DH);
   g.fillStyle='rgba(110,40,20,.45)';for(const d of [-1,1]){g.fillRect(C.DX+d*30-5,-300,10,120)}
   g.fillStyle='#a01830';g.beginPath();g.moveTo(C.DX-26,-180);g.lineTo(C.DX+26,-180);g.lineTo(C.DX+6,-222);g.lineTo(C.DX-6,-222);g.closePath();g.fill();
   halo(C.DX,-290,26,'#ffe08a',.8);g.restore()}
  /* the two great doors, swinging inwards */
  {const hw=C.DW/2,k=Math.cos(da*1.35);g.save();archPath(C.DX,-180-C.DH,C.DW,C.DH);g.clip();
   for(const d of [-1,1]){const x0=C.DX+d*hw,w=hw*k;if(w<1)continue;const xa=Math.min(x0,x0-d*w);
    g.fillStyle=lg(xa,0,xa+w,0,'#2a140c','#5a2e18','#3a1c10');g.fillRect(xa,-180-C.DH,w,C.DH);
    g.strokeStyle='rgba(15,6,4,.6)';g.lineWidth=1;g.beginPath();for(let j=1;j<4;j++){const xx=x0-d*w*j/4;g.moveTo(xx,-180-C.DH);g.lineTo(xx,-180)}g.stroke();
    g.fillStyle='#1a1214';for(const yy of [-208,-280])g.fillRect(xa,yy,w,6);g.fillStyle='#8a7a6a';for(const yy of [-205,-277])for(let j=1;j<4;j++)g.fillRect(x0-d*w*j/4-1,yy-1,2,2);
    if(k>.6){g.strokeStyle='#c99a3a';g.lineWidth=1.6;circ(x0-d*w*.82,-240,4.5*k);g.stroke()}}
   g.restore()}
  /* light spilling out over the landing and down the stair */
  if(da>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=da;halo(C.DX,-230,150,'#ff9a3c',.7);halo(C.DX,-190,90,'#ffd27a',.6);
   g.translate(C.DX,-250);for(let i=0;i<5;i++){g.save();g.rotate(PI*.5+.25+i*.16+Math.sin(s.t*1.5+i)*.02);pillar(0,0,26+i*6,-420,'#ffb860',.22);g.restore()}g.restore()}
  g.drawImage(s.par,-340,-100,s.par.lw,s.par.lh);
  g.drawImage(s.road,-340,-240,s.road.lw,s.road.lh);
  /* banners on the castle wall, rippling in the wind */
  for(const [x,y,w,l,p] of [[945,-420,24,118,0],[1135,-420,24,118,1.3],[915,-548,18,80,2.1],[1290,-588,20,86,.7]])jnBanner(s,x,y,w,l,p);
  /* torches: an ember until the hero comes near, then a flare that settles to a steady flame */
  C.TOR.forEach((x,i)=>{const br=i>=8,y=br?C.SY:jnCy(x),fy=y-(br?44:52);
   if(br){g.fillStyle='#1c1622';g.fillRect(x-3,y-34,6,34);g.beginPath();g.moveTo(x-13,y-44);g.lineTo(x+13,y-44);g.lineTo(x+7,y-32);g.lineTo(x-7,y-32);g.closePath();g.fill()}
   else{g.fillStyle='#2a2232';g.fillRect(x-2.5,y-46,5,30);g.fillStyle='#4a3a2a';g.fillRect(x-5,fy+4,10,4)}
   jnFlame(s,x,fy,br?1.3:1,s.tl[i])});
  const ph=s.mode==='wait'?0:s.wt,mv=s.mode!=='wait';
  jnHero(s.hx,hy,{f:1,mv,wt:ph,sc:1.05});
  /* the hero walks into the light */
  if(s.mode==='enter'){g.save();g.globalCompositeOperation='lighter';halo(s.hx,hy-26,60,'#ffd27a',clamp(s.mt*1.4,0,1));g.restore()}
  for(const b of s.bats){g.save();g.translate(b.x,b.y);g.scale(-b.sc,b.sc);dBat({a:b.a,hf:0});g.restore()}
  g.restore();
  jnTile(s.mist,-pc*.4-s.t*12,346);
  if(s.t>s.dur-1.3){g.fillStyle='rgba(255,240,214,'+(clamp((s.t-(s.dur-1.3))/.85,0,1)*.85).toFixed(2)+')';g.fillRect(0,0,W,H)}
  s.dx=pc-(s.pc===undefined?pc:s.pc);s.pc=pc;jnAmb(s.dx*.5)}});
function jnFlame(s,x,y,k,tl){
 if(tl<0){halo(x,y+2,12*k,'#ff5a1a',.35);g.fillStyle='#8a2a10';circ(x,y+3,2*k);g.fill();return}
 const a=s.t-tl,fl=Math.max(0,1-a/.6),f=Math.sin(T*13+x)*2.2,h=(15+fl*16)*k;
 halo(x,y-6,(46+fl*80)*k,'#ff9a3c',.5+.35*fl);
 g.fillStyle='#ff7a2a';g.beginPath();g.moveTo(x-7*k,y+3);g.quadraticCurveTo(x-8*k,y-h*.5,x+f,y-h);g.quadraticCurveTo(x+8*k,y-h*.5,x+7*k,y+3);g.closePath();g.fill();
 g.fillStyle='#ffe9a0';g.beginPath();g.moveTo(x-3*k,y+3);g.quadraticCurveTo(x-3*k,y-h*.3,x+f*.6,y-h*.6);g.quadraticCurveTo(x+3*k,y-h*.3,x+3*k,y+3);g.closePath();g.fill();
 if(fl>0){g.fillStyle='#ffd27a';for(let i=0;i<4;i++){const u=(a*3+i*.25)%1;g.globalAlpha=fl;g.fillRect(x+Math.sin(i*2.1+a*9)*8*k,y-h-u*30*k,2,2)}g.globalAlpha=1}}
function jnBanner(s,x,y,w,l,p){
 const n=6,pt=[];for(let i=0;i<=n;i++){const v=i/n;pt.push([Math.sin(s.t*2.4+p-v*3.4)*v*6,y+l*v])}
 g.fillStyle='#1a0a10';g.fillRect(x-w/2-4,y-3,w+8,4);
 g.fillStyle=lg(x-w/2,0,x+w/2,0,'#5a0814','#9a1428','#6a0a18');g.beginPath();g.moveTo(x-w/2,y);for(const q of pt)g.lineTo(x-w/2+q[0],q[1]);g.lineTo(x+pt[n][0],y+l-10);for(let i=n;i>=0;i--)g.lineTo(x+w/2+pt[i][0],pt[i][1]);g.closePath();g.fill();
 g.strokeStyle='#c99a3a';g.lineWidth=1.2;g.beginPath();for(const q of pt)g.lineTo(x-w/2+2+q[0],q[1]);g.stroke();g.beginPath();for(const q of pt)g.lineTo(x+w/2-2+q[0],q[1]);g.stroke();
 const m=pt[2],ex=x+m[0],ey=m[1]+4;g.fillStyle='#e8c27a';g.beginPath();g.moveTo(ex,ey-7);g.lineTo(ex+5,ey);g.lineTo(ex,ey+7);g.lineTo(ex-5,ey);g.closePath();g.fill();g.fillStyle='#7a0e1e';circ(ex,ey,1.8);g.fill()}

/* ---------- player ---------- */
function autoFace(){if(K.a||K.d)return;let b=null,bd=170;foes().forEach(o=>{const d=Math.abs(o.x-P.x);if(d<bd&&Math.abs(cy(o)-(P.y-26))<90){bd=d;b=o}});if(b&&(b.x-P.x)*P.f<0)P.f=b.x>P.x?1:-1}
/* the bow only locks on while you are in the air, or onto foes that stand below you; from the ground arrows fly straight */
function updLock(){
 const l=foes().filter(o=>!(o.d>0)&&!(o.t==='wraith'&&o.phz)&&!warded(o)&&Math.abs(o.x-P.x)<700&&(!P.on||P.y<fy(o)-30)).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x));
 if(tap('v')&&P.lock&&l.length>1)P.lock=l[(l.indexOf(P.lock)+1)%l.length];
 else if(!P.lock||!l.includes(P.lock))P.lock=l[0]||null}
function aimAng(){let b=null,bd=520;foes().forEach(o=>{const dx=(o.x-P.x)*P.f;if(dx>20&&dx<bd&&!(o.t==='wraith'&&o.phz)&&!warded(o)){bd=dx;b=o}});
 return b?clamp(Math.atan2(cy(b)-(P.y-30),Math.abs(b.x-P.x)),-.6,.6):0}
function dropDagger(x,y){drops.push({x:clamp(x,24,WW-24),y:Math.min(y,G-2),vy:-140,on:false})}
function breakPlat(p,t){if(p.dead)return;p.dead=t;p.warn=0;shake=Math.max(shake,8);debris(p.x+p.w/2,p.y+6,th.dirt[0],16);for(let i=0;i<8;i++)debris(p.x+rnd()*p.w,p.y,th.dirt[1],1)}
function pull(t){const n=t.stuck;t.stuck=0;t.bl=0;P.dg=Math.min(2,P.dg+n);spark(t.x,cy(t),'#c4142e',14);pops.push({x:P.x,y:P.y-66,t:'Dagger back',l:.8,c:'#c58bff'});hurtFoe(t,10*n,'X')}
/* Thief: a rogue whose hit lands on a hero holding both daggers takes one and runs, so you always keep one (never fists because of a thief).
   Any hit that lands on it knocks the dagger loose (hurtFoe); killing it drops it too; the homing sheath's recall takes it back */
function steal(o){if(o.loot||o.child||P.w!==4||P.dg<2)return;P.dg--;o.loot=1;o.s='idle';o.tm=.4;spark(P.x,P.y-36,'#c58bff',12);
 pops.push({x:P.x,y:P.y-66,t:'Dagger stolen!',l:1.1,c:'#ff8a8a'});hintOnce('thief','A rogue stole a dagger! Catch it and hit it to get it back')}
function recall(){allFoes().forEach(o=>{if(o.stuck>0){spark(o.x,cy(o),'#c58bff',8);o.stuck=0}if(o.loot>0){spark(o.x,cy(o),'#c58bff',8);o.loot=0}});drops.forEach(d=>spark(d.x,d.y-6,'#c58bff',6));drops=[];knives=knives.filter(k=>!k.dag);P.dg=2;P.dgt=0;spark(P.x,P.y-30,'#c58bff',12)}
function throwQ(){
 const an=aimAng();
 if(P.w===5&&P.vamp){/* blood orbs: they rise in a fan, then hunt the nearest foes */
  const fo=foes().filter(o=>!(o.t==='wraith'&&o.phz)&&!warded(o)&&Math.abs(o.x-P.x)<520).sort((p,q)=>Math.abs(p.x-P.x)-Math.abs(q.x-P.x)),n=3+splitN();
  for(let i=0;i<n;i++){const s=(P.f>0?-.9:PI+.9)+(i-(n-1)/2)*.42*P.f;knives.push({x:P.x+P.f*12,y:P.y-40,vx:Math.cos(s)*430,vy:Math.sin(s)*430,a:0,d:(7+P.sk.kni*2)*splitD(i,n),k:'K',hit:[],tr:0,orb:1,lk:fo.length?fo[i%fo.length]:null})}
  spark(P.x+P.f*12,P.y-40,'#ff3b5c',8);P.kt=P.ktM=P.kd+4;return}   /* blood orbs recharge as long as throwing knives (since 1.3.3) */
 if(P.w===4){
  if(P.dg<=0){pops.push({x:P.x,y:P.y-66,t:'No daggers left: press E by the foe',l:1.2,c:'#c58bff'});return}
  P.dg--;P.kt=P.ktM=.3;knives.push({x:P.x+P.f*16,y:P.y-30,vx:P.f*640*Math.cos(an),vy:640*Math.sin(an),a:0,d:16+P.sk.kni*2,k:'D',dag:1,hit:[],tr:0});return}
 const n=1+Math.ceil(P.sk.kni/2)+splitN();
 for(let i=0;i<n;i++){const s=an+(i-(n-1)/2)*.13;knives.push({x:P.x+P.f*16,y:P.y-30,vx:P.f*560*Math.cos(s),vy:560*Math.sin(s),a:0,d:(6+P.sk.kni*2)*splitD(i,n),k:'K',hit:[],tr:0})}
 P.ktk=P.ktkM=P.kd+4}   /* throwing knives recharge 4 s slower since 1.1.0, on their own timer so they never hold up a dagger throw or blood orbs */
/* the Throwing Shield (since 1.4.1): it can be thrown again SHCD s after a throw, so X cannot be mashed, and on its way back it hurts every foe it passes, once each, for SHRET of its hit */
const SHCD=3,SHRET=.6;
function throwShield(){
 if(P.shOut||P.shcd>0)return;
 if(shK()!=='thr'){pops.push({x:P.x,y:P.y-66,t:'Needs the Throwing Shield with sword, spear or bare fists',l:1.2,c:'#8fdcff'});return}
 const L=shL(),v=620*(P.sheath?1.3:1);P.shOut={x:P.x+P.f*18,y:P.y-28,vx:P.f*v,vy:0,sp:v,tr:0,rng:300+40*L,d:12+4*L,stun:L>=5,ret:0,hit:[],rh:[],a:0,b:shBounces(L),tg:null};P.shcd=SHCD}
/* the thrown shield no longer passes through foes: it bounces from one to the nearest other (more bounces at higher levels), then flies back */
const shBounces=L=>L>=5?4:L>=3?3:2;
/* light attacks chain through three moves if you keep attacking; heavy attacks alternate */
function swingStart(k){P.act=k;P.e=0;P.did=0;P.aid++;P.fst=fists();P.air=!P.on;const sh=!!shK(),n=k==='L'?(sh?4:3):(sh?3:2);
 if(k==='L'){P.cmb=P.lat<.55?(P.cmb+1)%n:0;P.sv=P.cmb}else{P.hv=(P.hv+1)%n;P.sv=P.hv}
 P.shc=sh;P.sb=sh&&P.sv===2;
 /* Velvet Waltz: a vampire with the rapier steps behind the nearest foe for the third thrust */
 if(k==='L'&&P.w===5&&P.vamp&&P.sv===2){const t=foes().filter(o=>(o.x-P.x)*P.f>-20&&Math.abs(o.x-P.x)<230&&Math.abs(cy(o)-(P.y-26))<60&&!(o.t==='wraith'&&o.phz)).sort((p,q)=>Math.abs(p.x-P.x)-Math.abs(q.x-P.x))[0];
  if(t){const sd=P.x<t.x?1:-1;spark(P.x,P.y-30,'#7a2a7a',10);streak(P.x,P.y-30,clamp(t.x+sd*52,30,WW-30),P.y-30,'#ff2d55',7,.24);P.x=clamp(t.x+sd*52,30,WW-30);P.f=-sd;P.hurt=Math.max(P.hurt,.15);spark(P.x,P.y-30,'#ff2d55',10)}}}
/* with Carmine's rapier a vampire's dash is his blink: you vanish and reappear further on, cutting whatever stood between */
function blink(){
 const x0=P.x,x1=clamp(P.x+P.dd*(190+12*P.sk.swi),30,WW-30);P.dash=0;P.hurt=Math.max(P.hurt,.3);P.tgh=.5;
 for(let i=0;i<6;i++)spark(lerp(x0,x1,i/5),P.y-30,'#7a2a7a',3);
 foes().forEach(o=>{if((o.x-x0)*(o.x-x1)<=0&&Math.abs(cy(o)-(P.y-26))<60)hurtFoe(o,10+2*P.sk.swi,'L')});
 P.x=x1;ring(x1,P.y-30,44,'#ff2d55');streak(x0,P.y-30,x1,P.y-30,'#ff2d55',9,.28)}
/* Crimson Crescents: two blades of blood that fly out, turn and come back */
function crescents(){const d=P.f;for(const dy of [-38,-18])knives.push({x:P.x+d*20,y:P.y+dy,vx:d*520,vy:0,a:0,d:10,k:'A',pierce:1,hit:[],tr:0,cres:1,boom:.5});spark(P.x+d*24,P.y-28,'#ff5d7a',10);shake=Math.max(shake,5)}
/* the end of the Bat Swarm: everything near is dragged in and burst */
function vortexBurst(){
 const x=P.x;foes().forEach(o=>{const d=o.x-x;if(Math.abs(d)<230&&Math.abs(cy(o)-(P.y-26))<120){if(o!==B&&!o.mini&&o.t!=='totem'&&!FLY[o.t])o.x=clamp(x+sgn(d)*Math.min(Math.abs(d),46),20,WW-20);hurtFoe(o,24,'Q')}});
 blast(x,150,'#c58bff',P.y);shake=Math.max(shake,16);hst=Math.max(hst,.06);flash=Math.max(flash,.15)}
/* the landing of the jump smash: a shockwave around you and two waves along the ground */
function smashLand(){
 const x=P.x;shake=Math.max(shake,18);hst=Math.max(hst,.08);flash=Math.max(flash,.18);blast(x,135,'#ff2d55',P.y);
 foes().forEach(o=>{if(Math.abs(o.x-x)<135+((o.sc||1)>1?14:0)&&Math.abs(fy(o)-P.y)<70&&hurtFoe(o,26,'Q'))stun(o,.7)});
 if(P.y>G-130)pw.push({x,vx:430,d:12,l:.7,hit:[]},{x,vx:-430,d:12,l:.7,hit:[]})}
/* heavy in the air (R), every ACD seconds. Melee weapons: Air Smash, a dive that bursts the ground where you land, wider and harder with the axe,
   smallest with daggers and bare fists. The bow: Sky Shot, a heavy arrow down at the ground ahead that bursts where it lands.
   A vampire holding Carmine's rapier keeps the Count's own jump smash instead, with the same recharge (since 1.3.3; it had none before) */
const ACD=4,PLG=[{r:95,m:1.3},{r:80,m:1.4},{r:115,m:1.2},null,{r:75,m:1.5},{r:90,m:1.3}];
const plungeHit=()=>{const g0=PLG[P.w]||PLG[0],fst=P.w===4&&(P.fst||P.dg<=0);return{r:fst?60:g0.r,d:(fst?5:WP[P.w].H.d)*g0.m*(P.w===4&&!fst&&P.dg===1?.6:1),col:fst?'#ffd9a0':WP[P.w].hc}};
/* on the way down the blade cuts whatever it passes through, for half the damage */
function plungeCut(){const h=plungeHit();foes().forEach(o=>{if(!P.hs.includes(o)&&Math.abs(o.x-P.x)<30+((o.sc||1)>1?12*(o.sc-1):0)&&cy(o)>P.y-40&&cy(o)<P.y+40){P.hs.push(o);hurtFoe(o,h.d*.5,'H')}})}
function plungeLand(){
 const h=plungeHit(),x=P.x;shake=Math.max(shake,13);hst=Math.max(hst,.06);flash=Math.max(flash,.1);blast(x,h.r,h.col,P.y);ring(x,P.y-4,h.r,h.col);ring(x,P.y-4,h.r*.55,'#ffffff');debris(x,P.y,th.dirt[0],14);cracks.push({x,y:P.y,l:3});
 for(let i=0;i<10;i++)fx.push({x:x+(rnd()-.5)*h.r*1.4,y:P.y-2,vx:(rnd()-.5)*260,vy:-80-rnd()*200,l:.35+rnd()*.2,c:h.col,s:3+rnd()*2,rd:1,gl:1,nog:1});
 foes().forEach(o=>{const dx=o.x-x,big=(o.sc||1)>1;
  if(Math.abs(dx)<h.r+(big?14*(o.sc-1):0)&&Math.abs(fy(o)-P.y)<70&&hurtFoe(o,P.hs.includes(o)?h.d*.5:h.d,'H')){stun(o,.5);
   if(o!==B&&!o.mini&&!o.dead&&o.t!=='totem'&&!FLY[o.t]&&Math.abs(dx)<46)o.x=clamp(x+(dx>=0?1:-1)*46,20,WW-20)}})}
function skyShot(){
 const a=WP[3].H,t=P.lock&&foes().includes(P.lock)&&cy(P.lock)>P.y-20?P.lock:null;
 const tx=t?t.x:P.x+P.f*clamp((G-P.y)*.6,60,170),ty=t?cy(t):G,an=Math.atan2(ty-(P.y-30),tx-P.x);
 knives.push({x:P.x+P.f*12,y:P.y-30,vx:Math.cos(an)*1100,vy:Math.sin(an)*1100,a:0,d:a.d*1.2,ar:1,k:'H',hit:[],c:WP[3].hc,tr:0,sky:1});
 rings.push({x:P.x+P.f*14,y:P.y-30,l:.18,m:.18,R:30,c:WP[3].hc});spark(P.x+P.f*14,P.y-30,WP[3].hc,10);shake=Math.max(shake,5);P.vy=Math.min(P.vy,-170)}
/* the Sky Shot bursts where it lands, or on the foe it strikes: a small blast that hits the foes close by */
function skyBurst(x,y,first){
 const r=72,d=WP[3].H.d*.8;shake=Math.max(shake,9);hst=Math.max(hst,.04);blast(x,r,WP[3].hc,y);ring(x,y-4,r,WP[3].hc);debris(x,y,th.dirt[0],10);spark(x,y-6,'#ffffff',10);
 foes().forEach(o=>{if(o!==first&&Math.abs(o.x-x)<r+((o.sc||1)>1?14*(o.sc-1):0)&&Math.abs(cy(o)-y)<r&&hurtFoe(o,d,'K'))stun(o,.3)})}
function strike(k){
 const a=WP[P.w][k];
 if(P.w===3){
  const n=(k==='H'?1:2)+(P.quiver?1:0)+splitN(),t=P.lock&&foes().includes(P.lock)?P.lock:null;
  let base=P.f>0?0:PI;if(t){base=Math.atan2(cy(t)-(P.y-35),t.x-P.x);P.f=t.x>=P.x?1:-1}
  rings.push({x:P.x+P.f*22,y:P.y-35,l:.16,m:.16,R:k==='H'?26:16,c:k==='H'?WP[3].hc:WP[3].lc});
  for(let i=0;i<n;i++){const an=base+(i-(n-1)/2)*.1;knives.push({x:P.x+P.f*18,y:P.y-35,vx:Math.cos(an)*a.sp,vy:Math.sin(an)*a.sp,a:0,d:a.d*splitD(i,n),ar:1,pierce:k==='H',k:k==='H'?'H':'K',hit:[],lk:t,c:k==='H'?WP[3].hc:WP[3].lc,tr:0})}
  return}
 let d=a.d,r=a.r*(1+.15*bm('reach')),kk=k,stn=0,kb=0;
 /* the rapier: the heavy lunge carries you forward, the third thrust of a chain bites deeper */
 if(P.w===5){if(k==='H'&&P.sv===0)P.x=clamp(P.x+P.f*lungeRoom(40),30,WW-30);if(k==='L'&&P.sv===2)d*=1.6}
 if(P.w===4){if(P.fst||P.dg<=0){d=k==='H'?5:2;r=44}else if(P.dg===1)d*=.6}   /* fists: a jab does 2, a straight 5 */
 /* shield moves: the bash breaks guards, stuns and shoves; the slam and braced thrust stun harder */
 if(P.sb){const L=SAVE.shs[SAVE.she]|0,ad=P.w===4?(k==='H'?8:4):a.d;   /* a bash from bare fists has its own base, not the daggers' */
  if(k==='L'){d=ad*.8+L;r=64;kk='A';stn=.5;kb=28}else if(P.w===0){d=a.d*.9+2*L;r=86;stn=1;kb=18}else{d=ad+2*L;stn=.7;kb=22;if(P.w===4)r=64}}
 if(k==='H'&&P.on&&!P.sb){for(let i=0;i<7;i++)fx.push({x:P.x+P.f*(30+rnd()*r*.6),y:P.y-2,vx:P.f*(40+rnd()*160),vy:-40-rnd()*120,l:.3+rnd()*.25,c:'#c9a46b',s:4,rd:1})}
 foes().forEach(o=>{const dd=(o.x-P.x)*P.f,big=(o.sc||1)>1;
  if(dd>-15&&dd<r+20+(big?12*(o.sc-1):0)&&cy(o)-(P.y-26)<(P.air?90:55)+(big?20:0)&&(P.y-26)-cy(o)<55+(big?20:0)){   /* a swing begun in the air also reaches down below you */
   if(hurtFoe(o,d,kk)){if(P.w===2&&k==='H'&&!FLY[o.t])stun(o,.8);
    if(stn){stun(o,stn);if(o!==B&&!o.mini&&!o.dead&&o.s!=='down'&&o.t!=='totem')o.x=clamp(o.x+P.f*kb,20,WW-20)}}}});
 if(P.sb){const sx=clamp(P.x+P.f*30,10,WW-10);ring(sx,P.y-28,k==='L'?40:70,'#dff0ff');spark(sx,P.y-28,'#dff0ff',k==='L'?8:14);shake=Math.max(shake,k==='L'?5:11);
  if(k==='H'&&P.w===0){ring(sx,P.y-4,90,'#ff4a4a');debris(sx,P.y,th.dirt[0],14);spark(sx,P.y-6,'#ff4a4a',10);cracks.push({x:sx,y:P.y,l:3})}}
 if(fx.length<650){const col=P.w===4&&P.fst?'#f4f0ff':k==='L'?WP[P.w].lc:WP[P.w].hc;for(let i=0;i<(k==='H'?8:4);i++)fx.push({x:P.x+P.f*(28+rnd()*r*.6),y:P.y-30+(rnd()-.5)*44,vx:P.f*(120+rnd()*220),vy:(rnd()-.5)*170,l:.16+rnd()*.16,c:col,s:2+rnd()*2.5,rd:1,gl:1,nog:1})}
 if(P.w===2&&k==='H'){const x=clamp(P.x+P.f*60,10,WW-10);shake=Math.max(shake,12);blast(x,62,'#ffa040',P.y);ring(x,P.y-4,90,'#ffa040');debris(x,P.y,th.dirt[0],10)}}
/* held skills: when the tap version ends and G was never let go, the move carries on and the recharge becomes long */
function heldEnd(){P.sk0='';P.hk=0}
function skEnd(tEnd){
 if(P.gh&&K.g){if(P.e<Math.max(tEnd,.3))return;
  P.hk=1;P.ht=0;P.hn=0;P.hf=1;if(P.sk0!=='step')P.hs=[];/* Shadow Dance keeps the foe the Step just struck, so it blinks to another first */P.cds[P.w]=P.cdt[P.w]=HCD[P.w]*P.cdm;const sw=P.w===5&&P.vamp;if(sw){P.sk0='swarm';P.e=0;spark(P.x,P.y-30,'#7a2a7a',22)}pops.push({x:P.x,y:P.y-84,t:(sw?'Bat Swarm':HNM[P.w])+'!',l:1.1,c:WP[P.w].lc,big:1});return}
 heldEnd()}
function quake(m){
 m=m||1;shake=24;hst=.1;flash=Math.max(flash,.22);spark(P.x,P.y,'#ffb36b',34);debris(P.x,P.y,th.dirt[0],26);
 cracks.push({x:P.x,y:P.y,l:7,big:1});ring(P.x,P.y-4,220*m,'#ffa040');ring(P.x,P.y-4,130*m,'#ffe0a0');blast(P.x,170*m,'#ffa040',P.y,1);
 foes().forEach(o=>{if(Math.abs(o.x-P.x)<215*m&&Math.abs(cy(o)-(P.y-26))<115&&hurtFoe(o,34*m,'Q')){
   if(o===B){if(B.s!=='dying'&&B.s!=='trans'&&!(B.guard>0)){B.t=B.s==='stagger'?Math.max(B.t,1.2):1.2;B.s='stagger';B.combo=0;B.base=G-34}}
   else if(o.mini){if(!o.dead&&o.s!=='roar'&&!(o.guard>0)){o.tm=o.s==='stagger'?Math.max(o.tm,1):1;o.s='stagger';o.run=null;o.inv=0}}   /* a longer daze (a guard just broken by this slam, a parry) is kept, as stun() does */
   else stun(o,1.4)}});
 if(P.y>G-130)pw.push({x:P.x,vx:430,d:16,l:.95,hit:[]},{x:P.x,vx:-430,d:16,l:.95,hit:[]});
 PL.forEach(p=>{if(!p.dead&&Math.abs(p.y-P.y)>2&&Math.abs(p.x+p.w/2-P.x)<240&&Math.abs(p.y-P.y)<200)breakPlat(p,12)})}
function upP(dt){
 if(P.wsw>0)P.wsw-=dt;P.jt+=dt;P.flip=Math.max(0,P.flip-dt);if(P.dk>0)P.dk-=dt;if(P.act)P.lat=0;else P.lat+=dt;
 P.hurt=Math.max(0,P.hurt-dt);P.lh+=dt;P.kt=Math.max(0,P.kt-dt);if(P.ktk>0)P.ktk-=dt;P.drop-=dt;P.dcd=Math.max(0,P.dcd-dt);P.lt=Math.max(0,P.lt-dt);if(P.acd>0)P.acd-=dt;if(P.shcd>0)P.shcd-=dt;
 for(let i=0;i<P.cds.length;i++)P.cds[i]=Math.max(0,P.cds[i]-dt);
 if(P.stun>0){P.stun-=dt;P.blk=0}
 if(P.w===3)updLock();else P.lock=null;
 const busy=P.stun>0||!!P.sk0,dco=P.dcost*(P.act==='H'?2-bm('dcan'):1);   /* 2 or 3 Dash Cancel boons: dashing out of a heavy attack costs half, then no stamina */
 if(!busy&&(!P.act||(P.act==='H'&&bo('dcan')))&&P.dash<=0&&P.dcd<=0&&P.st>=dco&&D.c>0){tap('c');if(P.act){P.act='';spark(P.x,P.y-30,'#f59ad0',8)}P.st-=dco;   /* the Dash Cancel boon ends a heavy attack the way a hit does */
 P.dash=.16+.02*P.sk.swi;P.dsp=700*(1+.08*P.sk.swi);P.dd=((K.d?1:0)-(K.a?1:0))||P.f;P.f=P.dd;P.dcd=P.dcdM;P.hs=[];P.blk=0;
  if(P.phantom||P.vamp)P.hurt=Math.max(P.hurt,P.dash+.06);spark(P.x,P.y-20,P.vamp?'#7a2a7a':'#cfe8ff',P.vamp?14:8);if(P.vamp&&P.w===5)blink()}
 const free=!busy&&P.dash<=0,dir=free?(K.d?1:0)-(K.a?1:0):0,spd=P.spd*(shK()==='lng'?.8:1);
 {const tv=free?dir*(P.blk?95:P.act?130:spd):0;if(CUR.haz==='ice'&&P.on)P.ivx+=(tv-P.ivx)*Math.min(1,dt*2.4);else P.ivx=tv;if(free)P.x+=P.ivx*dt}
 if(dir)P.f=dir;P.mv=dir!==0;
 if(P.dash>0){P.dash-=dt;P.x+=P.dd*P.dsp*dt;
  for(let i=tk60(P,dt);i>0;i--)fx.push({x:P.x-8,y:P.y-56,vx:0,vy:0,l:.15,c:P.vamp?'#5a1040':(P.phantom?'#c58bff':'#9fd6ff'),s:16,hh:46,nog:1,gl:!P.vamp,sf:1});
  if(P.w===1||bo('trail'))foes().forEach(o=>{if(!P.hs.includes(o)&&(o.x-P.x)*P.dd>-10&&(o.x-P.x)*P.dd<50&&Math.abs(cy(o)-(P.y-26))<55){P.hs.push(o);hurtFoe(o,P.w===1?9+5*bm('trail'):9*bm('trail'),'L')}})}
 P.x=clamp(P.x,30,WW-30);
 if(free&&tap('s'))P.drop=.25;
 if(P.on)P.jc=0;else if(!P.jc)P.jc=1;
 if(free&&D.w>0){
  if(P.on){tap('w');P.vy=-560;P.jc=1;P.jt=0}
  else if(P.jc<P.maxj){tap('w');P.vy=-520*(P.jc===P.maxj-1&&bm('hop')===1.5?Math.SQRT1_2:1);/* with 2 Cloud Boots the last air jump is half as high */P.jc++;P.jt=0;P.flip=.42;for(let i=0;i<8;i++)fx.push({x:P.x,y:P.y-2,vx:(rnd()-.5)*200,vy:40+rnd()*60,l:.3,c:'#cfe8ff',s:4,rd:1});rings.push({x:P.x,y:P.y,l:.25,m:.25,R:30,c:'#cfe8ff'})}}
 P.vyp=P.vy;land(P,dt,P.drop>0);const ld=P.on;if(P.on)P.flip=0;runAfterLand(dt);   /* ld: you landed this frame, even if a bouncy ledge has thrown you up again */
 if(P.on&&P.vyp>300){P.lt=.12;for(let i=0;i<8;i++)fx.push({x:P.x,y:P.y-2,vx:(rnd()-.5)*160,vy:-rnd()*70,l:.3,c:'#c9a46b',s:4,rd:1});
  if(P.boots&&P.vyp>520){ring(P.x,P.y-4,90,'#ffb36b');debris(P.x,P.y,th.dirt[0],8);for(let i=0;i<10;i++)spark(P.x+(rnd()-.5)*150,P.y-4,'#ffb36b',1);shake=Math.max(shake,8);foes().forEach(o=>{if(Math.abs(o.x-P.x)<90&&Math.abs(fy(o)-P.y)<50)hurtFoe(o,12*P.boots,'X')})}}
 P.camp=(P.on&&P.y<G-40)?P.camp+dt:Math.max(0,P.camp-dt*2);
 if(P.mv&&P.on){P.wt+=dt*14;if(rnd()<dt*9)fx.push({x:P.x,y:P.y-2,vx:-dir*30,vy:-30,l:.25,c:'#c9a46b',s:3,rd:1})}
 /* a press of F that ends without a parry (its window ran out, or F was let go) means no parry for PCD s: blocking still works, so F cannot be mashed for parries */
  if(P.pcd>0)P.pcd-=dt;
  if(free&&K.f&&!P.act&&P.st>0){if(!P.blk){P.blk=1;P.bt=P.pcd>0?9:0;P.pok=0}const b0=P.bt;P.bt+=dt;if(b0<=pwin()&&P.bt>pwin()&&!P.pok)P.pcd=PCD}
  else{if(P.blk&&P.bt<=pwin()&&!P.pok)P.pcd=PCD;P.blk=0}
 P.st=Math.min(P.ms,P.st+(P.blk?5:(P.act||P.sk0?0:P.sr))*dt);
 if(P.lh>2.5&&P.hp<P.mh)P.hp=Math.min(P.mh,P.hp+P.rg*dt);
 if(free&&!P.act&&!P.blk){
  const w=WP[P.w];
  if(D.e>0){
   const ch=chests.find(c=>!c.open&&Math.abs(P.x-c.x)<46&&Math.abs(P.y-c.y)<52);
   if(ch){tap('e');ch.open=.01;openChest(ch)}
   else if(CUR.goal==='rest'&&Math.abs(P.x-WW/2)<50&&P.y>=G-5){tap('e');openMenu('shop')}
   else if(CUR.forge&&cleared&&gs.fx!==undefined&&Math.abs(P.x-gs.fx)<56&&P.y>=G-5){tap('e');openMenu('forge')}
   else if(P.dg<2){const t=allFoes().find(o=>o.stuck>0&&Math.abs(o.x-P.x)<64&&Math.abs(cy(o)-(P.y-26))<80);if(t){tap('e');pull(t)}}}
  if(D.e>0||D.r>0||D.g>0||D.q>0)autoFace();
  if(D.e>0&&P.st>=w.L.s){tap('e');swingStart('L');P.st-=w.L.s}
  else if(D.r>0&&!P.on&&P.w===5&&P.vamp&&!(P.acd>0)&&P.st>=w.H.s){tap('r');P.st-=w.H.s;P.acd=ACD;P.sk0='smash';P.e=0;P.did=0;P.hk=0;P.gh=0;P.hs=[]}   /* the Count's jump smash */
  else if(D.r>0&&!P.on&&!(P.acd>0)&&P.st>=w.H.s){tap('r');P.st-=w.H.s;P.acd=ACD;P.sk0=P.w===3?'skyshot':'plunge';P.e=0;P.did=0;P.hk=0;P.gh=0;P.hs=[];P.fst=fists()}   /* heavy in the air: Air Smash, or the bow's Sky Shot */
  else if(D.r>0&&P.st>=w.H.s){tap('r');swingStart('H');P.st-=w.H.s}
  else if(D.q>0&&(P.w===4||(P.w===5&&P.vamp)?P.kt<=0:!(P.ktk>0))){tap('q');throwQ()}
  else if(D.g>0&&fists()){tap('g');pops.push({x:P.x,y:P.y-66,t:'Shadow Step needs a dagger in hand',l:1.2,c:'#c58bff'})}
  else if(D.g>0&&P.cds[P.w]<=0){tap('g');P.cds[P.w]=P.cdt[P.w]=w.cd*P.cdm;P.sk0=SKN[P.w];P.e=0;P.did=0;P.hs=[];P.gh=1;P.hk=0;P.ht=0;P.hn=0;
   if(!heldTip){heldTip=1;after(1.2,()=>{if(mode==='play'&&!cut)say('Tip: keep G held and the skill carries on, for a much longer recharge',3.6)})}}
  else if(D.x>0){tap('x');throwShield()}}
 if(P.act){const a=WP[P.w][P.act];P.e+=dt*(P.aspd||1);if(!P.did&&P.e>=a.h){P.did=1;strike(P.act)}if(P.e>=a.t)P.act=''}
 if(!K.g)P.gh=0;
 if(P.sk0){if(!P.hk)P.hurt=Math.max(P.hurt,.2);P.e+=dt;const s=P.sk0,hd=(K.d?1:0)-(K.a?1:0);
  if(s==='whirl'){
   if(!P.hk){if(!P.did&&P.e>=.15){P.did=1;shake=Math.max(shake,8);hst=.05;spark(P.x,P.y-30,'#59b8ff',22);for(let i=0;i<14;i++)spark(P.x+(rnd()-.5)*190,P.y-30+(rnd()-.5)*50,'#9fd6ff',1);ring(P.x,P.y-30,100,'#59b8ff');
     foes().forEach(o=>{if(Math.abs(o.x-P.x)<100+((o.sc||1)>1?14:0)&&Math.abs(cy(o)-(P.y-26))<65)hurtFoe(o,14,'A')})}
    if(P.e>=.45)skEnd(.45)}
   else{/* Whirlwind: keeps spinning while G is held, and you can walk */
    P.ht+=dt;P.hf=1-P.ht/3;if(hd){P.f=hd;P.x=clamp(P.x+hd*P.spd*.75*dt,30,WW-30)}
    P.hn-=dt;if(P.hn<=0){P.hn=.25;shake=Math.max(shake,4);ring(P.x,P.y-30,108,'#59b8ff');spark(P.x+(rnd()-.5)*130,P.y-30,'#9fd6ff',6);spark(P.x+(rnd()-.5)*180,P.y-24,'#59b8ff',5);
     foes().forEach(o=>{if(Math.abs(o.x-P.x)<108+((o.sc||1)>1?14:0)&&Math.abs(cy(o)-(P.y-26))<70)hurtFoe(o,9,'A')})}
    if(!K.g||P.ht>=3)heldEnd()}}
  else if(s==='lunge'){
   if(!P.hk){if(P.e<.22){P.x=clamp(P.x+P.f*760*dt,30,WW-30);for(let i=tk60(P,dt);i>0;i--)fx.push({x:P.x-8,y:P.y-56,vx:0,vy:0,l:.18,c:'#ffe45e',s:16,hh:46,nog:1,gl:1,sf:1});
     foes().forEach(o=>{if(!P.hs.includes(o)&&(o.x-P.x)*P.f>-10&&(o.x-P.x)*P.f<50&&Math.abs(cy(o)-(P.y-26))<60){P.hs.push(o);hurtFoe(o,16,'A')}})}
    if(P.e>=.22)skEnd(.22)}
   else{/* Piercing Charge: a long run that goes through every foe once */
    P.ht+=dt;P.hf=1-P.ht/1.1;P.x=clamp(P.x+P.f*640*dt,30,WW-30);for(let i=tk60(P,dt);i>0;i--)fx.push({x:P.x-8,y:P.y-56,vx:0,vy:0,l:.2,c:'#ffe45e',s:16,hh:46,nog:1,gl:1,sf:1});if(P.on&&rnd()<dt*55)debris(P.x,P.y,th.dirt[0],1);if(rnd()<dt*40)fx.push({x:P.x-P.f*(10+rnd()*40),y:P.y-12-rnd()*44,vx:-P.f*(60+rnd()*120),vy:(rnd()-.5)*40,l:.2+rnd()*.15,c:'#ffe45e',s:2+rnd()*2,rd:1,gl:1,nog:1});
    foes().forEach(o=>{if(!P.hs.includes(o)&&(o.x-P.x)*P.f>-14&&(o.x-P.x)*P.f<56&&Math.abs(cy(o)-(P.y-26))<64){P.hs.push(o);if(hurtFoe(o,24,'A'))stun(o,.7)}});
    if(!K.g||P.ht>=1.1||P.x<=30.5||P.x>=WW-30.5)heldEnd()}}
  else if(s==='rain'){
   if(!P.did&&P.e>=.25){P.did=1;shake=Math.max(shake,6);
    if(!P.hk){for(let i=0;i<28;i++)fx.push({x:P.x+P.f*(30+i*15),y:10+rnd()*40,vx:0,vy:900,l:.4,c:'#9dff7a',s:3,hh:26,nog:1,gl:1});
     for(let i=0;i<13;i++)blasts.push({x:clamp(P.x+P.f*(44+i*32),10,WW-10),y:G,r:24,c:'#9dff7a',l:.36,m:.36,dl:.3+i*.012});
     foes().forEach(o=>{if((o.x-P.x)*P.f>-20&&(o.x-P.x)*P.f<440)hurtFoe(o,12,'A')})}
    else{/* Arrow Storm: a volley straight up that comes down on every foe within reach, on both sides */
     for(let i=0;i<5;i++)fx.push({x:P.x+P.f*8+(i-2)*5,y:P.y-58,vx:(i-2)*26,vy:-900,l:.3,c:'#9dff7a',s:3,hh:22,nog:1,gl:1});
     for(let i=0;i<44;i++)fx.push({x:P.x+(rnd()-.5)*1100,y:P.y-360+rnd()*60,vx:0,vy:900,l:.42,c:'#9dff7a',s:3,hh:26,nog:1,gl:1});
     for(let i=0;i<15;i++)blasts.push({x:clamp(P.x+(rnd()-.5)*1000,10,WW-10),y:G,r:24,c:'#9dff7a',l:.36,m:.36,dl:.32+rnd()*.1});
     foes().forEach(o=>{if(Math.abs(o.x-P.x)<560)hurtFoe(o,11,'A')})}}
   if(P.e>=.5){if(P.hk){if(K.g&&P.hn<5){P.hn++;P.hf=1-P.hn/5;P.e=.12;P.did=0}else heldEnd()}else skEnd(.5)}}
  else if(s==='step'){
   if(!P.did){P.did=1;
    const pool=foes().filter(o=>Math.abs(o.x-P.x)<(P.hk?560:420)&&!(o.t==='wraith'&&o.phz)&&!warded(o)).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x));
    /* Shadow Dance goes to a foe it has not struck yet; once all are struck it starts over with the others */
    if(P.hk&&pool.length&&pool.every(o=>P.hs.includes(o)))P.hs=pool.length>1?[P.hs[P.hs.length-1]]:[];
    const t=P.hk?pool.find(o=>!P.hs.includes(o)):pool[0];spark(P.x,P.y-30,'#8a6bff',14);
    if(t){P.hs.push(t);const sd=P.x<t.x?1:-1,dgm=Math.max(.3,P.dg/2),ox=P.x,oy=P.y;P.x=clamp(t.x+sd*50,30,WW-30);P.f=-sd;P.y=Math.min(G,fy(t));P.vy=0;spark(P.x,P.y-30,'#8a6bff',14);
     streak(ox,oy-30,P.x,P.y-30,'#8a6bff',8,.26);streak(t.x-28,cy(t)-24,t.x+28,cy(t)+24,'#c58bff',6);streak(t.x+28,cy(t)-24,t.x-28,cy(t)+24,'#c58bff',6);
     if(P.hk){ring(t.x,cy(t),44,'#c58bff');hurtFoe(t,15*dgm,'A')}else{hurtFoe(t,16*dgm,'A');if(!t.dead&&t.hp>0)hurtFoe(t,9*dgm,'L')}}
    else if(P.hk)P.hn=9;else P.x=clamp(P.x+P.f*120,30,WW-30)}
   if(P.e>=(P.hk?.2:.35)){if(P.hk){if(K.g&&P.hn<5){P.hn++;P.hf=1-P.hn/5;P.e=0;P.did=0}else heldEnd()}else skEnd(.35)}}
  else if(s==='blades'){/* Crimson Crescents; held, Crescent Storm: three more volleys, each to the other side */
   if(!P.did&&P.e>=.16){P.did=1;crescents()}
   if(P.e>=.42){if(P.hk){if(K.g&&P.hn<3){P.hn++;P.hf=1-P.hn/3;P.e=.08;P.did=0;P.f=-P.f}else heldEnd()}else skEnd(.42)}}
  else if(s==='swarm'){/* Bat Swarm: you sweep along as bats, steering with left and right, and end in a vortex burst */
   P.ht+=dt;P.hf=1-P.ht/1.5;if(hd)P.f=hd;P.x=clamp(P.x+P.f*560*dt,30,WW-30);P.hurt=Math.max(P.hurt,.12);if(P.vy>0)P.vy*=Math.pow(.02,dt);
   P.hn-=dt;if(P.hn<=0){P.hn=.5;P.hs=[]}
   if(rnd()<dt*55)fx.push({x:P.x-P.f*24,y:P.y-18-rnd()*44,vx:-P.f*70,vy:-20,l:.3,c:'#3a1040',s:5,rd:1,nog:1});
   foes().forEach(o=>{if(!P.hs.includes(o)&&Math.abs(o.x-P.x)<40&&Math.abs(cy(o)-(P.y-26))<64){P.hs.push(o);hurtFoe(o,18,'A')}});
   if(!K.g||P.ht>=1.5){vortexBurst();heldEnd()}}
  else if(s==='smash'){/* Jump Smash: plunge, then burst where you land */
   if(!P.did){P.vy=Math.max(P.vy,980);if(ld){P.did=1;P.e=0;smashLand()}else if(P.e>1.6)heldEnd()}
   else if(P.e>=.28)heldEnd()}
  else if(s==='plunge'){/* Air Smash: a short hang with the weapon raised, then straight down; it bursts the ground where you land */
   if(!P.did){if(P.e<.09)P.vy=Math.min(P.vy,-30);else{P.vy=Math.max(P.vy,1150);plungeCut()}
    if(ld&&P.e>=.09){P.did=1;P.e=0;plungeLand()}else if(P.e>1.8)heldEnd()}
   else if(P.e>=.26)heldEnd()}
  else if(s==='skyshot'){/* Sky Shot: you hang for a moment and loose a heavy arrow down at the ground in front of you */
   if(P.e<.22&&!P.on)P.vy=Math.min(P.vy,20);
   if(!P.did&&P.e>=.16){P.did=1;skyShot()}
   if(P.e>=.3)heldEnd()}
  else{/* Quake Slam; held, Earthshaker: two more slams, the last one bigger */
   if(!P.did&&P.e>=.35){P.did=1;quake(P.hk&&P.hn>=2?1.35:1)}
   if(P.e>=.7){if(P.hk){if(K.g&&P.hn<2){P.hn++;P.hf=1-P.hn/2;P.e=.08;P.did=0;if(hd)P.f=hd;P.x=clamp(P.x+P.f*48,30,WW-30)}else heldEnd()}else skEnd(.7)}}}
 /* thrown shield */
 if(P.shOut){const s=P.shOut;s.a+=dt*18;
  if(!s.ret){const fo=foes(),can=q=>!s.hit.includes(q)&&!(q.t==='wraith'&&q.phz);
   if(s.tg){if(!fo.includes(s.tg))s.ret=1;else{const dx=s.tg.x-s.x,dy=cy(s.tg)-s.y,d=Math.hypot(dx,dy)||1;s.vx=dx/d*s.sp;s.vy=dy/d*s.sp}}
   s.x+=s.vx*dt;s.y+=s.vy*dt;s.tr+=s.sp*dt;
   const o=fo.find(q=>can(q)&&Math.abs(q.x-s.x)<24+10*((q.sc||1)-1)&&Math.abs(cy(q)-s.y)<34*(q.sc||1));
   if(o){s.hit.push(o);if(hurtFoe(o,s.d,'T')&&s.stun)stun(o,.6);spark(s.x,s.y,'#dff0ff',10);rings.push({x:s.x,y:s.y,l:.2,m:.2,R:26,c:'#8fdcff'});shake=Math.max(shake,3);
    const ds=q=>Math.hypot(q.x-s.x,cy(q)-s.y),nx=s.b>0?foes().filter(q=>can(q)&&!warded(q)&&ds(q)<400).sort((a,b)=>ds(a)-ds(b))[0]:null;
    if(nx){s.b--;s.tg=nx;s.tr=0}else s.ret=1}
   else if(s.tr>s.rng||s.x<10||s.x>WW-10||s.y>G+6)s.ret=1}
  else{const dx=P.x-s.x,dy=(P.y-28)-s.y,d=Math.hypot(dx,dy)||1,v=s.sp*1.15,rh=s.rh||(s.rh=[]);s.x+=dx/d*v*dt;s.y+=dy/d*v*dt;
    for(const q of foes())if(!rh.includes(q)&&!(q.t==='wraith'&&q.phz)&&Math.abs(q.x-s.x)<24+10*((q.sc||1)-1)&&Math.abs(cy(q)-s.y)<34*(q.sc||1)){rh.push(q);if(hurtFoe(q,s.d*SHRET,'T')&&s.stun)stun(q,.6);spark(s.x,s.y,'#dff0ff',8);rings.push({x:s.x,y:s.y,l:.16,m:.16,R:20,c:'#8fdcff'});sfx('shield_return_hit',{x:s.x})}
    if(d<26){P.shOut=null;spark(P.x,P.y-28,'#8fdcff',6)}}}
 /* daggers: homing sheath and a failsafe so none is ever lost */
 if(P.dg<2){P.dgt+=dt;if(P.sheath&&P.dgt>3.5)recall();
  else{let n=P.dg+drops.length+knives.filter(k=>k.dag).length+(B?B.stuck||0:0);enemies.forEach(o=>{n+=(o.stuck||0)+(o.loot||0)});if(n<2)P.dg+=2-n}}
 else P.dgt=0}
/* ================= enemies ================= */
function dots(o,dt){
 if(o===B&&bossBusy())return;
 let d=0;
 if(o.bl>0){o.bl-=dt;d+=(o.bld||5)*dt;if(rnd()<dt*9)fx.push({x:o.x+(rnd()-.5)*14,y:cy(o),vx:(rnd()-.5)*30,vy:20,l:.6,c:'#c4142e',s:4,rd:1})}
 if(o.bn>0){o.bn-=dt;d+=4*dt;if(rnd()<dt*14)fx.push({x:o.x+(rnd()-.5)*18,y:cy(o)+6,vx:(rnd()-.5)*20,vy:-70,l:.4,c:'#ff8a2a',s:5,rd:1,gl:1,nog:1})}
 if(!d)return;
 d*=P.mul;o.hp-=d;ST.dealt+=d;SS.dealt+=d;o.da=(o.da||0)+d;o.dq=(o.dq||0)+dt;
 if(o.dq>.5){pops.push({x:o.x+(rnd()-.5)*10,y:cy(o)-30,t:''+Math.max(1,Math.round(o.da)),l:.6,c:o.bl>0?'#e0304a':'#ff9a3a'});o.da=0;o.dq=0}
 afterHit(o)}
function lob(o,kind,d,pc){const ad=Math.abs(P.x-o.x),t=clamp(ad/260,.55,1.3),x0=o.x+o.f*14,y0=o.y-34*(o.sc||1);
 eshots.push({kind,x:x0,y:y0,vx:(P.x-x0)/t,vy:((P.y-26)-y0)/t-.5*GR*t,gy:GR,d,rot:0,pc})}
function shoot(o,kind,d,spd,off,col){const x=o.x+o.f*14,y=o===B?o.y-12:(FLY[o.t]?o.y:o.y-30*(o.sc||1)),an=Math.atan2((P.y-26)-y,P.x-x)+(off||0);
 eshots.push({kind,x,y,vx:Math.cos(an)*spd,vy:Math.sin(an)*spd,d,c:col,rot:an,sz:o===B?BPR[B.ph]:1})}
function wave(x,vx,d,c){eshots.push({kind:'wave',x:clamp(x,5,WW-5),y:G-8,vx,vy:0,d,c})}

function upBat(o,dt,dx,sl){
 o.a+=dt*14;
 if(o.d>0){o.d-=dt;if(B){o.x=B.x;o.y=B.y-24}return}
 if(o.s==='stagger'){o.tm-=dt;if(o.tm<=0)o.s='idle';return}
 const dy=P.y-26-o.y,d=Math.hypot(dx,dy)||1,v=150*sl;   /* sl: slowed by frost, faster when Swift */
 o.x+=dx/d*v*dt;o.y+=dy/d*v*dt+Math.sin(o.a*.5)*40*dt;
 if(d<26&&foeHit(o,o.dm||7,8,34)){o.dead=1;spark(o.x,o.y,'#7a2a7a',8)}}   /* dm: the Count's own bats carry his damage */
function upHarpy(o,dt,dx,ad,sl){
 o.a+=dt*10;
 if(o.s==='stagger'){o.tm-=dt;o.y=Math.min(G-20,o.y+120*dt);if(o.tm<=0){o.s='idle';o.tm=.6}return}
 if(o.s==='idle'){const sd=dx>0?-1:1,tx=clamp(P.x+sd*170,30,WW-30),ty=Math.max(CUR.tall?-1300:50,P.y-150);
  o.x+=clamp(tx-o.x,-1,1)*Math.min(Math.abs(tx-o.x),130*sl*dt);o.y+=clamp(ty-o.y,-1,1)*Math.min(Math.abs(ty-o.y),110*dt);
  o.tm-=dt;if(o.tm<=0&&ad<320){o.s='wind';o.tm=.5}}
 else if(o.s==='wind'){o.tm-=dt;if(o.tm<=0){const tx=P.x,ty=P.y-24,d=Math.hypot(tx-o.x,ty-o.y)||1;o.vx=(tx-o.x)/d*430*sl;o.vy2=(ty-o.y)/d*430*sl;o.s='swoop';o.tm=.75;o.hitd=0}}
 else if(o.s==='swoop'){o.x+=o.vx*dt;o.y=Math.min(o.y+o.vy2*dt,G-18);o.tm-=dt;o.f=sgn(o.vx);
  if(!o.hitd&&Math.abs(P.x-o.x)<30&&Math.abs((P.y-24)-o.y)<34){o.hitd=1;if(foeHit(o,EN.harpy.dmg,14,44)===2){o.s='stagger';o.tm=1.5+frz();return}}
  if(o.tm<=0){o.s='idle';o.tm=1.8;o.ng=.4}}
 o.x=clamp(o.x,20,WW-20)}
function upWraith(o,dt,dx,ad,sl){
 o.a+=dt*4;
 if(o.s==='stagger'){o.phz=0;o.tm-=dt;if(o.tm<=0){o.s='idle';o.tm=.5}return}
 const ty=P.y-30+Math.sin(o.a)*8;
 if(o.s==='idle'){o.phz=1;if(ad>50)o.x+=o.f*70*sl*dt;o.y+=clamp(ty-o.y,-1,1)*Math.min(Math.abs(ty-o.y),90*dt);
  o.tm-=dt;if(o.tm<=0&&ad<70&&Math.abs(ty-o.y)<30){o.s='wind';o.tm=.55;o.phz=0}}
 else if(o.s==='wind'){o.tm-=dt;if(o.tm<=0){o.af=.15;if(foeHit(o,EN.wraith.dmg,16,74)===2){o.s='stagger';o.tm=1.8+frz()}else{o.s='solid';o.tm=1.3}}}
 else{o.tm-=dt;if(o.tm<=0){o.s='idle';o.tm=1.2}}}
/* the sniper never leaves its ledge. While it is in view it aims a line at you for SNA s (for the last SNL s the line stops following you and flashes),
   then looses one fast, deadly arrow along it. A parry sends the arrow back at it; a block stops it but costs a lot of stamina */
const SNA=1.1,SNL=.3,SNV=820;
function upSniper(o,dt,ad){
 if(o.ax===undefined)o.ax=o.x;o.x=o.ax;o.vx=0;
 const y=o.y-30,aim=()=>Math.atan2((P.y-26)-y,P.x-(o.x+o.f*14)),seen=o.x>cam-10&&o.x<cam+W+10&&ad<900;
 if(o.s!=='wind'){o.tm-=dt;if(o.tm<=0&&seen&&!cut){o.s='wind';o.tm=SNA;o.an=aim();hintOnce('sniper','A sniper on the high ledge! Its arrows hit hard: tap F just as one arrives to parry it back')}return}
 o.tm-=dt;if(o.tm>SNL)o.an=aim();o.f=Math.cos(o.an)>=0?1:-1;
 if(o.tm<=0){const bx=o.x+o.f*14;eshots.push({kind:'snipe',x:bx,y,vx:Math.cos(o.an)*SNV,vy:Math.sin(o.an)*SNV,d:EN.sniper.dmg,pc:.25,rot:o.an,src:o});spark(bx,y,'#ffd24a',8);o.s='idle';o.tm=2.6+rnd()*1.2}}
/* a parried sniper arrow flies back, homing on the sniper that loosed it: it always kills it, and hurts any foe on the way */
function deflect(a){const t=a.src&&!a.src.dead&&enemies.includes(a.src)?a.src:null,an=t?Math.atan2(cy(t)-a.y,t.x-a.x):Math.atan2(-a.vy,-a.vx);
 knives.push({x:a.x,y:a.y,vx:Math.cos(an)*1000,vy:Math.sin(an)*1000,a:0,d:30,k:'K',ar:1,pierce:1,hit:[],c:'#ffd24a',tr:0,lk:t,dfl:t});pops.push({x:P.x,y:P.y-80,t:'Deflected!',l:.9,c:'#ffd24a',big:1})}
function upE(o,dt){
 const e=EN[o.t],dx=P.x-o.x,ad=Math.abs(dx),sl=(o.ch>0?.55:1)*(has(o,'swift')?1.45:1);
 o.px=o.x;o.ha=(o.ha||0)+dt;if(o.ha>=1/60){o.ha%=1/60;(o.hx||(o.hx=[])).push(o.x,o.y);if(o.hx.length>8)o.hx.splice(0,2)}o.cd-=dt;if(o.ch>0)o.ch-=dt;if(o.hf>0)o.hf-=dt;if(o.af>0)o.af-=dt;
 if(o.gt>0){o.gt-=dt;if(o.gt<=0&&e.guard&&!o.noG)o.guard=1}
 if(o.wp>0)o.wp-=dt;if(o.t==='totem'){land(o,dt);dots(o,dt);return}   /* totems still burn and bleed */
 if(has(o,'heal'))for(const q of enemies)if(q!==o&&!q.dead&&q.hp<q.mh&&q.t!=='totem'&&Math.abs(q.x-o.x)<150)q.hp=Math.min(q.mh,q.hp+6*dt);
 if(o.s==='down'){land(o,dt);o.tm-=dt;if(o.tm<=0){o.s='idle';o.tm=.5;spark(o.x,o.y-10,'#7a9a5a',12)}return}
 dots(o,dt);if(o.dead||o.s==='down')return;
 if(!o.mini||o.s==='idle')o.f=dx>0?1:-1;
 if(o.t==='bat')return upBat(o,dt,dx,sl);
 if(o.t==='harpy')return upHarpy(o,dt,dx,ad,sl);
 if(o.t==='wraith')return upWraith(o,dt,dx,ad,sl);
 land(o,dt,!!o.mini);o.x=clamp(o.x,20,WW-20);
 if(o.s==='stagger'){o.roll=0;o.run=null;o.inv=0;o.tm-=dt;if(o.tm<=0){o.s='idle';o.tm=.4}return}
 if(o.mini)return miniAI(o,dt,dx,ad,sl);
 if(o.t==='sniper')return upSniper(o,dt,ad);
 /* treasure goblin: runs from you, vaults over you when cornered, escapes when its timer runs out */
 if(o.t==='tgob'){o.esc-=dt;if(o.esc<=0){o.dead=1;spark(o.x,o.y-20,'#ffd24a',16);say('The treasure goblin got away',2.4);return}
  const away=dx>0?-1:1;
  if(!o.on&&o.vx){o.x+=o.vx*dt;o.f=sgn(o.vx)}
  else{o.vx=0;o.f=away;if((o.x<80&&away<0)||(o.x>WW-80&&away>0)){if(o.on&&o.cd<=0){o.vy=-640;o.vx=-away*330;o.cd=1.4;o.on=false}}else if(ad<360)o.x+=away*200*sl*dt}
  return}
 /* the rogue's trick: a rogue holding a stolen dagger runs from you, vaulting over you when cornered, never faster than 230 (the hero runs 270) */
 if(o.loot>0){const away=dx>0?-1:1;
  if(!o.on&&o.vx){o.x+=o.vx*dt;o.f=sgn(o.vx)}
  else{o.vx=0;o.f=away;if((o.x<80&&away<0)||(o.x>WW-80&&away>0)){if(o.on&&o.cd<=0){o.vy=-640;o.vx=-away*330;o.cd=1.4;o.on=false}}else if(ad<420)o.x+=away*Math.min(200*sl,230)*dt}
  return}
 if(o.t==='goblin'){if(o.duck>0)o.duck-=dt;if(o.dcd>0)o.dcd-=dt;
  if(P.act==='L'&&o.seen!==P.aid){o.seen=P.aid;if(!(o.dcd>0)&&ad<110&&Math.abs(P.y-o.y)<40&&rnd()<.55){o.duck=.45;o.dcd=1.4}}
  if(o.duck>0)return}
 if(o.t==='slime'){
  if(o.on){o.tm-=dt;if(o.tm<=0){o.vy=-340;o.tm=1+rnd()}}else o.x+=o.f*120*sl*dt;
  if(o.cd<=0&&ad<26&&Math.abs(P.y-o.y)<28&&foeHit(o,e.dmg,8,30))o.cd=.9;return}
 if(o.t==='bomber'){
  if(o.s==='idle'){o.x+=o.f*e.spd*sl*dt;if(ad<60&&Math.abs(P.y-o.y)<70){o.s='wind';o.tm=e.wt}}
  else{o.tm-=dt;if(o.tm<=0){shake=Math.max(shake,10);blast(o.x,85,'#ff7a3c',o.y);ring(o.x,o.y-10,85,'#ff7a3c');spark(o.x,o.y-20,'#ff7a3c',24);debris(o.x,o.y-10,'#554433',10);
    o.f=P.x>o.x?1:-1;foeHit(o,e.dmg,24,88);o.boss=1;kill(o)}}
  return}
 if(o.t==='archer'||o.t==='spitter'||o.t==='shaman'){
  if(o.s==='idle'){if(ad<170)o.x-=o.f*80*sl*dt;else if(ad>340)o.x+=o.f*70*sl*dt;o.x=clamp(o.x,20,WW-20);o.tm-=dt;
   if(o.tm<=0&&ad<480){o.s='wind';o.tm=o.t==='shaman'?1:.8;if(o.t==='shaman'){o.gz=P.y>G-40;if(o.gz)mkZone(clamp(P.x,40,WW-40),62,1.15,12,'#ff7a3a')}}}
  else{o.tm-=dt;if(o.tm<=0){
    if(o.t==='spitter')lob(o,'acid',10);else if(o.t==='archer')shoot(o,'arrow',8,430,0);else if(!o.gz)shoot(o,'bolt',10,300,0,'#ff7a3a');
    o.s='idle';o.tm=o.t==='archer'?3.2+rnd()*1.2:o.t==='shaman'?3.4+rnd():2.6+rnd()}}
  return}
 if(o.t==='wolf'){
  if(o.s==='idle'){if(ad>60)o.x+=o.f*e.spd*sl*dt;o.tm-=dt;if(o.tm<=0&&ad<240&&o.on){o.s='crouch';o.tm=.35}}
  else if(o.s==='crouch'){o.tm-=dt;if(o.tm<=0){o.s='leap';o.vx=o.f*clamp(ad*1.6,220,420)*sl;o.vy=P.y<o.y-40?-680:-420;o.on=false;o.hitd=0}}
  else{o.x+=o.vx*dt;o.f=sgn(o.vx);
   if(!o.hitd&&Math.abs(P.x-o.x)<30&&Math.abs(P.y-o.y)<40){o.hitd=1;if(foeHit(o,e.dmg,14,44)===2){o.s='stagger';o.tm=1.4+frz();return}}
   if(o.on){o.s='idle';o.tm=1.1+rnd()*.5;o.ng=.4}}
  return}
 /* melee: goblin, zombie, rogue, skeleton, knight, soldier, brute */
 if(o.s==='idle'){
  if(ad>e.r-12)o.x+=o.f*e.spd*sl*dt;
  o.tm-=dt;
  if(o.t==='skeleton'&&ad>200&&ad<440&&o.cd<=0&&o.tm<=0){o.s='throw';o.tm=.6;return}
  if(ad<e.r&&o.tm<=0&&Math.abs(P.y-o.y)<70){o.s='wind';o.tm=e.wt}}
 else if(o.s==='wind'){o.tm-=dt;if(o.tm<=0){o.af=.15;if((e.dmg||0)>=16){debris(o.x+o.f*44,o.y,th.dirt[0],6);shake=Math.max(shake,5)}
   const hr=foeHit(o,e.dmg,CST[o.t]||16,e.r+8);if(hr===2){o.s='stagger';o.tm=1.6+frz();if(e.guard){o.guard=0;o.gt=7}}else{o.s='idle';o.tm=1.3;if(hr===1&&o.t==='rogue')steal(o)}}}
 else if(o.s==='throw'){o.tm-=dt;if(o.tm<=0){lob(o,'bone',9);o.cd=3.5;o.s='idle';o.tm=1}}
 else{o.s='idle';o.tm=.5}}

/* ---------- mini bosses: one per level, each with its own moves and phases ---------- */
const MB={
 warlord:{keep:[0,90],spd:72,gap:1,ph:2,pw:1,col:'#ff8a3a',melee:1,pn:['','Enraged!'],mv:[['cleave',1,0,130],['slam',1,0,260],['charge',1,160,900],['leap',2,0,900],['floor',2,0,900],['upcut',1,0,200],['axe',1,100,900],['hook',2,150,500]]},
 archmage:{keep:[230,380],spd:85,gap:1.1,ph:2,pw:.8,col:'#b08aff',pn:['','Arcane overload!'],mv:[['bolts',1],['summon',1],['circles',1],['blink',1,0,170],['rain',2],['floor',2],['stars',1],['ray',1],['well',2]]},
 golem:{keep:[0,100],spd:40,gap:1.3,ph:2,pw:1.25,col:'#5ae8e0',melee:1,pn:['','The core ignites!'],mv:[['smash',1,0,150],['floor',1],['boulder',1,180,900],['roll',2,150,900],['spikes',2],['flare',2,0,280],['pillars',1],['rocks',2]]},
 necro:{keep:[220,380],spd:72,gap:1.1,ph:2,pw:.9,col:'#7dff9b',pn:['','The dead answer!'],mv:[['bolts',1],['summon',1],['circles',1],['blink',1,0,170],['spikes',2],['wraiths',2],['stars',2],['skulls',1],['cage',2]]},
 duelist:{keep:[0,70],spd:190,gap:.7,ph:2,pw:.85,col:'#ffffff',melee:1,pn:['','No more games.'],mv:[['combo',1,0,120],['dash',1,100,500],['circles',1],['fan',2,60,900],['vanish',2],['upcut',1,0,180],['feint',1,0,260],['riposte',2,0,200]]},
 champion:{keep:[0,85],spd:88,gap:.9,ph:3,pw:1.1,col:'#ff3a4a',melee:1,pn:['','The shield is cast aside!','Blood oath!'],mv:[['combo',1,0,130],['bash',1,90,420],['slam',1,0,260],['beam',2,120,900],['leap',2],['floor',3],['upcut',2,0,200],['whirl',1,0,240],['brand',3]]}};
/* the damage of a mini boss move: its base x the boss's power, +10% from his second phase, x MDM. MDM = 1.6: every mini boss attack hits 60% harder (touching one stays as it is) */
const MDM=1.6,dm=(o,b)=>b*MB[o.t].pw*(o.ph>1?1.1:1)*MDM;
/* the heaviest mini boss moves (a base damage of 20 or more: cleave, smash, floor, roll, leap, boulder, flare, well, cage, the feint's lunge, the riposte's answer, brand)
   take at least 25% of your health, more than touching one (15%) */
const MPC=.25;
/* the newer moves' sizes: a ray aims for RAYW s and holds still for the last 0.4 s of it, skulls fly at SKV, a bone wall stands BWH high (a jump clears it), the Champion's whirl reaches WHR */
const RAYW=1.2,SKV=170,BWH=64,WHR=100;
function rush(o,v,dur,d,cost,unb,rec,pc){o.s='run';o.vx=o.f*v;o.e=0;o.hitd=0;
 o.run=(o,dt)=>{o.e+=dt;const nx=o.x+o.vx*dt;o.x=clamp(nx,30,WW-30);
  if(rnd()<dt*30)fx.push({x:o.x-o.f*10,y:o.y-2,vx:-o.f*40,vy:-40,l:.3,c:'#c9a46b',s:5,rd:1});
  if(!o.hitd&&Math.abs(P.x-o.x)<34+10*o.sc&&Math.abs(P.y-o.y)<45){o.hitd=1;if(foeHit(o,d,cost,70+10*o.sc,{unb:unb?1:0,pc})===2){o.s='stagger';o.tm=2+frz();o.run=null;o.roll=0;return false}}
  if(nx!==o.x){shake=Math.max(shake,10);debris(o.x,o.y-20,'#999988',10);o.rt=rec+.5;return true}
  if(o.e>=dur){o.rt=rec;return true}return false}}
const MV={
 cleave:{wt:.7,tel:'w',go(o){o.af=.2;if(foeHit(o,dm(o,20),30,o.reach+12,{pc:MPC})===2){o.s='stagger';o.tm=1.8+frz();return}ring(o.x+o.f*50,o.y-4,60,'#ffffff');return 1}},
 smash:{wt:1,tel:'w',go(o){o.af=.25;shake=Math.max(shake,12);blast(clamp(o.x+o.f*70,10,WW-10),64,foeCol(o),o.y);debris(o.x+o.f*70,G,'#777777',12);if(foeHit(o,dm(o,26),40,o.reach+16,{pc:MPC})===2){o.s='stagger';o.tm=2.2+frz();return}return 1.3}},
 combo:{wt:.35,tel:'w',go(o){o.s='run';o.cb=o.t==='duelist'?(o.ph>1?4:3):(o.ph>1?3:2);o.e=0;
  o.run=(o,dt)=>{o.e-=dt;if(o.e>0)return false;if(o.cb<=0){o.rt=.9;return true}
   o.cb--;o.e=o.t==='duelist'?.22:.34;o.af=.14;o.x=clamp(o.x+o.f*22,30,WW-30);
   if(foeHit(o,dm(o,12),14,o.reach+10)===2){o.s='stagger';o.tm=1.6+frz();o.run=null}return false}}},
 slam:{wt:.9,tel:'r',pre(o){mkZone(o.x,150,.9,dm(o,18),foeCol(o))},go(o){shake=Math.max(shake,14);debris(o.x,o.y,'#887766',14);wave(o.x,300,dm(o,14),foeCol(o));wave(o.x,-300,dm(o,14),foeCol(o));return 1.2}},
 floor:{wt:1.3,tel:'r',pre(o){mkZone(WW/2,WW,1.3,dm(o,20),foeCol(o),MPC);hintOnce('floor','The whole ground is about to erupt! Be in the air when it does')},go(o){shake=Math.max(shake,18);return 1.2}},
 charge:{wt:.6,tel:'w',go(o){rush(o,520,.8,dm(o,18),30,0,1)}},
 roll:{wt:.8,tel:'r',go(o){o.roll=1;rush(o,460,1.4,dm(o,24),0,1,1.1,MPC)}},
 bash:{wt:.45,tel:'w',go(o){rush(o,480,.45,dm(o,16),26,0,.9)}},
 dash:{wt:.4,tel:'w',go(o){rush(o,660,.4,dm(o,16),24,0,.8)}},
 leap:{wt:.5,tel:'r',go(o){const tx=clamp(P.x,60,WW-60),ft=2*760/1500;o.vy=-760;o.on=false;o.vx=clamp((tx-o.x)/ft,-520,520);mkZone(clamp(o.x+o.vx*ft,30,WW-30),125,ft,dm(o,22),foeCol(o),MPC);o.s='run';o.e=0;
  o.run=(o,dt)=>{o.e+=dt;o.x=clamp(o.x+o.vx*dt,30,WW-30);if(o.on&&o.e>.2){shake=Math.max(shake,16);debris(o.x,o.y,'#887766',16);o.rt=1.1;return true}return false}}},
 bolts:{wt:.7,tel:'w',go(o){const n=o.ph>1?5:3;for(let i=0;i<n;i++)shoot(o,'bolt',dm(o,11),330,(i-(n-1)/2)*.16,MB[o.t].col);return .9}},
 fan:{wt:.45,tel:'w',go(o){for(let i=0;i<5;i++)shoot(o,'knife',dm(o,9),470,(i-2)*.17);return .8}},
 beam:{wt:.7,tel:'r',go(o){o.af=.2;wave(o.x+o.f*30,o.f*380,dm(o,15),foeCol(o));after(.35,()=>{if(!o.dead)wave(o.x+o.f*30,o.f*380,dm(o,15),foeCol(o))});return 1.1}},
 summon:{wt:1,tel:'s',go(o){const t=o.t==='necro'?(o.ph>1?'skeleton':'zombie'):'soldier';
  for(const s of [-1,1]){const x=clamp(o.x+s*80,40,WW-40);enemies.push(mk(t,x,G,{boss:1,sm:o,tm:.8}));spark(x,G-20,MB[o.t].col,18);blasts.push({x,y:G,r:40,c:MB[o.t].col,l:.5,m:.5,dl:0})}return 1.2}},
 wraiths:{wt:1,tel:'s',go(o){for(const s of [-1,1]){const x=clamp(o.x+s*120,40,WW-40);enemies.push(mk('wraith',x,G-140,{boss:1,sm:o}));spark(x,G-140,'#99aadd',18)}return 1.2}},
 circles:{wt:1.1,tel:'r',pre(o){const n=o.ph>1?5:3;for(let i=0;i<n;i++)mkZone(clamp(P.x+(i-(n-1)/2)*120,40,WW-40),62,1+i*.12,dm(o,15),foeCol(o));hintOnce('circ','Glowing circles! Step out of them, or be in the air when they burst')},go(){return .5}},
 rain:{wt:.6,tel:'r',go(o){for(let i=0;i<7;i++)eshots.push({kind:'drop',x:clamp(P.x+(rnd()-.5)*460,30,WW-30),y:-30-i*90,vx:0,vy:460,d:dm(o,14),c:MB[o.t].col});return 1.3}},
 spikes:{wt:.7,tel:'r',go(o){for(let i=1;i<=9;i++){const x=o.x+o.f*i*88;if(x>20&&x<WW-20)mkZone(x,48,.5+i*.13,dm(o,15),foeCol(o))}return 1.4}},
 boulder:{wt:.8,tel:'w',go(o){lob(o,'boulder',dm(o,20),MPC);return 1.1}},
 blink:{wt:.25,tel:'s',go(o){spark(o.x,o.y-30,MB[o.t].col,20);blasts.push({x:o.x,y:o.y,r:34,c:MB[o.t].col,l:.4,m:.4,dl:0});o.x=P.x<WW/2?WW-110-rnd()*200:110+rnd()*200;spark(o.x,o.y-30,MB[o.t].col,20);blasts.push({x:o.x,y:o.y,r:44,c:MB[o.t].col,l:.45,m:.45,dl:0});return .3}},
 vanish:{wt:.3,tel:'s',go(o){o.s='run';o.inv=1;o.e=0;o.stg=0;spark(o.x,o.y-30,'#ffffff',14);
  o.run=(o,dt)=>{o.e+=dt;
   if(!o.stg&&o.e>.45){o.stg=1;o.x=clamp(P.x-P.f*70,30,WW-30);o.f=P.x>o.x?1:-1;o.inv=0;spark(o.x,o.y-30,'#ffffff',14)}
   if(o.stg===1&&o.e>.75){o.stg=2;o.af=.15;if(foeHit(o,dm(o,18),20,o.reach+12)===2){o.s='stagger';o.tm=2+frz();o.run=null;return false}}
   if(o.e>1){o.rt=.9;return true}return false}}},
 shatter:{wt:.8,tel:'r',pre(o){o.tp=PL.find(p=>!p.dead&&Math.abs(p.y-P.y)<3&&P.x>p.x-8&&P.x<p.x+p.w+8)||null;if(o.tp)o.tp.warn=.8;hintOnce('shat','Your platform is about to shatter!')},
  go(o){const p=o.tp;if(p&&!p.dead){const onIt=P.on&&Math.abs(p.y-P.y)<3&&P.x>p.x-8&&P.x<p.x+p.w+8;breakPlat(p,7);shake=Math.max(shake,12);if(onIt)hurtP(dm(o,10))}return .8}},
 /* --- two more moves for each mini boss, his own: the Warlord's axe and hook, the Archmage's ray and well, the Golem's pillars and rockslide,
    the Necromancer's skulls and bone cage, the Duelist's feint and riposte, the Champion's whirl and blood brand. Their projectiles are in MSK --- */
 /* Warlord: hurls his axe at chest height; it spins out, turns and flies back to his hand. Jump over it, block or parry it, both ways */
 axe:{wt:.6,tel:'w',go(o){o.af=.2;eshots.push({kind:'axe',x:o.x+o.f*24,y:G-34,vx:o.f*430,vy:0,d:dm(o,16),boom:1.2,own:o,c:MB[o.t].col});return 1.3}},
 /* Warlord: throws a hook on a chain straight at you; if it catches you it drags you to his feet. Jump over it, block or parry it */
 hook:{wt:.7,tel:'w',go(o){o.af=.2;eshots.push({kind:'hook',x:o.x+o.f*24,y:G-30,x0:o.x,vx:o.f*640,vy:0,dir:o.f,d:dm(o,12),own:o,c:MB[o.t].col});return 1.1}},
 /* Archmage: a thin line from a rune high above her head follows you, then holds still and turns red, then a ray fires down along it. Step off the line once it holds still, or jump */
 ray:{wt:.5,tel:'r',go(o){eshots.push({kind:'ray',x:o.x,y:o.y-150,vx:0,vy:0,w:RAYW,an:0,d:dm(o,18),c:MB[o.t].col});hintOnce('ray','A ray is aiming at you! Step off the line when it turns red');return 1.4}},
 /* Archmage: a well opens under you and drags you towards its middle (110 a second, slower than you walk), then caves in after 1.5 s. Walk out of it, or be in the air when it caves in */
 well:{wt:.6,tel:'r',go(o){mkZone(clamp(P.x,60,WW-60),85,1.5,dm(o,20),foeCol(o),MPC);const z=zones[zones.length-1];o.s='run';o.e=0;hintOnce('well','A well drags you in! Walk out of it, or jump when it caves in');
  o.run=(o,dt)=>{o.e+=dt;if(!cut&&Math.abs(P.x-z.x)<z.r*1.6)P.x+=sgn(z.x-P.x)*Math.min(110*dt,Math.abs(z.x-P.x));
   if(rnd()<dt*30){const an=rnd()*TAU;fx.push({x:z.x+Math.cos(an)*z.r,y:G-4-rnd()*30,vx:-Math.cos(an)*z.r*1.6,vy:-20,l:.5,c:z.c,s:3,rd:1,gl:1,nog:1})}
   if(o.e>=1.5){o.rt=.7;return true}return false}}},
 /* Golem: stone pillars burst from the floor one after another (four, five in his second phase), each where you stand when it is called. Keep moving */
 pillars:{wt:.8,tel:'r',go(o){o.af=.25;shake=Math.max(shake,10);o.s='run';o.e=0;o.pn=o.ph>1?5:4;
  o.run=(o,dt)=>{o.e-=dt;if(o.e>0)return false;if(o.pn<=0){o.rt=1;return true}o.pn--;o.e=.4;mkZone(clamp(P.x,30,WW-30),42,.8,dm(o,16),foeCol(o));debris(o.x,G,'#777777',5);return false}}},
 /* Golem: stamps, and two boulders shake loose at the edges of your view, then roll along the floor towards him. Jump over them */
 rocks:{wt:.9,tel:'r',pre(o){hintOnce('rock','Boulders roll in from both sides! Jump over them')},go(o){o.af=.25;shake=Math.max(shake,14);debris(o.x,G,'#777777',14);const c0=clamp(P.x-W/2,0,Math.max(0,WW-W));
  for(const x of [c0+26,c0+W-26])eshots.push({kind:'rock',x:clamp(x,26,WW-26),y:G-16,vx:0,vy:0,w:.7,tx:o.x,d:dm(o,18),c:MB[o.t].col});return 1.4}},
 /* Necromancer: wailing skulls (three, four in his second phase) rise and chase you for 3 s, turning slowly. Outrun them, block or parry them (they follow a jump) */
 skulls:{wt:.7,tel:'w',go(o){const n=o.ph>1?4:3;for(let i=0;i<n;i++){const an=-PI/2+(i-(n-1)/2)*.6;eshots.push({kind:'skull',x:o.x+o.f*10,y:o.y-56,vx:Math.cos(an)*SKV,vy:Math.sin(an)*SKV,d:dm(o,10),l:3,c:MB[o.t].col})}
  hintOnce('skull','Skulls chase you! Outrun them, block or parry them');return 1.2}},
 /* Necromancer: bone walls rise on the rim of a red circle around you 0.8 s later, and the floor inside erupts 1.6 s after the call. A wall keeps you on your side of it:
    inside the circle it pens you in, outside it keeps you out (a jump clears it). Get out before the walls rise, or be in the air when it erupts */
 cage:{wt:.6,tel:'r',go(o){const x=clamp(P.x,160,WW-160);for(const s of [-1,1])eshots.push({kind:'bwall',x:x+s*110,y:G-30,vx:0,vy:0,w:.8,l:1.9,c:MB[o.t].col});mkZone(x,110,1.6,dm(o,20),foeCol(o),MPC);
  hintOnce('cage','Bone walls rise around you! Get out, or jump when the floor erupts');return 1.4}},
 /* Duelist: winds up as if to thrust, hops back instead (the feint), winds up again and lunges far across the floor. Parry or block the lunge, or jump over it */
 feint:{wt:.5,tel:'w',go(o){o.s='run';o.e=0;o.vx=-o.f*330;
  o.run=(o,dt)=>{o.e+=dt;o.x=clamp(o.x+o.vx*dt,30,WW-30);if(o.e<.24)return false;o.f=P.x>o.x?1:-1;o.s='wind';o.mv=MV.lunge;o.tm=MV.lunge.wt;o.tel='w';return false}}},
 lunge:{wt:.45,tel:'w',go(o){rush(o,760,.42,dm(o,20),26,0,.9,MPC)}},   /* the second half of the feint, never picked on its own */
 /* Duelist: holds a guard stance. Strike him while he holds it (a blow, not a bleed or a burn: a blow sets o.hf afresh) and 0.5 s later he answers with a fast lunge (parry it, block it or jump it: even after the slowest heavy blow you have more than 0.1 s to raise your shield); leave him be and nothing happens */
 riposte:{wt:1.3,tel:'s',pre(o){o.rh=o.hp;o.rhf=o.hf||0;hintOnce('ripo','A riposte stance! Hit him now and he strikes back at once')},
  hold(o){const hf=o.hf||0;if(hf>o.rhf&&o.hp<o.rh){o.mv=MV.ripcut;o.tm=MV.ripcut.wt;o.tel='w';spark(o.x,o.y-40,'#ffffff',12)}o.rhf=hf},go(){return .5}},
 ripcut:{wt:.5,tel:'w',go(o){o.f=P.x>o.x?1:-1;rush(o,720,.34,dm(o,22),26,0,.9,MPC)}},   /* the riposte's answer, never picked on its own */
 /* Champion: whirls with his blade held out for 1.4 s, edging towards you, and cuts all around him every 0.35 s, up to 50 above the floor. It cannot be parried or blocked: keep out of the circle, or jump over him */
 whirl:{wt:.8,tel:'r',pre(o){mkZone(o.x,WHR,o.tm,dm(o,12),foeCol(o))},go(o){o.s='run';o.e=0;o.sp=.35;eshots.push({kind:'whirl',x:o.x,y:o.y-30,vx:0,vy:0,own:o,c:MB[o.t].col});
  o.run=(o,dt)=>{o.e+=dt;o.sp-=dt;o.x=clamp(o.x+sgn(P.x-o.x)*70*dt,30,WW-30);o.af=.15;
   if(o.sp<=0){o.sp=.35;ring(o.x,o.y-20,WHR,foeCol(o));spark(o.x,o.y-30,foeCol(o),6);if(Math.abs(P.x-o.x)<WHR&&P.y>o.y-50)hurtP(dm(o,12))}
   if(o.e>=1.4){o.rt=1;return true}return false}}},
 /* Champion: a blood brand follows you for 1 s, then holds still for 0.6 s, then bursts on the ground and in the air alike. Step out of it once it holds still */
 brand:{wt:.5,tel:'r',go(o){const x=clamp(P.x,40,WW-40),c=foeCol(o);mkZone(x,64,1.6,dm(o,22),c,MPC);const z0=zones[zones.length-1];mkAir(x,64,1.6,dm(o,22),c,MPC);const z1=zones[zones.length-1];
  o.s='run';o.e=0;hintOnce('brand','A blood brand follows you! Step out of it when it stops');
  o.run=(o,dt)=>{o.e+=dt;if(o.e<1)z0.x=z1.x=clamp(z0.x+clamp(P.x-z0.x,-240*dt,240*dt),40,WW-40);if(o.e>=1.6){o.rt=.8;return true}return false}}},
 /* --- attacks into the air (air:1): a cut up in front of the boss, a flare around a golem's core, bursts around the hero. They only hit a hero who is off the ground --- */
 upcut:{wt:.7,tel:'r',air:1,pre(o){o.tm=Math.max(o.tm,.7);   /* never shorter than a jump, also when a later phase speeds the boss up */
  mkAir(clamp(o.x+o.f*60,50,WW-50),86,o.tm,dm(o,18),foeCol(o));hintOnce('air',AIRH)},go(o){o.af=.22;shake=Math.max(shake,8);return 1}},
 flare:{wt:1,tel:'r',air:1,pre(o){mkAir(o.x,122,o.tm,dm(o,22),foeCol(o),MPC);hintOnce('air',AIRH)},go(o){shake=Math.max(shake,14);return 1.2}},
 stars:{wt:1.1,tel:'r',air:1,pre(o){const n=o.ph>1?5:3;for(let i=0;i<n;i++)mkAir(clamp(P.x+(i-(n-1)/2)*124,50,WW-50),58,o.tm+i*.12,dm(o,15),foeCol(o));hintOnce('air',AIRH)},go(){return .5}}};
/* the mini bosses' own projectiles: up(a,dt) runs each frame after the usual flight (true keeps it, false ends it, nothing lets the usual hit go on), dr(a,c) draws it */
const MSK={
 axe:{up(a){if(a.back&&!a.own.dead&&Math.abs(a.x-a.own.x)<30)return false},   /* back in his hand */
  dr(a,c){halo(a.x,a.y,22,c,.6);g.save();g.translate(a.x,a.y);g.rotate(a.rot*1.5);g.strokeStyle='#5a3a1e';g.lineWidth=3.2;g.lineCap='round';g.beginPath();g.moveTo(-14,0);g.lineTo(12,0);g.stroke();
   g.fillStyle=lg(4,-14,4,14,'#eef2f6','#8a96a4');g.strokeStyle='#14181c';g.lineWidth=1.2;g.beginPath();g.moveTo(6,-3);g.quadraticCurveTo(12,-15,20,-14);g.quadraticCurveTo(15,0,20,14);g.quadraticCurveTo(12,15,6,3);g.closePath();g.fill();g.stroke();g.restore()}},
 /* out to 480 away, then back; a hero it catches is dragged along to 48 in front of him */
 hook:{up(a,dt){const o=a.own;if(o.dead)return false;
   if(!a.back){if(Math.abs(a.x-a.x0)>480||a.x<20||a.x>WW-20){a.back=1;a.vx=-a.vx}
    else if(P.hurt<=0&&!cut&&Math.abs(a.x-P.x)<16&&Math.abs(a.y-(P.y-26))<30){
     if(P.blk&&P.bt<=pwin())parryFx(a.x,a.y);else if(P.blk){P.st=Math.max(0,P.st-10*sm());spark(a.x,a.y,'#8fdcff',6)}else if(ducks())return true;else{hurtP(a.d);a.pull=P.hurt>0}
     a.back=1;a.vx=-a.vx}
    return true}
   if(a.pull&&!cut)P.x=clamp(a.x,30,WW-30);
   return(a.x-o.x)*sgn(a.vx)<-48},
  dr(a,c){const o=a.own,hx=o.x+a.dir*18,hy=o.y-30*(o.sc||1);g.strokeStyle='#9aa0a8';g.lineWidth=2.6;g.setLineDash([5,3]);g.beginPath();g.moveTo(hx,hy);g.lineTo(a.x,a.y);g.stroke();g.setLineDash([]);
   halo(a.x,a.y,16,c,.6);g.save();g.translate(a.x,a.y);g.scale(a.dir,1);g.strokeStyle='#e0e6ee';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-6,0);g.lineTo(5,0);g.arc(5,6,6,-PI/2,PI*.75);g.stroke();g.restore()}},
 /* aims at you while more than 0.4 s are left, then holds still; fires once, along the line down to the floor */
 ray:{up(a,dt){if(a.w>0){a.w-=dt;if(a.w>.4)a.an=Math.atan2(P.y-26-a.y,P.x-a.x);return true}
   if(!a.fi){a.fi=1;a.l=.25;const cs=Math.cos(a.an),sn=Math.sin(a.an),L=sn>.01?(G-a.y)/sn:1400,dx=P.x-a.x,dy=P.y-26-a.y,t=dx*cs+dy*sn;shake=Math.max(shake,8);spark(a.x,a.y,a.c,14);
    if(t>0&&t<L+20&&Math.abs(dy*cs-dx*sn)<22&&P.hurt<=0&&!cut)hurtP(a.d)}
   a.l-=dt;return a.l>0},
  dr(a,c){const cs=Math.cos(a.an),sn=Math.sin(a.an),L=sn>.01?Math.min(1400,(G-a.y)/sn):1400,ex=a.x+cs*L,ey=a.y+sn*L,ln=()=>{g.beginPath();g.moveTo(a.x,a.y);g.lineTo(ex,ey);g.stroke()};g.lineCap='round';
   if(!a.fi){const lk=a.w<=.4;g.strokeStyle=lk?hexA('#ff3830',.55+.4*Math.sin(T*40)):hexA(c,.5);g.lineWidth=lk?2.6:1.4;if(!lk){g.setLineDash([8,8]);g.lineDashOffset=-T*60}ln();g.setLineDash([]);g.lineDashOffset=0;halo(a.x,a.y,16+5*Math.sin(T*20),lk?'#ff3830':c,.9);return}
   const u=clamp(a.l/.25,0,1);g.save();g.globalCompositeOperation='lighter';g.strokeStyle=hexA(c,.55*u);g.lineWidth=28*u+2;ln();g.strokeStyle=hexA('#ffffff',.9*u);g.lineWidth=8*u+1;ln();g.restore();halo(a.x,a.y,40*u,c,u);halo(ex,ey,40*u,c,u)}},
 /* shakes loose for a moment with a red glow, then rolls at 320 to where the golem stood; it hits feet on the floor */
 rock:{up(a,dt){if(a.w>0){a.w-=dt;if(a.w<=0)a.vx=(a.tx>a.x?1:-1)*320;return true}
   if((a.tx-a.x)*a.vx<=0){debris(a.x,G,'#999988',10);spark(a.x,G-16,a.c,8);return false}
   if(P.hurt<=0&&!cut&&Math.abs(a.x-P.x)<24&&P.y>G-34)hurtP(a.d);
   if(rnd()<dt*20)debris(a.x,G,'#999988',1);return true},
  dr(a,c){const wt=a.w>0;if(wt)halo(a.x,a.y,34,'#ff3830',.45+.3*Math.sin(T*24));g.save();g.translate(a.x+(wt?(rnd()-.5)*3:0),a.y);g.rotate(wt?0:a.rot*2*sgn(a.vx));
   g.fillStyle=lg(-12,-12,12,12,'#b0b6be','#5c626a');g.strokeStyle='#14181c';g.lineWidth=1.4;g.beginPath();g.moveTo(-16,-4);g.lineTo(-8,-15);g.lineTo(8,-15);g.lineTo(16,-3);g.lineTo(11,13);g.lineTo(-9,14);g.closePath();g.fill();g.stroke();
   g.strokeStyle=hexA(c,.8);g.lineWidth=1.6;g.beginPath();g.moveTo(-6,-10);g.lineTo(1,-1);g.lineTo(-3,9);g.moveTo(1,-1);g.lineTo(9,2);g.stroke();g.restore()}},
 /* turns towards you at 1.7 a second, never into the floor; it hits, is parried or blocked like any shot */
 skull:{up(a,dt){a.l-=dt;if(a.l<=0){spark(a.x,a.y,a.c,8);return false}
   const an=Math.atan2(a.vy,a.vx);let d=Math.atan2(P.y-26-a.y,P.x-a.x)-an;d=Math.atan2(Math.sin(d),Math.cos(d));const na=an+clamp(d,-1.7*dt,1.7*dt);
   a.vx=Math.cos(na)*SKV;a.vy=Math.sin(na)*SKV;if(a.y>G-14)a.vy=Math.min(a.vy,0);if(rnd()<dt*20)fx.push({x:a.x,y:a.y,vx:-a.vx*.2,vy:-a.vy*.2,l:.35,c:a.c,s:3,rd:1,gl:1,nog:1})},
  dr(a,c){halo(a.x,a.y,20,c,.8);g.fillStyle='#e8f0e0';circ(a.x,a.y-1,7);g.fill();g.fillRect(a.x-4,a.y+3,8,4);g.fillStyle='#10201a';circ(a.x-2.6,a.y-1,2);g.fill();circ(a.x+2.6,a.y-1,2);g.fill();g.fillStyle=c;circ(a.x-2.6,a.y-1,1);g.fill();circ(a.x+2.6,a.y-1,1);g.fill()}},
 /* a bone wall: a warning line while it rises, then for l s it keeps you on your side of it (16 away) unless you are above it.
    The cage puts it on the rim of its circle, so a hero outside the circle is never pushed in; the cage's middle is kept 160 from the arena's ends so there is room outside it */
 bwall:{up(a,dt){if(a.w>0){a.w-=dt;if(a.w<=0){a.m=a.l;a.sd=P.x<a.x?-1:1;debris(a.x,G,'#e8f0e0',12);shake=Math.max(shake,6)}return true}
   a.l-=dt;if(P.y<=G-BWH)a.sd=P.x<a.x?-1:1;else if(!cut)P.x=a.sd<0?Math.min(P.x,a.x-16):Math.max(P.x,a.x+16);
   if(a.l<=0){debris(a.x,G,'#e8f0e0',10);return false}return true},
  dr(a,c){if(a.w>0){g.strokeStyle=hexA(c,.45+.4*Math.sin(T*20));g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(a.x,G);g.lineTo(a.x,G-BWH);g.stroke();g.setLineDash([]);pillar(a.x,G+2,26,BWH*(1-a.w/.8),c,.45);return}
   const h=BWH*Math.min(1,(a.m-a.l)/.12,a.l/.15);halo(a.x,G-h/2,30,c,.35);
   for(let i=0,y=0;y<h-6;i++,y+=9){g.fillStyle=i%2?'#d8e0cc':'#ece6d8';rr(a.x-8+(i%2?2:-1),G-y-8,15,7,3);g.fill()}
   if(h>20){g.fillStyle='#ece6d8';circ(a.x,G-h-2,6.5);g.fill();g.fillStyle='#10201a';circ(a.x-2.4,G-h-2,1.8);g.fill();circ(a.x+2.4,G-h-2,1.8);g.fill()}}},
 /* only a marker: the circle his whirl reaches, for as long as he whirls */
 whirl:{up(a){const o=a.own;if(o.dead||o.s!=='run')return false;a.x=o.x;return true},
  dr(a,c){g.strokeStyle=hexA(c,.5+.3*Math.sin(T*18));g.lineWidth=2.4;g.setLineDash([10,6]);g.lineDashOffset=-T*120;g.beginPath();g.ellipse(a.x,G+1,WHR,12,0,0,TAU);g.stroke();g.setLineDash([]);g.lineDashOffset=0;pillar(a.x,G+2,WHR*1.6,34,c,.25)}}};
function minions(o){return enemies.filter(e=>e.sm===o&&!e.dead).length}
function pickMove(o,ad){
 const M=MB[o.t];
 if(M.melee&&P.camp>2.2&&o.last!=='shatter'&&PL.some(p=>!p.dead&&Math.abs(p.y-P.y)<3&&P.x>p.x-8&&P.x<p.x+p.w+8))return'shatter';
 /* every move gets its turn: one he has not used in this round comes first, and a new round starts once he has used every move of his phase.
    A new phase starts a round with only its own new moves left (and any he has not used yet). Among the moves left, one that needs you further away or nearer than he likes to keep you (his keep) comes first while you are there. So each move shows up in a fight */
 const dk=o.dk=o.dk||{};if(M.mv.every(m=>m[1]>o.ph||dk[m[0]]))for(const k in dk)delete dk[k];
 const mu=o.mu=o.mu||{};if(o.dph!==o.ph){o.dph=o.ph;if(o.ph>1)for(const m of M.mv)dk[m[0]]=m[1]<o.ph&&!!mu[m[0]]}   /* a new phase opens with the moves it brings (and any he has never used) */
 const ok=(m,nr)=>m[1]<=o.ph&&m[0]!==o.last&&!((m[0]==='summon'||m[0]==='wraiths')&&minions(o)>=3)&&(nr||ad>=(m[2]||0))&&(nr&&m[0]==='blink'||ad<=(m[3]||9999));
 let c=M.mv.filter(m=>ok(m));
 /* when none of the moves left in this round can be used where you stand, one that wants you further away comes anyway (and blink, which works from anywhere),
    so you cannot hold them off by staying close or far */
 if(!c.some(m=>!dk[m[0]])){const n=M.mv.filter(m=>!dk[m[0]]&&ok(m,1));if(n.length)c=n}
 const fr=l=>{const f=l.filter(m=>!dk[m[0]]),r=f.filter(m=>(m[2]||0)>M.keep[1]||(m[3]||9999)<M.keep[0]);return r.length?r:f.length?f:l},one=l=>{const id=l[Math.floor(rnd()*l.length)][0];dk[id]=mu[id]=1;return id};
 /* a hero caught in mid-jump invites the attack into the air, more often than not */
 if(!P.on&&P.y<G-44&&rnd()<.6){const a=c.filter(m=>MV[m[0]].air);if(a.length)return one(fr(a))}
 return c.length?one(fr(c)):null}
function miniPhase(o){
 const M=MB[o.t];
 if(o.ph<M.ph&&o.hp<=o.mh*(1-o.ph/M.ph)){o.ph++;o.s='roar';o.tm=1.1;o.run=null;o.inv=0;o.roll=0;shake=14;flash=.3;ring(o.x,cy(o),180,M.col);ring(o.x,cy(o),100,'#ffffff');
  if(o.t==='champion'&&o.ph===2){o.noG=1;o.guard=0}
  if(Math.abs(P.x-o.x)<120)P.x=clamp(P.x+(P.x>o.x?1:-1)*70,30,WW-30);
  say(M.pn[o.ph-1],2.4)}}
function miniAI(o,dt,dx,ad,sl){
 const M=MB[o.t],fast=o.ph>1?.82:1;
 if(o.s==='roar'){o.tm-=dt;if(o.tm<=0){o.s='idle';o.tm=.5}return}
 if(o.s==='idle'){
  o.roll=0;
  if(ad>M.keep[1])o.x+=o.f*M.spd*sl*(o.ph>1?1.2:1)*dt;else if(ad<M.keep[0])o.x-=o.f*M.spd*sl*dt;
  o.x=clamp(o.x,30,WW-30);o.tm-=dt;
  if(o.tm<=0){const id=pickMove(o,ad);if(!id){o.tm=.25;return}
   const m=MV[id];o.last=id;o.mv=m;o.s='wind';o.tm=m.wt*fast;o.tel=m.tel;if(m.pre)m.pre(o)}}
 else if(o.s==='wind'){if(o.mv.hold)o.mv.hold(o,dt);o.tm-=dt;if(o.tm<=0){const r=o.mv.go(o);if(o.s==='wind'){o.s='rec';o.tm=(r||1)*fast}}}
 else if(o.s==='run'){if(o.run){const done=o.run(o,dt);if(done&&o.s==='run'){o.s='rec';o.tm=(o.rt||1)*fast;o.run=null;o.roll=0;o.ng=.5}}else{o.s='rec';o.tm=.5}}
 else{o.tm-=dt;if(o.tm<=0){o.s='idle';o.tm=M.gap*(o.ph>1?.7:1)}}}
/* ================= Count Carmine ================= */
function wind(){B.s='wind';B.f=P.x>B.x?1:-1;B.kind=(B.ph===3&&B.combo===0)?'final':'thrust';B.t=B.kind==='final'?.55:(B.ph===3?.24+rnd()*.08:.5)}
const BW=[null,
 {thrust:5,cast:1.5,tp:1.2,wave:1.2,floor:1,geyser:1,blades:1.2,smash:1.5,lance:1.1,stars:1.1,brand:1.2},
 {thrust:4,cast:1.2,tp:1,wave:1,floor:1.2,geyser:1.2,bats:1.2,dive:1.3,grab:1.2,blades:1,waltz:1.3,vortex:1.2,swarm:1.1,smash:1.6,lance:1.1,mirror:1.2,stars:1.1,cheq:1.1,brand:1.1,fleche:1.2,tide:.9},
 {thrust:4,cast:1,tp:1,wave:1,floor:1.2,geyser:1.2,bats:.8,dive:1.2,grab:1.2,rain:1.2,orbs:1.2,tide:1.2,blades:.9,waltz:1.4,vortex:1.3,swarm:1.3,smash:1.7,lance:1.1,mirror:1.2,nova:1.3,stars:1.2,cheq:1.2,brand:1.1,fleche:1.2,duel:1.3}];
const BRED='#ff2d55';
/* each new phase makes his attacks hit harder and reach further. Phase 1 (the Duel) is x1.
   BPD = damage: +20% behind the Blood Shield, +40% in the Eclipse. BPR = size of circles, reach of thrusts, size of crescents, orbs and lances: +15%, +30%.
   BDM: on top of that every attack of his hits 60% harder, in every phase (the numbers in his moves are from before) */
const BPD=[1,1,1.2,1.4],BDM=1.6,BPR=[1,1,1.15,1.3],bd=d=>d*BPD[B.ph]*BDM,br=r=>r*BPR[B.ph];
/* his heaviest moves (a base damage of 20 or more: the final thrust, the dive, the vortex, the floor, the jump smash, the bat tide, the purple lunge,
   the Blood Brand, the Flèche and the walls of the Circle of Blood) take at least this share of your health, so a very tough hero still has to respect them:
   30%, 35%, 40% in his three phases, 10 points more than touching him (touchPc: 20%, 25%, 30%) */
const bpc=()=>[0,.3,.35,.4][B.ph]||.3;
/* Jump Smash: he leaps at where you stand and bursts the ground. One in the Duel, three in a row behind the Blood Shield, five in the Eclipse */
function smashJump(){B.s='sm2';B.u=0;B.sx0=B.x;B.tx=clamp(P.x,50,WW-50);B.ft=[0,.62,.54,.46][B.ph];B.svx=0;B.svy=0;B.base=G-34;mkZone(B.tx,br(120),B.ft,bd(20),BRED,bpc());B.smz=zones[zones.length-1]}
function bossPick(){
 const nb=enemies.filter(e=>e.t==='bat'&&!e.dead).length;
 let tb=Object.assign({},BW[B.ph]);
 if(P.camp>1.5)tb={sky:3,cast:1.5,bats:1,lance:1.6,stars:1.6,tide:B.ph>1?2:0,orbs:B.ph>2?1:0};
 /* his answers to a hero in mid-jump. Platforms in his hall break the moment you land, so the table above hardly ever comes up there:
    without this Sky Blink would never be seen, and the Rising Crescent (also cut at a jump beside him when he means to thrust) only seldom */
 if(!P.on){tb.sky=2;if(Math.abs(P.x-B.x)<150&&P.y<G-50)tb.rise=1.5}
 if(nb>=3)delete tb.bats;
 if(B.last&&B.last!=='thrust')delete tb[B.last];
 let sum=0;for(const k in tb)sum+=tb[k];
 let r=rnd()*sum;for(const k in tb){r-=tb[k];if(r<=0)return k}
 return'thrust'}
function bossStart(a,dx){
 B.last=a;
 if(a==='bats'){B.s='bats';B.t=.9;for(let i=0;i<3;i++)enemies.push(mk('bat',B.x,B.y-24,{d:i*.45,boss:1,dm:bd(7)}))}
 else if(a==='cast'){B.s='cast';B.t=.7;B.f=dx>0?1:-1}
 else if(a==='wave'){B.s='wave';B.t=.8;B.f=dx>0?1:-1}
 else if(a==='floor'){B.s='floor';B.t=1.2;B.f=dx>0?1:-1;mkZone(WW/2,WW,1.2,bd(22),BRED,bpc());hintOnce('floor','The whole floor is about to erupt! Be in the air when it does')}
 else if(a==='dive'){B.s='dive1';B.t=.6}
 else if(a==='orbs'){B.s='orbs';B.t=1.5;const n=B.ph>2?5:4;for(let i=0;i<n;i++)eshots.push({kind:'orb',x:B.x,y:B.y,vx:0,vy:0,dl:.7+i*.3,an:i*TAU/n,d:bd(14),sz:BPR[B.ph]})}
 else if(a==='tp'||a==='sky'){B.s='tp';B.t=a==='sky'?.45:.5;B.sky=a==='sky'?1:0;spark(B.x,B.y-20,'#ff3b5c',16)}
 else if(a==='rain'){B.s='rain';B.t=1.4;for(let i=0;i<7;i++)eshots.push({kind:'drop',x:clamp(P.x+(rnd()-.5)*360,30,WW-30),y:-30-i*100,vx:0,vy:480,d:bd(13),c:'#ff3b5c',zr:br(70)})}
 else if(a==='geyser'){B.s='geyser';B.t=1.7;const dir=B.x<WW/2?1:-1;for(let i=0;i<9;i++)mkZone(dir>0?45+i*90:WW-45-i*90,br(52),.7+i*.14,bd(18),BRED);hintOnce('gey','Blood geysers! Jump as they pass')}
 else if(a==='grab'){B.s='grab1';B.t=.7;B.f=dx>0?1:-1;hintOnce('grab','Purple lunge cannot be blocked: dash or jump away')}
 else if(a==='tide'){B.s='tide';B.t=1.2;zones.push({tide:1,x:WW/2,r:WW,t:1.2,m:1.2,d:bd(20),c:'#ff2828',pc:bpc()});say('Bat tide! Drop to the ground',2)}
 /* Returning Crescents: two blades fly out along the ground and come back to him */
 else if(a==='blades'){B.s='blades';B.t=.55;B.f=dx>0?1:-1;hintOnce('blades','His blades come back: dodge or parry them twice')}
 /* Velvet Waltz: three quick thrusts, each from the other side */
 else if(a==='waltz'){B.s='tp';B.t=.35;B.sky=0;B.wz=3;spark(B.x,B.y-20,'#ff3b5c',16);hintOnce('waltz','Velvet Waltz: three fast thrusts from both sides. Parry each one')}
 /* Crimson Vortex: drags you towards him, then bursts */
 else if(a==='vortex'){B.s='vortex';B.t=1.5;hintOnce('vortex','The vortex drags you in: get away before it bursts')}
 /* Bat Swarm: he becomes a swarm that sweeps along the floor and back */
 else if(a==='swarm'){B.s='swarm1';B.t=.6;B.f=dx>0?1:-1;hintOnce('swarm','He becomes a swarm of bats: jump over it, there and back')}
 else if(a==='smash'){B.s='sm1';B.t=[0,.55,.45,.36][B.ph];B.sn=[0,1,3,5][B.ph];B.f=dx>0?1:-1;hintOnce('smash','Jump Smash! Leave the circle, or be in the air when he lands')}
 /* Blood Lances: spears of blood form above him and fly, one after another, at where you stand */
 else if(a==='lance'){B.s='lance';B.f=dx>0?1:-1;const n=2+B.ph;B.t=.9+n*.2;for(let i=0;i<n;i++){const k=i-(n-1)/2;eshots.push({kind:'lance',x:B.x+k*26,y:B.y-62+Math.abs(k)*8,vx:0,vy:0,dl:.6+i*.2,ox:k*26,oy:-62+Math.abs(k)*8,d:bd(13),aim:0,sz:BPR[B.ph]})}hintOnce('lance','Blood lances! Each flies at where you stand when it is loosed: keep moving')}
 /* Mirror Duel: phantoms of him charge across the floor from both sides */
 else if(a==='mirror'){B.s='mirror';B.f=dx>0?1:-1;const b0=B,n=B.ph>2?3:2;B.t=.7+n*.42;for(let i=0;i<n;i++)after(.6+i*.42,()=>{if(B!==b0||B.s==='dying'||mode!=='play')return;const sd=i%2?-1:1;eshots.push({kind:'clone',x:sd>0?16:WW-16,y:G-30,vx:sd*560,vy:0,d:bd(16)});spark(sd>0?20:WW-20,G-30,BRED,12)});hintOnce('mirror','Mirror Duel! His phantoms charge along the floor: jump over them or parry')}
 /* Crimson Stars: bursts up in the air around the hero. Rising Crescent: a cut up into the air in front of him, his answer to a hero who jumps at him.
    Red Chequer: bursts on the floor and in the air side by side across the hall, then the other way round. Which side starts is left to chance, so it has to be read.
    It ends on the round that is answered by a jump: a hero who lands on a platform after it is not caught by another burst in the air */
 else if(a==='stars'){B.s='stars';B.f=dx>0?1:-1;const n=2+B.ph;B.t=1+n*.12;for(let i=0;i<n;i++)mkAir(clamp(P.x+(i-(n-1)/2)*116,50,WW-50),br(56),1+i*.12,bd(15),BRED);hintOnce('air',AIRH)}
 else if(a==='rise'){B.s='rise';B.t=.7;B.f=dx>0?1:-1;   /* the warning lasts as long as a jump in every phase: a hero already in the air can simply come down */
  mkAir(clamp(B.x+B.f*56,60,WW-60),br(84),B.t,bd(18),BRED);hintOnce('air',AIRH)}
 else if(a==='cheq'){B.s='cheq';B.f=dx>0?1:-1;B.cq=0;B.cp=rnd()<.5?1:0;B.t=0;hintOnce('cheq','Red Chequer! Stand under the bursts in the air and jump the ones on the floor. Then they swap')}
 /* Blood Nova: he rises and looses two rings of orbs */
 else if(a==='nova'){B.s='nova1';B.t=.8;spark(B.x,B.y-20,'#ff3b5c',16);hintOnce('nova','Blood Nova! Slip between the orbs')}
 /* Blood Brand: purple marks on the floor follow you, one in the Duel, two behind the Blood Shield, three in the Eclipse, each 0.45 s after the one before.
    Each holds still for 0.75 s, then erupts as a pillar of blood up the whole hall. No block, no parry and a jump does not help: step out once it holds still */
 else if(a==='brand'){B.s='brand';B.f=dx>0?1:-1;const n=B.ph;B.t=.9+(n-1)*.45;for(let i=0;i<n;i++)eshots.push({kind:'brand',x:P.x,y:G,vx:0,vy:0,fol:.9+i*.45,fix:.75,fm:.75,r:br(40),d:bd(20),pc:bpc()});
  spark(B.x,B.y-60,TELC.s,14);hintOnce('brand','Blood Brand! A jump will not help: step out of the purple mark once it holds still')}
 /* Flèche: he blinks to the far end of the hall and salutes for 1 s while the line of his lunge follows you, then the line holds still for 0.45 s and he
    crosses the hall along it. Parry it to daze him (and break the Blood Shield, as a parried thrust does), block it, or jump over him as he comes. From the Blood Shield on; in the Eclipse he blinks back to the far end and does it a second time */
 else if(a==='fleche'){spark(B.x,B.y-20,'#ff3b5c',16);B.x=P.x<WW/2?WW-60:60;B.base=G-34;B.y=B.base;B.f=P.x>B.x?1:-1;B.s='fl1';B.t=1;B.fn=B.ph>2?2:1;B.ax=P.x;B.ay=P.y-34;spark(B.x,B.y-20,TELC.w,16);
  hintOnce('fleche','Flèche! Parry, block, or jump over him as he lunges along the line')}
 /* Circle of Blood (the Eclipse only): red lines mark two walls 180 to either side of you; after 0.8 s they rise, he steps in beside you and duels you
    with a flurry and the golden finisher. The walls stand 2.6 s; touching one hurts and throws you back. A wall that would stand within 70 of the edge of the hall is left out,
    so beside a wall there is always room to stand out of its reach */
 else if(a==='duel'){B.s='duel';B.t=.8;B.f=dx>0?1:-1;const l=P.x-180,r=P.x+180;B.cg={l:l<70?-99:l,r:r>WW-70?WW+99:r,w:.8,wm:.8,t:2.6,d:bd(20),pc:bpc()};
  hintOnce('duel','Circle of Blood! Keep off the walls and parry his golden finisher')}}
function upB(dt){
 if(B.hf>0)B.hf-=dt;if(B.ch>0)B.ch-=dt;
 if(B.s==='dying'){B.t-=dt;if(rnd()<dt*14){spark(B.x+(rnd()-.5)*60,B.y+(rnd()-.5)*70,'#ff3b5c',10);shake=Math.max(shake,6)}if(B.t<=0){mode='win';fx=[]}return}
 dots(B,dt);if(B.s==='dying')return;
 const s0=B.s;
 /* knocked out of a jump smash: the circle he was aiming at fades with him */
 if(B.smz&&s0!=='sm2'){if(!B.smz.done)zones=zones.filter(z=>z!==B.smz);B.smz=null}
 /* Circle of Blood: the walls rise after B.cg.w and stand B.cg.t seconds. Touching one hurts and throws you back to the side you came from */
 if(B.cg){const c=B.cg;if(c.w>0)c.w-=dt;else if((c.t-=dt)<=0)B.cg=null;
  else for(const x of [c.l,c.r])if(Math.abs(P.x-x)<16&&P.hurt<=0&&!cut&&mode==='play'){const sd=P.x>x?1:P.x<x?-1:(x===c.l?1:-1);hurtP(c.d,c.pc);if(!P.hk)P.x=clamp(x+sd*36,30,WW-30);spark(x,P.y-30,BRED,14)}}
 if(!(s0==='tp'||s0==='dive1'||s0==='dive2'||s0==='dive3'||s0==='sm2'||s0==='fl1'||s0==='fl2'))B.y=B.base+Math.sin(T*3)*(s0==='sm1'||s0==='sm3'?1.5:6);
 const dx=P.x-B.x,ad=Math.abs(dx),sp=[0,150,188,232][B.ph]*(B.ch>0?.6:1);
 B.x=clamp(B.x,40,WW-40);
 if(s0==='intro'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=.5;say('The Duel: parry his thrusts, then strike',3)}return}
 if(s0==='trans'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=.8}return}
 if(B.ph===2&&B.guard===0&&s0!=='stagger'){B.sb-=dt;if(B.sb<=0){B.guard=1;say('The blood shield reforms',1.2)}}
 if(s0==='idle'){
  if(B.base!==G-34){spark(B.x,B.y,'#ff3b5c',12);B.base=G-34}
  B.f=dx>0?1:-1;
  if(ad>105)B.x+=B.f*sp*dt;else if(ad<70)B.x-=B.f*sp*.6*dt;
  B.t-=dt;
  if(B.t<=0){B.wz=0;const a=bossPick();
   if(a==='thrust'){if(ad<150){if(Math.abs(P.y-G)<50){B.last=a;B.combo=B.ph===3?3:(B.ph===2?(rnd()<.5?2:1):(rnd()<.4?1:0));wind()}else if(!P.on&&B.last!=='rise'&&rnd()<.5)bossStart('rise',dx);else B.t=.2}}   /* the hero is in mid-jump beside him: half the time he cuts upwards */
   else bossStart(a,dx)}}
 else if(s0==='wind'){B.t-=dt;if(B.t<=0){B.s='strike';B.t=.12;
   const fin=B.kind==='final';
   if(foeHit(B,bd(fin?27:17),fin?36:(B.ph===3?14:22),br(125),fin?{pc:bpc()}:null)===2){B.s='stagger';B.t=(fin?2.2:1.4)+frz();B.combo=0;B.wz=0;if(B.guard){B.guard=0;B.sb=6}}}}
 else if(s0==='strike'){B.x+=B.f*(B.kind==='final'?560:480)*dt;B.t-=dt;
  if(B.t<=0){B.ng=.4;if(B.combo>0){B.combo--;wind()}else if(B.wz>1){B.wz--;B.s='tp';B.t=.24;B.sky=0;spark(B.x,B.y-20,'#ff3b5c',14)}else{B.wz=0;B.s='recover';B.t=B.ph===3?1.1:.9}}}
 else if(s0==='cast'){B.t-=dt;if(B.t<=0){const n=B.ph+1;for(let i=0;i<n;i++)shoot(B,'cres',bd(15),320+i*50,(i-(n-1)/2)*.2);B.s='recover';B.t=.8}}
 else if(s0==='tp'){B.t-=dt;if(B.t<=0){
   if(B.sky){B.x=clamp(P.x-P.f*90,40,WW-40);B.base=Math.min(G-34,P.y-34)}else B.x=clamp(P.x-(B.wz?(B.wz%2?1:-1):P.f)*100,40,WW-40);
   B.y=B.base;B.f=P.x>B.x?1:-1;spark(B.x,B.y-20,'#ff3b5c',16);B.combo=0;wind();if(B.wz)B.t=Math.min(B.t,.34)}}
 else if(s0==='wave'){B.t-=dt;if(B.t<=0){shake=Math.max(shake,12);blasts.push({x:B.x,y:G,r:60,c:BRED,l:.45,m:.45,dl:0});wave(B.x,340,bd(15),BRED);wave(B.x,-340,bd(15),BRED);B.s='recover';B.t=.8}}
 else if(s0==='dive1'){B.t-=dt;B.y=Math.max(60,B.y-420*dt);if(B.t<=0){B.s='dive2';B.t=.6;B.dx=clamp(P.x,40,WW-40)}}
 else if(s0==='dive2'){B.t-=dt;B.x+=(B.dx-B.x)*Math.min(1,dt*6);B.y=60+Math.sin(T*30)*3;if(B.t<=0){B.s='dive3';B.x=B.dx}}
 else if(s0==='dive3'){B.y+=1300*dt;if(B.y>=G-34){B.y=G-34;B.f=P.x>B.x?1:-1;shake=Math.max(shake,16);spark(B.x,G,'#ff3b5c',26);zones.push({x:B.x,r:br(110),t:0,m:1,d:bd(24),c:BRED,pc:bpc()});B.s='recover';B.t=1.3;B.ng=.6}}
 else if(s0==='floor'){B.t-=dt;if(B.t<=0){shake=Math.max(shake,16);B.s='recover';B.t=1}}
 else if(s0==='blades'){B.t-=dt;if(B.t<=0){const b0=B,dir=B.f,thr=()=>{if(B!==b0||B.s==='dying'||mode!=='play')return;eshots.push({kind:'cres',x:B.x+dir*20,y:G-26,vx:dir*400,vy:0,d:bd(14),boom:.85,sz:BPR[B.ph]});spark(B.x+dir*24,G-28,'#ff3b5c',8)};thr();after(.4,thr);B.s='recover';B.t=1.5}}
 else if(s0==='vortex'){B.t-=dt;
  if(P.dash<=0){const pd=B.x-P.x;if(Math.abs(pd)>30)P.x=clamp(P.x+sgn(pd)*150*dt,30,WW-30)}
  for(let n=dt*85;n>0&&rnd()<n;n--){const an=rnd()*TAU,r=140+rnd()*70;fx.push({x:B.x+Math.cos(an)*r,y:B.y-6+Math.sin(an)*r*.45,vx:-Math.cos(an)*r*2.3,vy:-Math.sin(an)*r*1.05,l:.4,c:'#c58bff',s:4,rd:1,gl:1,nog:1})}
  if(B.t<=0){mkZone(B.x,br(150),.3,bd(24),'#c58bff',bpc());B.s='recover';B.t=1.1}}
 else if(s0==='swarm1'){B.t-=dt;if(B.t<=0){B.s='swarm2';B.sd=B.f;B.sn=2;B.hitd=0;B.base=G-34;spark(B.x,B.y-10,'#7a2a7a',26)}}
 else if(s0==='swarm2'){B.x+=B.sd*600*dt;B.f=B.sd;B.y=G-34;
  if(rnd()<dt*55)fx.push({x:B.x-B.sd*24,y:G-18-rnd()*44,vx:-B.sd*70,vy:-20,l:.3,c:'#3a1040',s:5,rd:1,nog:1});
  if(!B.hitd&&Math.abs(P.x-B.x)<br(34)&&P.y>G-64){B.hitd=1;B.f=sgn(P.x-B.x)||1;const r=foeHit(B,bd(18),26,br(64));B.f=B.sd;if(r===2){B.s='stagger';B.t=1.6+frz();B.wz=0;spark(B.x,B.y-10,'#ffffff',20);return}}
  if(B.x<=46||B.x>=WW-46){B.x=clamp(B.x,46,WW-46);if(--B.sn>0){B.sd=-B.sd;B.hitd=0}else{B.s='recover';B.t=1;B.f=P.x>B.x?1:-1;B.ng=.6;spark(B.x,B.y-10,'#ff3b5c',22)}}}
 else if(s0==='grab1'){B.t-=dt;if(B.t<=0){B.s='grab2';B.t=.36;B.hitd=0}}
 else if(s0==='grab2'){B.x+=B.f*640*dt;B.t-=dt;
  if(!B.hitd&&ad<br(40)){B.hitd=1;if(foeHit(B,bd(20),0,br(62),{unb:1,pc:bpc()})===1){B.hp=Math.min(B.mh,B.hp+60);pops.push({x:B.x,y:B.y-60,t:'Drained +60',l:1.1,c:'#c58bff'});spark(B.x,B.y-10,'#c58bff',18)}}
  if(B.t<=0){B.s='recover';B.t=1.3;B.ng=.5}}
 else if(s0==='tide'){B.t-=dt;if(B.t<=0){for(let i=0;i<52;i++)fx.push({x:rnd()*WW,y:150+rnd()*150,vx:(rnd()<.5?-1:1)*(500+rnd()*300),vy:(rnd()-.5)*60,l:.45,c:'#2b0f3a',s:9,rd:1,nog:1});B.s='recover';B.t=.9}}
 else if(s0==='sm1'){B.t-=dt;if(B.t<=0)smashJump()}
 else if(s0==='sm2'){const px=B.x,py=B.y;B.u+=dt/B.ft;const u=Math.min(1,B.u);B.x=lerp(B.sx0,B.tx,u);B.y=G-34-600*u*(1-u);B.svx=(B.x-px)/(dt||1);B.svy=(B.y-py)/(dt||1);if(B.tx!==B.sx0)B.f=B.tx>B.sx0?1:-1;
  if(B.u>=1){B.y=G-34;B.sn--;if(B.smz){B.smz.t=Math.min(B.smz.t,0);B.smz=null}shake=Math.max(shake,18);hst=Math.max(hst,.05);
   if(B.sn<=0&&B.ph>1){wave(B.x,360,bd(14),BRED);wave(B.x,-360,bd(14),BRED)}
   if(B.sn>0){B.s='sm3';B.t=[0,.3,.26,.2][B.ph]}else{B.s='recover';B.t=1.25;B.f=P.x>B.x?1:-1;B.ng=.6}}}
 else if(s0==='sm3'){B.t-=dt;B.f=P.x>B.x?1:-1;if(B.t<=0)smashJump()}
 else if(s0==='nova1'){B.t-=dt;B.base+=(G-160-B.base)*Math.min(1,dt*5);B.x+=(WW/2-B.x)*Math.min(1,dt*3);if(B.t<=0){B.s='nova2';B.t=1.3;B.nv=0}}
 else if(s0==='nova2'){B.t-=dt;
  if(B.nv<(B.t<=.75?2:1)){const off=B.nv*.5,n=10;B.nv++;for(let i=0;i<n;i++){const an=(i+off)*TAU/n;eshots.push({kind:'orb',x:B.x,y:B.y-10,vx:Math.cos(an)*230,vy:Math.sin(an)*230,d:bd(13),sz:BPR[B.ph]})}blasts.push({x:B.x,y:B.y-10,r:70,c:BRED,l:.45,m:.45,dl:0});shake=Math.max(shake,8)}
  if(B.t<=0){B.s='recover';B.t=1}}
 else if(s0==='rise'){B.t-=dt;if(B.t<=0){spark(B.x+B.f*56,B.y-70,'#ff3b5c',14);B.s='recover';B.t=.8}}
 else if(s0==='cheq'){B.t-=dt;
  if(B.t<=0){if(B.cq<2){const n=Math.max(3,Math.round(WW/114)),sp=WW/n,tt=B.cq?(B.ph>2?.7:.8):1.1;   /* the columns never overlap: floor and air are never struck at the same place at once */
    for(let i=0;i<n;i++){if((i+B.cq+B.cp)%2)mkAir((i+.5)*sp,sp*.46,tt,bd(16),BRED);else mkZone((i+.5)*sp,sp*.46,tt,bd(16),BRED)}B.cq++;B.t=tt}
   else{B.s='recover';B.t=.9}}}
 else if(s0==='orbs'||s0==='rain'||s0==='geyser'||s0==='lance'||s0==='mirror'||s0==='stars'){B.t-=dt;if(B.t<=0){B.s='recover';B.t=s0==='geyser'?.6:.9}}
 else if(s0==='brand'){B.t-=dt;B.ng=.4;if(B.t<=0){B.s='recover';B.t=.9;B.ng=.9}}   /* touching him does not hurt until the last mark has erupted, so a hero he has cornered can walk through him out of a mark */
 else if(s0==='fl1'){B.t-=dt;B.f=P.x>B.x?1:-1;if(B.t>.45){B.ax=P.x;B.ay=P.y-34}   /* the line follows you, then holds still for the last 0.45 s */
  if(B.t<=0){B.y=B.base;const ux=B.ax-B.x,uy=B.ay-B.base,L=Math.hypot(ux,uy)||1;B.s='fl2';B.vx=ux/L*900;B.vy=uy/L*900;B.fd=L+220;B.hitd=0;B.x0=B.x;B.y0=B.y;B.f=ux>0?1:-1}}   /* aimed from his feet, not his bob: at a hero on the floor the lunge is flat */
 else if(s0==='fl2'){B.ng=.4;const sx=B.vx*dt,sy=B.vy*dt;B.x+=sx;B.base+=sy;B.y+=sy;B.fd-=Math.hypot(sx,sy);B.f=B.vx>0?1:-1;   /* no touch while he lunges through: the lunge is the hit */
  if(!B.hitd&&Math.abs(P.x-B.x)<br(40)){const r=foeHit(B,bd(22),34,br(60),{pc:bpc()});if(r)B.hitd=1;if(r===2){B.s='stagger';B.t=1.8+frz();if(B.guard){B.guard=0;B.sb=6}streak(B.x0,B.y0-18,B.x,B.y-18,TELC.w,6,.3);return}}
  if(B.fd<=0||B.x<=40||B.x>=WW-40||(B.vy>0&&B.base>=G-34)||(B.vy<0&&B.base<=70)){B.base=clamp(B.base,70,G-34);B.y=B.base;streak(B.x0,B.y0-18,B.x,B.y-18,TELC.w,6,.3);spark(B.x,B.y-10,TELC.w,14);
   if(--B.fn>0){spark(B.x,B.y-20,'#ff3b5c',16);B.x=P.x<WW/2?WW-60:60;B.base=G-34;B.y=B.base;B.f=P.x>B.x?1:-1;B.s='fl1';B.t=1;B.ax=P.x;B.ay=P.y-34;spark(B.x,B.y-20,TELC.w,16)}   /* the Eclipse: back to the far end for a second full salute */
   else{B.s='recover';B.t=1.2;B.ng=.6}}}
 else if(s0==='duel'){B.t-=dt;if(B.t<=0){if(B.cg)for(const x of [B.cg.l,B.cg.r])if(x>0&&x<WW){blast(x,40,BRED);ring(x,G-120,70,BRED)}shake=Math.max(shake,12);
   spark(B.x,B.y-20,'#ff3b5c',16);B.x=clamp(P.x+(P.x<WW/2?1:-1)*95,40,WW-40);B.f=P.x>B.x?1:-1;spark(B.x,B.y-20,'#ff3b5c',16);B.combo=2;wind()}}
 else if(s0==='recover'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=[0,.72,.5,.3][B.ph]}}
 else if(s0==='bats'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=1.4}}
 else if(s0==='stagger'){B.t-=dt;if(B.t<=0){B.s='idle';B.t=.4}}
 else{B.s='idle';B.t=.4}}
/* ================= drawing: helpers ================= */
const FB='"Nunito Sans","Trebuchet MS",Verdana,sans-serif',FD='Cinzel,Georgia,serif';
function hexA(h,a){const n=parseInt(h.slice(1),16);return'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'}
function mix(a,b,t){const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),r=Math.round(lerp(x>>16,y>>16,t)),gg=Math.round(lerp(x>>8&255,y>>8&255,t)),bb=Math.round(lerp(x&255,y&255,t));return'#'+((1<<24)|(r<<16)|(gg<<8)|bb).toString(16).slice(1)}
function lg(x0,y0,x1,y1,...c){const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>q.addColorStop(c.length>1?i/(c.length-1):0,k));return q}
function radg(x,y,r0,r1,...c){const q=g.createRadialGradient(x,y,Math.max(0,r0),x,y,Math.max(.01,r1));c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q}
function rr(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function circ(x,y,r){g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU)}
function el(x,y,rx,ry){g.moveTo(x+rx,y);g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,TAU)}
/* soft light without canvas shadows (a shadow blur is the slowest thing a canvas can do): one cached radial sprite per colour, added on top */
const HALO={},COLM={};
function rgbOf(c){if(c[0]==='#'){const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]}const m=c.match(/[\d.]+/g)||[255,255,255];return[+m[0],+m[1],+m[2]]}
function haloCv(c){let v=HALO[c];if(!v){const k=rgbOf(c).join(',');v=document.createElement('canvas');v.width=v.height=64;const x=v.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba('+k+',.85)');q.addColorStop(.4,'rgba('+k+',.36)');q.addColorStop(1,'rgba('+k+',0)');x.fillStyle=q;x.fillRect(0,0,64,64);HALO[c]=v}return v}
function halo(x,y,r,c,a){if(!(r>0))return;const al=g.globalAlpha,op=g.globalCompositeOperation;g.globalAlpha=al*(a===undefined?1:a);g.globalCompositeOperation='lighter';g.drawImage(haloCv(c),x-r,y-r,r*2,r*2);g.globalAlpha=al;g.globalCompositeOperation=op}
/* a column of light that fades upwards and softly towards its sides: one cached picture per colour, stretched to any size */
function colCv(c){let v=COLM[c];if(!v){const k=rgbOf(c).join(',');v=document.createElement('canvas');v.width=32;v.height=64;const x=v.getContext('2d');let q=x.createLinearGradient(0,0,0,64);q.addColorStop(0,'rgba('+k+',0)');q.addColorStop(.55,'rgba('+k+',.35)');q.addColorStop(1,'rgba('+k+',.95)');x.fillStyle=q;x.fillRect(0,0,32,64);
 x.globalCompositeOperation='destination-in';q=x.createLinearGradient(0,0,32,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.28,'rgba(0,0,0,.7)');q.addColorStop(.5,'rgba(0,0,0,1)');q.addColorStop(.72,'rgba(0,0,0,.7)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,32,64);COLM[c]=v}return v}
function pillar(x,y,w,h,c,a){if(!(w>0&&h>0))return;const al=g.globalAlpha,op=g.globalCompositeOperation;g.globalAlpha=al*(a===undefined?1:a);g.globalCompositeOperation='lighter';g.drawImage(colCv(c),x-w/2,y-h,w,h);g.globalAlpha=al;g.globalCompositeOperation=op}
function glow(){}
function noGlow(){}
function mkCv(w,h,opq){const c=document.createElement('canvas');c.width=Math.ceil(w*S);c.height=Math.ceil(h*S);const x=opq?c.getContext('2d',{alpha:false}):c.getContext('2d');x.scale(S,S);c.lw=c.width/S;c.lh=c.height/S;return[c,x]}
function blit(c,x,y){g.drawImage(c,x,y,c.lw,c.lh)}
function onto(x,fn){const o=g;g=x;try{fn()}finally{g=o}}
function archPath(x,y,w,h){g.beginPath();g.moveTo(x-w/2,y+h);g.lineTo(x-w/2,y+w/2);g.arc(x,y+w/2,w/2,PI,0);g.lineTo(x+w/2,y+h);g.closePath()}
const SCAPMAX=2.5;let SCAP=SCAPMAX;/* the sharpest scale the canvas may use; lowered automatically if the frame rate cannot be held */
function fit(){const r=cv.clientWidth||W,s=clamp(Math.round(r*(window.devicePixelRatio||1)/W*4)/4,1,SCAP);if(s!==S||cv.width!==W*s){S=s;cv.width=W*S;cv.height=H*S;dirty=true}}

/* ---------- cached layers: ground, platforms, scenery, castle ---------- */
let groundCv=null,decorCv=null,castleCv=null;
const stoneTh=()=>!!(th.ar||th.castle);
function buildCaches(){dirty=false;buildGround();decorCv=null;castleCv=null;BGC=null;CSL=[];grassCv=stoneTh()?null:mkGrass(0,WW);if(th.castle)buildCastle();else if(!th.ar)buildDecor();PL.forEach(p=>{p.cv=null;p.gv=null});stones.forEach(p=>{p.cv=null;p.gv=null})}
function grassCap(x0,x1,r){
 g.fillStyle=lg(0,-4,0,14,th.gr[1],th.gr[0]);g.beginPath();g.moveTo(x0,-3);g.lineTo(x1,-3);g.lineTo(x1,8);
 for(let xx=x1;xx>x0;xx-=11){const d=4+r()*6;g.quadraticCurveTo(xx-5.5,8+d,Math.max(x0,xx-11),8)}
 g.closePath();g.fill();g.fillStyle=hexA(th.gr[2],.85);g.fillRect(x0,-3,x1-x0,2.5)}
function slabCap(x0,x1){
 g.fillStyle=lg(0,-4,0,12,th.gr[2],th.gr[0]);g.fillRect(x0,-3,x1-x0,13);
 g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1.5;for(let xx=x0+20;xx<x1;xx+=46){g.beginPath();g.moveTo(xx,-3);g.lineTo(xx,10);g.stroke()}
 g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x0,-3,x1-x0,2);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x0,9,x1-x0,2)}
function rockTex(w,hh,r){
 for(let i=0;i<w*hh/260;i++){g.fillStyle=r()<.5?'rgba(0,0,0,.15)':'rgba(255,255,255,.08)';g.fillRect(r()*w,6+r()*hh,1+r()*3,1+r()*2)}
 for(let i=0;i<w/34;i++){const sx=r()*w,sy=14+r()*Math.max(4,hh-18),rw=4+r()*8,rh=3+r()*5;
  g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(sx,sy,rw,rh,r()*.6-.3,0,TAU);g.fill();
  g.fillStyle='rgba(255,255,255,.13)';g.beginPath();g.ellipse(sx-rw*.2,sy-rh*.3,rw*.6,rh*.4,0,0,TAU);g.fill()}}
function buildGround(){
 const hh=H-G+16,pair=mkCv(WW+48,hh+14);groundCv=pair[0];
 onto(pair[1],()=>{g.translate(24,14);const r=RNG(wv*77+5),stone=stoneTh();
  g.beginPath();g.moveTo(-10,0);g.lineTo(WW+10,0);
  let px=WW+10,py=0;while(py<hh){px-=6+r()*14;py+=13+r()*9;g.lineTo(px,py)}
  const left=[];let lx=-10,ly=0;while(ly<hh){lx+=6+r()*14;ly+=13+r()*9;left.push([lx,ly])}
  for(let i=left.length-1;i>=0;i--)g.lineTo(left[i][0],left[i][1]);
  g.closePath();g.fillStyle=lg(0,0,0,hh,th.dirt[0],th.dirt[1]);g.fill();
  g.save();g.clip();
  for(let i=0;i<4;i++){g.strokeStyle='rgba(0,0,0,.13)';g.lineWidth=2+r()*2;g.beginPath();const y0=20+i*17+r()*6;g.moveTo(-10,y0);for(let xx=0;xx<=WW+40;xx+=40)g.lineTo(xx,y0+Math.sin(xx*.02+i*2)*4+r()*3);g.stroke()}
  rockTex(WW,hh,r);
  if(stone){g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1.5;for(let row=0;row<6;row++){const y0=12+row*16;g.beginPath();g.moveTo(-10,y0);g.lineTo(WW+10,y0);g.stroke();for(let xx=(row%2)*24;xx<WW;xx+=48){g.beginPath();g.moveTo(xx,y0);g.lineTo(xx,y0+16);g.stroke()}}}
  g.restore();
  if(stone){slabCap(-12,WW+12);
   if(th.castle){g.fillStyle=lg(0,-3,0,8,'#b01c44','#6a0f28');g.fillRect(140,-3,WW-280,10);g.fillStyle='#caa24a';g.fillRect(140,-3,WW-280,1.5);g.fillRect(140,5.5,WW-280,1.5)}}
  else grassCap(-12,WW+12,r)})}
function rockCv(w,seed,small){
 const hh=small?42:60,pair=mkCv(w+24,hh+14);
 onto(pair[1],()=>{g.translate(12,12);const r=RNG(seed|0),stone=stoneTh(),n=Math.max(4,Math.round(w/22));
  g.beginPath();g.moveTo(-5,0);g.lineTo(w+5,0);
  for(let i=n;i>=0;i--){const u=i/n,d=(small?10:14)+Math.pow(Math.sin(PI*u),.7)*(small?16:28)*(.7+r()*.6);g.lineTo(w*u+(r()-.5)*8,d)}
  g.closePath();g.fillStyle=lg(0,0,0,hh,th.dirt[0],th.dirt[1]);g.fill();
  g.save();g.clip();rockTex(w,hh,r);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(w*.62,0,w*.5,hh);g.fillStyle='rgba(255,255,255,.06)';g.fillRect(0,0,w*.2,hh);g.restore();
  if(stone)slabCap(-6,w+6);
  else{grassCap(-6,w+6,r);
   for(let i=0;i<2+w/90;i++){const vx=10+r()*(w-20),vl=10+r()*16;g.strokeStyle=th.gr[0];g.lineWidth=1.5;g.beginPath();g.moveTo(vx,9);g.quadraticCurveTo(vx+3,9+vl*.5,vx-2,9+vl);g.stroke();g.fillStyle=th.gr[1];circ(vx-2,9+vl,2.2);g.fill();circ(vx+2,9+vl*.5,1.9);g.fill()}}});
 return pair[0]}
function tree(x,s,r){
 const hh=(70+r()*50)*s,tw=7*s,c=th.leaf;
 if(th.pine){g.fillStyle=th.trunk;g.fillRect(x-tw*.4,-hh*.3,tw*.8,hh*.3+2);
  for(let i=0;i<4;i++){const y0=-hh*.25-i*hh*.2,ww=(34-i*6)*s;g.fillStyle=i%2?c[0]:c[1];g.beginPath();g.moveTo(x-ww,y0);g.lineTo(x,y0-hh*.34);g.lineTo(x+ww,y0);g.closePath();g.fill();
   g.fillStyle=c[2];g.beginPath();g.moveTo(x-ww*.5,y0-hh*.17);g.lineTo(x,y0-hh*.34);g.lineTo(x+ww*.4,y0-hh*.2);g.lineTo(x,y0-hh*.22);g.closePath();g.fill()}return}
 g.fillStyle=lg(x-tw,0,x+tw,0,th.trunk,mix(th.trunk,'#000000',.35));g.beginPath();g.moveTo(x-tw,2);g.quadraticCurveTo(x-tw*.5,-hh*.4,x-tw*.45,-hh*.75);g.lineTo(x+tw*.45,-hh*.75);g.quadraticCurveTo(x+tw*.5,-hh*.4,x+tw,2);g.closePath();g.fill();
 const R=30*s,y0=-hh*.95,bl=[[0,0,1],[-.7,.25,.72],[.72,.2,.75],[-.3,-.5,.7],[.4,-.45,.66]];
 g.fillStyle=c[0];g.beginPath();bl.forEach(b=>el(x+b[0]*R,y0+b[1]*R+R*.18,R*b[2],R*b[2]*.92));g.fill();
 g.fillStyle=c[1];g.beginPath();bl.forEach(b=>el(x+b[0]*R-R*.08,y0+b[1]*R-R*.02,R*b[2]*.86,R*b[2]*.8));g.fill();
 g.fillStyle=c[2];g.beginPath();bl.forEach(b=>el(x+b[0]*R-R*.22,y0+b[1]*R-R*.2,R*b[2]*.42,R*b[2]*.36));g.fill()}
function buildDecor(){
 const pair=mkCv(WW,236);decorCv=pair[0];
 onto(pair[1],()=>{g.translate(0,222);const r=RNG(wv*31+9),n=Math.floor(WW/120);
  for(let i=0;i<n;i++){const tx=40+i*(WW-80)/n+r()*60,k=r(),s=.7+r()*.6;
   if(k<.45)tree(tx,s,r);
   else if(k<.75){g.fillStyle=th.leaf[0];g.beginPath();el(tx,-10*s,18*s,13*s);el(tx-14*s,-6*s,12*s,9*s);el(tx+15*s,-7*s,13*s,10*s);g.fill();g.fillStyle=th.leaf[1];g.beginPath();el(tx-3*s,-13*s,13*s,9*s);el(tx+13*s,-10*s,8*s,6*s);g.fill()}
   else{g.fillStyle=mix(th.dirt[0],'#888888',.5);g.beginPath();g.moveTo(tx-16*s,2);g.lineTo(tx-10*s,-14*s);g.lineTo(tx+4*s,-19*s);g.lineTo(tx+15*s,-8*s);g.lineTo(tx+18*s,2);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(tx-10*s,-14*s);g.lineTo(tx+4*s,-19*s);g.lineTo(tx,-9*s);g.closePath();g.fill()}}
  g.globalCompositeOperation='source-atop';g.fillStyle=hexA(th.sky[2],.3);g.fillRect(0,-222,WW,236)})}
function buildCastle(){
 const pair=mkCv(W,H);castleCv=pair[0];
 onto(pair[1],()=>{
  g.fillStyle=lg(0,0,0,H,'#1c1626','#2c2238','#1a1420');g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=1;for(let row=0;row<19;row++){const y=row*20;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();for(let xx=(row%2)*30;xx<W;xx+=60){g.beginPath();g.moveTo(xx,y);g.lineTo(xx,y+20);g.stroke()}}
  const r=RNG(99);for(let i=0;i<220;i++){g.fillStyle=r()<.5?'rgba(0,0,0,.12)':'rgba(255,255,255,.035)';g.fillRect(r()*W,r()*H,10+r()*40,2+r()*14)}
  for(let i=0;i<4;i++){const wx=130+i*180;g.fillStyle='#120e1a';archPath(wx,66,66,176);g.fill();g.strokeStyle='#5a4c7a';g.lineWidth=5;archPath(wx,66,66,176);g.stroke()}
  for(const cx of [40,220,400,580,760]){g.fillStyle=lg(cx-16,0,cx+16,0,'#4a4060','#6a5e86','#2e2640');g.fillRect(cx-14,40,28,G-40);g.fillStyle='#5a4e76';g.fillRect(cx-20,30,40,14);g.fillRect(cx-20,G-16,40,16);
   g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(cx+k*7,46);g.lineTo(cx+k*7,G-16);g.stroke()}}
  for(const bx of [40,760]){g.fillStyle=lg(bx-16,0,bx+16,0,'#7a1230','#b01c44','#6a0f28');g.beginPath();g.moveTo(bx-16,52);g.lineTo(bx+16,52);g.lineTo(bx+16,150);g.lineTo(bx,134);g.lineTo(bx-16,150);g.closePath();g.fill();g.fillStyle='#caa24a';g.fillRect(bx-18,50,36,4);circ(bx,92,7);g.fill()}
  /* throne */
  g.fillStyle='#3a2e50';g.fillRect(322,G-14,156,14);g.fillStyle='#463a5e';g.fillRect(340,G-26,120,12);
  g.fillStyle=lg(366,0,434,0,'#8a6a2a','#e0b850','#8a6a2a');rr(368,G-150,64,126,10);g.fill();g.beginPath();g.moveTo(368,G-140);g.lineTo(400,G-180);g.lineTo(432,G-140);g.closePath();g.fill();
  g.fillStyle=lg(0,G-140,0,G-40,'#b01c44','#6a0f28');rr(376,G-140,48,96,6);g.fill();
  g.fillStyle='#caa24a';rr(358,G-70,14,46,3);g.fill();rr(428,G-70,14,46,3);g.fill();g.fillStyle='#ff5d7a';circ(400,G-162,5);g.fill()})}

/* ---------- animated grass: drawn once into a strip, then swayed by shearing narrow slices of it, so a frame does no path work ---------- */
const GH=24,GSL=16;let grassCv=null;
function mkGrass(x0,x1){
 const pair=mkCv(x1-x0,GH);
 onto(pair[1],()=>{g.translate(-x0,GH-2);const xs=Math.ceil(x0/4)*4;g.lineCap='round';
  for(let k=0;k<3;k++){g.strokeStyle=th.gr[k];g.lineWidth=1.5;g.beginPath();
   for(let x=xs;x<x1;x+=4){const r=hsh(x,1);if(Math.floor(r*3)!==k)continue;const h=5+hsh(x,2)*9,sw=(r-.5)*4;g.moveTo(x,1);g.quadraticCurveTo(x+sw*.3,-h*.6,x+sw,-h)}
   g.stroke()}
  if(th.fl)for(let x=xs;x<x1;x+=4){const r=hsh(x,5);if(r<.035){const fy0=-9-hsh(x,6)*5;g.strokeStyle=th.gr[0];g.lineWidth=1;g.beginPath();g.moveTo(x,0);g.lineTo(x,fy0);g.stroke();
    g.fillStyle=['#ffd24a','#ff7aa8','#ffffff','#b08aff'][Math.floor(r*400)%4];circ(x,fy0,2.4);g.fill();g.fillStyle='#fff6c0';circ(x,fy0,.9);g.fill()}}});
 return pair[0]}
/* the swaying itself is redone 30 times a second into a small picture per strip; the frames in between copy that picture */
function drawGrass(c,y,ox){
 const v0=Math.max(0,cam-40-ox),v1=Math.min(c.lw,cam+W+40-ox);if(v1<=v0)return;
 let a=c.an;if(!a){const p=mkCv(Math.min(c.lw,W+96)+GSL+8,GH);a=c.an={c:p[0],x:p[1],t:-9,r0:0,w:0}}
 if(T-a.t>=1/30||T<a.t||v0<a.r0||v1>a.r0+a.w){a.t=T;const r0=Math.floor(Math.max(0,cam-48-ox)/GSL)*GSL,r1=Math.min(c.lw,cam+W+48-ox),x=a.x;a.r0=r0;a.w=r1-r0;
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,a.c.width,a.c.height);
  for(let r=r0;r<r1;r+=GSL){const w=Math.min(GSL,c.lw-r),sh=Math.sin(T*1.8+(ox+r)*.03)*.17;x.setTransform(S,0,-sh*S,S,sh*(GH-2)*S,0);x.drawImage(c,Math.round(r*S),0,Math.round(w*S),c.height,r-r0+4,0,w,c.lh)}}
 g.drawImage(a.c,0,0,Math.round((a.w+8)*S),a.c.height,ox+a.r0-4,y-(GH-2),a.w+8,a.c.lh)}

/* ---------- backgrounds ---------- */
/* the far scenery (sky, sun or moon, both mountain ridges) and the hills are painted once per island into wide strips; a frame only copies the part in view */
let BGC=null,CSL=[];
function ridgeU(col,base,amp,seed,haze,u0,u1){
 g.beginPath();g.moveTo(u0,H);
 for(let u=u0;u<=u1+12;u+=12){const x=u+seed*371;g.lineTo(u,base-amp*(.55*Math.sin(x*.006+seed)+.3*Math.sin(x*.017+seed*2.3)+.15*Math.sin(x*.041+seed*5.1))-amp*.5*Math.abs(Math.sin(x*.0031+seed*1.7)))}
 g.lineTo(u1+12,H);g.closePath();g.fillStyle=lg(0,base-amp*1.3,0,base+90,col,haze);g.fill()}
function strip(par,y0,h,opq,fn){const c0=-560,c1=Math.max(0,WW-W)+560,x0=Math.floor(c0*par),w=Math.ceil(W+(c1-c0)*par)+2,pair=mkCv(w,h,opq);onto(pair[1],()=>{g.translate(-x0,-y0);fn(x0,x0+w)});return{cv:pair[0],par,x0,y0,w}}
function blitStrip(s){const sx=Math.round(clamp(cam*s.par-s.x0,0,s.w-W)*S);g.drawImage(s.cv,sx,0,W*S,s.cv.height,0,s.y0,W,s.cv.lh)}
function cloud(x,y,s,col,sh){for(const pass of [1,0]){g.fillStyle=pass?sh:col;const oy=pass?5*s:0;g.beginPath();el(x,y+oy,34*s,13*s);el(x-22*s,y+4*s+oy,20*s,11*s);el(x+24*s,y+3*s+oy,22*s,12*s);el(x-6*s,y-9*s+oy,18*s,13*s);el(x+12*s,y-6*s+oy,15*s,11*s);g.fill()}}
function buildBg(){
 const b=BGC={};
 b.far=strip(.1,0,H,1,(u0,u1)=>{
  g.fillStyle=lg(0,0,0,H,th.sky[0],th.sky[1],th.sky[2]);g.fillRect(u0,0,u1-u0,H);
  if(th.stars){const n=Math.round(70*(u1-u0)/W);for(let i=0;i<n;i++){const big=hsh(i,3)<.2?2:1.2;g.fillStyle='rgba(255,255,255,'+(.3+.4*hsh(i,4)).toFixed(2)+')';g.fillRect(u0+hsh(i,1)*(u1-u0),hsh(i,2)*250,big,big)}}
  if(th.orb){const ox=th.big?400:610,oy=th.big?150:92,R=th.big?84:(th.moon?28:36),gc=th.glow||th.orb;
   g.fillStyle=radg(ox,oy,R*.4,R*3.4,hexA(gc,.5),hexA(gc,0));g.fillRect(ox-R*3.4,oy-R*3.4,R*6.8,R*6.8);
   if(!th.moon&&!th.big){g.strokeStyle=hexA(th.orb,.09);g.lineWidth=26;for(let i=0;i<5;i++){const an=PI*.55+i*.22;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+Math.cos(an)*700,oy+Math.sin(an)*700);g.stroke()}}
   g.fillStyle=th.orb;circ(ox,oy,R);g.fill();
   if(th.moon||th.big){g.fillStyle='rgba(0,0,0,.08)';g.beginPath();el(ox-R*.3,oy-R*.2,R*.22,R*.22);el(ox+R*.25,oy+R*.3,R*.15,R*.15);el(ox+R*.1,oy-R*.45,R*.1,R*.1);g.fill()}}
  ridgeU(th.mt[0],268,70,1.3,mix(th.mt[0],th.sky[2],.6),u0,u1);
  ridgeU(th.mt[1],300,52,4.1,mix(th.mt[1],th.sky[2],.45),u0,u1)});
 {const pair=mkCv(96,48);onto(pair[1],()=>cloud(46,24,1,th.cl,mix(th.cl,th.sky[0],.35)));b.cloud=pair[0]}
 if(th.ar){const pair=mkCv(W,G-230);onto(pair[1],()=>{g.fillStyle=lg(0,0,0,G-230,hexA(th.glow,0),hexA(th.glow,.36));g.fillRect(0,0,W,G-230)});b.haze=pair[0]}
 else for(let n=0;n<2;n++)b['h'+n]=strip(n?.5:.32,n?312:272,n?H-312:92,0,(u0,u1)=>{g.fillStyle=lg(0,290,0,410,th.hill[n],mix(th.hill[n],'#000000',.28));g.beginPath();g.moveTo(u0,H);
   for(let u=u0;u<=u1+16;u+=16)g.lineTo(u,(n?338:308)+Math.sin((u+n*160)*.011+n*2)*(n?16:26)+Math.sin(u*.031)*6);g.lineTo(u1+16,H);g.closePath();g.fill()})}
function clouds(){const c=BGC.cloud;g.globalAlpha=th.ar?.45:.92;
 for(let k=0;k<7;k++){const par=.1+hsh(k,6)*.25,s=.6+hsh(k,7)*.9,x=(((k*230+T*(5+k*2)-cam*par)%1100)+1100)%1100-150;g.drawImage(c,x-46*s,36+hsh(k,8)*170-24*s,c.lw*s,c.lh*s)}g.globalAlpha=1}
function isles(){for(let i=0;i<3;i++){const par=.22+i*.05,span=1500,sx=(((i*520+260-cam*par)%span)+span)%span-160,y=140+hsh(i,9)*70+Math.sin(T*.5+i)*3,w=50+hsh(i,4)*40;
 g.fillStyle=mix(th.dirt[0],th.sky[1],.5);g.beginPath();g.moveTo(sx-w,y);g.lineTo(sx+w,y);g.lineTo(sx+w*.5,y+w*.5);g.lineTo(sx+w*.1,y+w*.9);g.lineTo(sx-w*.4,y+w*.45);g.closePath();g.fill();
 g.fillStyle=mix(th.gr[1],th.sky[1],.45);g.beginPath();g.ellipse(sx,y,w,7,0,0,TAU);g.fill();
 g.fillStyle=mix(th.leaf[0],th.sky[1],.4);g.beginPath();el(sx-w*.3,y-12,10,10);el(sx-w*.3+9,y-9,8,8);g.fill();
 g.fillStyle='rgba(255,255,255,.35)';g.fillRect(sx+w*.4,y+2,2.5,w*.8)}}
function ruins(){
 for(let L=0;L<2;L++){const par=L?.5:.25,sp=L?210:150,base=G+10,i0=Math.floor((cam*par-120)/sp),i1=Math.ceil((cam*par+W+120)/sp);
  g.fillStyle=th.mt[L?1:0];
  for(let i=i0;i<=i1;i++){const x=i*sp-cam*par+hsh(i,L)*60,hh=(L?120:90)+hsh(i,L+3)*(L?130:90),k=hsh(i,L+7);
   if(th.ar==='pillars'){const w=L?30:20;g.fillRect(x-w/2,base-hh,w,hh);g.fillRect(x-w/2-5,base-hh,w+10,8);if(k>.5)g.fillRect(x-w/2-5,base-hh-9,w+10+sp*.62,10)}
   else if(th.ar==='spires'){g.beginPath();g.moveTo(x-30-k*20,base);g.lineTo(x-8,base-hh);g.lineTo(x+6,base-hh*.8);g.lineTo(x+34+k*24,base);g.closePath();g.fill();
    if(th.crys&&L&&k>.45){const cx0=x+20,cy0=base-40-k*30;g.fillStyle=hexA(th.glow,.85);g.beginPath();g.moveTo(cx0,cy0-26);g.lineTo(cx0+9,cy0);g.lineTo(cx0,cy0+10);g.lineTo(cx0-9,cy0);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(cx0,cy0-26);g.lineTo(cx0+9,cy0);g.lineTo(cx0,cy0-4);g.closePath();g.fill();g.fillStyle=th.mt[1]}}
   else if(th.ar==='tombs'){
    if(k>.62){g.strokeStyle=g.fillStyle;g.lineWidth=L?7:5;g.lineCap='round';g.beginPath();g.moveTo(x,base);g.lineTo(x+4,base-hh*.6);g.lineTo(x-14,base-hh*.9);g.moveTo(x+4,base-hh*.6);g.lineTo(x+22,base-hh);g.moveTo(x+2,base-hh*.35);g.lineTo(x+20,base-hh*.55);g.stroke();g.lineCap='butt'}
    else{const tw=L?30:22,t0=base-44-k*30;rr(x-tw/2,t0,tw,base-t0,tw/2);g.fill();if(k<.3){g.fillRect(x+tw-3,t0-14,6,60);g.fillRect(x+tw-12,t0,24,6)}}}
   else{const tw=L?46:34;g.fillRect(x-tw/2,base-hh-30,tw,hh+30);for(let q=0;q<3;q++)g.fillRect(x-tw/2+q*(tw/2.5),base-hh-40,tw/5,12);g.fillRect(x,base-hh*.5,sp,hh*.5);
    if(k>.3){g.fillStyle=hexA(th.glow,.8);rr(x-5,base-hh+6,10,18,5);g.fill();g.fillStyle=th.mt[L?1:0]}}}}
 if(th.rune){g.save();g.translate(400-cam*.05,170);g.strokeStyle=hexA(th.glow,.28);g.lineWidth=3;g.rotate(T*.15);circ(0,0,130);g.stroke();g.setLineDash([14,10]);circ(0,0,112);g.stroke();g.setLineDash([]);
  g.beginPath();for(let i=0;i<3;i++){const an=i*TAU/3-PI/2;g.lineTo(Math.cos(an)*112,Math.sin(an)*112)}g.closePath();g.stroke();g.rotate(-T*.4);g.beginPath();for(let i=0;i<4;i++){const an=i*TAU/4;g.lineTo(Math.cos(an)*70,Math.sin(an)*70)}g.closePath();g.stroke();g.restore()}}
function castleWin(ph){
 const wc=['#5a7ac8','#e07a4a','#a01428'][ph-1];
 for(let i=0;i<4;i++){const wx=130+i*180;g.save();archPath(wx,72,54,164);g.clip();g.fillStyle=lg(0,72,0,236,mix(wc,'#ffffff',.25),wc,mix(wc,'#000000',.5));g.fillRect(wx-30,68,60,172);
  if(ph===3){g.fillStyle='#08020a';circ(wx,124,15);g.fill();g.strokeStyle='#ff5d7a';g.lineWidth=2;circ(wx,124,16);g.stroke()}else{g.fillStyle='rgba(255,255,255,.8)';circ(wx+5,118,9);g.fill()}
  g.strokeStyle='#241c34';g.lineWidth=3;g.beginPath();g.moveTo(wx,68);g.lineTo(wx,240);g.moveTo(wx-30,150);g.lineTo(wx+30,150);g.stroke();g.restore();
  g.fillStyle=hexA(wc,.09);g.beginPath();g.moveTo(wx-27,236);g.lineTo(wx+27,236);g.lineTo(wx+95,G);g.lineTo(wx-5,G);g.closePath();g.fill()}}
/* the castle hall with its windows is kept as one picture per phase of the duel; only the chandeliers are drawn live */
function castleLive(){
 const ph=B?B.ph:1;
 if(castleCv){if(!CSL[ph]){const pair=mkCv(W,H,1);onto(pair[1],()=>{blit(castleCv,0,0);castleWin(ph)});CSL[ph]=pair[0]}blit(CSL[ph],0,0)}else castleWin(ph);
 for(const cx of [310,490]){const sw=Math.sin(T*1.2+cx)*3;g.strokeStyle='#8a7a4a';g.lineWidth=2;g.beginPath();g.moveTo(cx,0);g.lineTo(cx+sw,52);g.stroke();g.fillStyle='#caa24a';g.fillRect(cx+sw-34,52,68,5);
  for(let k=-2;k<=2;k++){const fx0=cx+sw+k*15,f=6+Math.sin(T*13+k*2+cx)*2;g.fillStyle='#f4efe6';g.fillRect(fx0-1.5,42,3,10);g.fillStyle='#ff9a3c';g.beginPath();g.ellipse(fx0,39,3,f,0,0,TAU);g.fill();g.fillStyle='#ffe07a';g.beginPath();g.ellipse(fx0,40,1.6,f*.55,0,0,TAU);g.fill()}
  halo(cx+sw,44,96,'#ffaa50',.34)}}
function drawBg(){
 if(th.castle){castleLive();return}
 if(!BGC)buildBg();
 blitStrip(BGC.far);
 if(th.stars)for(let i=0;i<16;i++){g.fillStyle='rgba(255,255,255,'+(.25+.6*Math.abs(Math.sin(T*1.5+i*2.4))).toFixed(2)+')';g.fillRect(hsh(i,11)*W,hsh(i,12)*240,2,2)}
 if(th.ar)ruins();else isles();
 clouds();
 if(th.ar)blit(BGC.haze,0,250);else{blitStrip(BGC.h0);blitStrip(BGC.h1)}}

/* ---------- world props ---------- */
function drawPlat(p,small){
 if(p.dead>1.5||p.x+p.w<cam-40||p.x>cam+W+40)return;
 if(!p.cv)p.cv=rockCv(p.w,(p.x*7+p.y*3)|0,small);
 g.globalAlpha=p.dead>0?clamp(1-p.dead/1.5,0,1):1;
 blit(p.cv,p.x-12+(p.ct>0?(rnd()-.5)*3:0),p.y-12);
 if(!stoneTh()&&!(p.dead>0)){if(!p.gv)p.gv=mkGrass(p.x-4,p.x+p.w+4);drawGrass(p.gv,p.y,p.x-4)}
 if(p.warn>0){g.globalAlpha=.35+.3*Math.sin(T*30);g.fillStyle='#ff2a2a';rr(p.x-6,p.y-4,p.w+12,16,6);g.fill()}
 g.globalAlpha=1;platDeco(p)}
function brazier(x){
 g.fillStyle='#2a2430';g.fillRect(x-3,G-34,6,34);g.fillStyle='#4a4050';g.beginPath();g.moveTo(x-14,G-44);g.lineTo(x+14,G-44);g.lineTo(x+8,G-32);g.lineTo(x-8,G-32);g.closePath();g.fill();
 const f=Math.sin(T*11+x)*3;halo(x,G-52,46,th.glow,.6);
 g.fillStyle=th.glow;g.beginPath();g.moveTo(x-9,G-44);g.quadraticCurveTo(x-10,G-58,x+f*.5,G-70-f);g.quadraticCurveTo(x+10,G-58,x+9,G-44);g.closePath();g.fill();
 g.fillStyle='#fff3c0';g.beginPath();g.moveTo(x-4,G-44);g.quadraticCurveTo(x-4,G-52,x+f*.3,G-58);g.quadraticCurveTo(x+4,G-52,x+4,G-44);g.closePath();g.fill()}
function drawChest(ch){
 const o=ch.open?Math.min(1,ch.open*3):0;g.save();g.translate(ch.x,ch.y);
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,1,19,4,0,0,TAU);g.fill();
 g.strokeStyle='#2a1608';g.lineWidth=1.4;
 g.fillStyle=lg(0,-16,0,0,'#a8642c','#6e3c16');rr(-16,-16,32,16,2);g.fill();g.stroke();
 g.fillStyle='#caa24a';g.fillRect(-16,-16,32,2.5);g.fillRect(-11,-16,3,16);g.fillRect(8,-16,3,16);
 g.save();g.translate(-16,-16);g.rotate(-o*1.3);g.fillStyle=lg(0,-12,0,0,'#c47a36','#8a4b1f');g.beginPath();g.moveTo(0,0);g.lineTo(0,-6);g.quadraticCurveTo(16,-16,32,-6);g.lineTo(32,0);g.closePath();g.fill();g.stroke();g.fillStyle='#caa24a';g.fillRect(5,-9,3,9);g.fillRect(24,-9,3,9);g.restore();
 if(!ch.open){g.fillStyle='#ffd24a';rr(-3,-14,6,7,1.5);g.fill();g.stroke();
  halo(0,-18,34,'#ffd250',.45+.25*Math.sin(T*4))}
 else if(ch.open<1)halo(0,-22,30+ch.open*40,'#fff0aa',1-ch.open);
 g.restore()}
function prompt(x,y,t){g.font='bold 12px '+FB;const w=g.measureText(t).width+14;g.fillStyle='rgba(18,10,34,.85)';rr(x-w/2,y-16,w,20,6);g.fill();g.strokeStyle='#ffd24a';g.lineWidth=1.5;g.stroke();g.fillStyle='#ffffff';g.textAlign='center';g.fillText(t,x,y-2)}

/* ---------- ambient particles (screen space) ---------- */
const AMB={pollen:{n:36,vx:[8,22],vy:[-6,6],c:'#fff8c8',s:[1,2.2],a:.55},leaves:{n:26,vx:[-50,-20],vy:[20,45],c:'#e0702a',s:[3,5],a:.9,leaf:1},
 fireflies:{n:30,vx:[-8,8],vy:[-8,8],c:'#d8ff7a',s:[1.5,2.6],a:1,gl:1,pulse:1},rain:{n:110,vx:[-140,-120],vy:[620,760],c:'#c8d8f0',s:[1,1],a:.45,streak:1},
 snow:{n:60,vx:[-20,10],vy:[30,70],c:'#ffffff',s:[1.5,3],a:.85},embers:{n:40,vx:[-12,12],vy:[-70,-30],c:'#ff9a3a',s:[1.5,3],a:.9,gl:1,pulse:1},
 runes:{n:28,vx:[-6,6],vy:[-30,-12],c:'#c8a0ff',s:[2,3.5],a:.8,gl:1,dia:1},dust:{n:30,vx:[4,14],vy:[-4,6],c:'#c8d8d8',s:[1,2],a:.4}};
function initAmb(){const A=AMB[th.amb];amb=[];if(!A)return;for(let i=0;i<A.n;i++)amb.push({x:rnd()*W,y:rnd()*H,vx:lerp(A.vx[0],A.vx[1],rnd()),vy:lerp(A.vy[0],A.vy[1],rnd()),s:lerp(A.s[0],A.s[1],rnd()),p:rnd()*6})}
function drawAmb(){
 const A=AMB[th.amb];if(!A)return;const dc=cam-camP;
 g.fillStyle=A.c;g.strokeStyle=A.c;g.lineWidth=1.2;if(A.gl)g.globalCompositeOperation='lighter';
 for(const p of amb){p.x+=p.vx*DT-dc*.6;p.y+=p.vy*DT;
  if(p.x<-12)p.x+=W+24;else if(p.x>W+12)p.x-=W+24;if(p.y<-12)p.y+=H+24;else if(p.y>H+12)p.y-=H+24;
  g.globalAlpha=A.a*(A.pulse?.5+.5*Math.sin(T*3+p.p):1);
  if(A.streak){g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.02,p.y-p.vy*.02);g.stroke()}
  else if(A.leaf){g.beginPath();g.ellipse(p.x,p.y,p.s,p.s*.5,T*2+p.p,0,TAU);g.fill()}
  else if(A.dia){g.beginPath();g.moveTo(p.x,p.y-p.s);g.lineTo(p.x+p.s*.7,p.y);g.lineTo(p.x,p.y+p.s);g.lineTo(p.x-p.s*.7,p.y);g.closePath();g.fill()}
  else{g.beginPath();g.arc(p.x,p.y,p.s,0,TAU);g.fill()}}
 g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* ================= drawing: weapons, hero, enemies, boss ================= */
const OL='#161020';
function steel(y0,y1){return lg(0,y0,0,y1,'#f4f8ff','#b9c4d4','#6e7a8c')}
/* a wavering flame of colour around a straight blade, drawn behind it */
function bladeAura(x0,x1,hw,col,k,gr){
 const n=10,al=g.globalAlpha;gr=gr||1;   /* gr: how far the flame reaches, 1 = the usual size */
 for(const ps of [0,1]){const ex=(ps?1.3:3.6)*gr;g.beginPath();
  for(let i=0;i<=n;i++){const t=i/n,wv=(Math.sin(T*9+i*1.7+ps*2)*1.5+Math.sin(T*14+i*2.9)*.8)*gr;g.lineTo(lerp(x0,x1,t),-(hw+ex+wv*(ps?.45:1))*(1-.5*t*t))}
  g.lineTo(x1+((ps?3:7.5)+Math.sin(T*11+ps)*1.6)*gr,0);
  for(let i=n;i>=0;i--){const t=i/n,wv=(Math.sin(T*9+i*2.1+1+ps*2)*1.5+Math.sin(T*13+i*2.3)*.8)*gr;g.lineTo(lerp(x0,x1,t),(hw+ex+wv*(ps?.45:1))*(1-.5*t*t))}
  g.closePath();g.globalAlpha=al*(ps?.5:.34)*k;g.fillStyle=ps?mix(col,'#ffffff',.45):col;g.fill()}
 g.globalAlpha=al;halo((x0+x1)/2,0,(x1-x0)*.42,col,.4*k)}
/* sparks that drift off a blade */
function motes(x0,x1,col,n,k){const al=g.globalAlpha;g.fillStyle=col;for(let i=0;i<n;i++){const t=(T*.8+hsh(i,3))%1,sd=i%2?1:-1;g.globalAlpha=al*(1-t)*k;circ(lerp(x0,x1,hsh(i,5))+t*5,sd*(3+t*11),1.3*(1-t*.5));g.fill()}g.globalAlpha=al}
/* a weapon enhanced at a forge looks the part: the sword burns with a blue aura, the spear's runes and bindings light up, the axe's runes blaze and molten cracks open in its blades,
   the bow's string and inlay glow green, the daggers smoulder red, the rapier's edge runs crimson. en = how many times it was enhanced this run.
   The glow grows with every enhancement, in five stages: 1 a dim glow, 2 brighter, 3 bright with a glint running along the weapon and the first sparks,
   4 a strong, wide aura with more sparks, 5 (and anything beyond) blazing, with a pulsing outer blaze. ENK = brightness, ENG = size, ENF = how lit the markings are, ENM = sparks */
const enhSt=en=>clamp(en|0,0,5),ENK=[0,.4,.6,.78,.9,1],ENG=[1,.45,.72,1,1.28,1.55],ENF=[1,.45,.75,1,1,1],ENM=[0,0,0,.6,1,1.7];
function enhBack(w,en,cnt){
 const st=enhSt(en),k=ENK[st],gr=ENG[st],bz=st>4?.5+.22*Math.sin(T*7):0;   /* bz: the outer blaze of the last stage */
 if(w===0){if(bz)for(const x of [16,34,52])halo(x,0,19,'#59b8ff',bz);bladeAura(5,57,3.6,'#59b8ff',k,gr)}
 else if(w===1){if(bz)for(const x of [80,97])halo(x,0,19,'#ffe45e',bz);bladeAura(76,107,6,'#ffe45e',k*.8,gr)}
 else if(w===2){const pu=.75+.25*Math.sin(T*6),hr=30*(.5+.5*gr);halo(46,-16,hr,'#ff8a2a',.7*k*pu);halo(46,16,hr,'#ff8a2a',.7*k*pu);if(bz)halo(46,0,48,'#ff8a2a',bz*.8)}
 else if(w===3){for(const y of [-19,0,19])halo(y?1:7,y,13*(.5+.5*gr),'#9dff7a',.55*k);if(bz){halo(-2,-21,17,'#9dff7a',bz);halo(-2,21,17,'#9dff7a',bz);halo(7,0,17,'#9dff7a',bz*.8)}}
 else if(w===4){const n=cnt===undefined?2:cnt;if(n>=1){g.save();g.translate(0,-5);g.rotate(-.05);if(bz)halo(18,0,14,'#ff3030',bz);bladeAura(2,32,2.6,'#ff3030',k,gr);g.restore()}if(n>=2){g.save();g.translate(0,6);g.rotate(.02);if(bz)halo(18,0,14,'#ff3030',bz);bladeAura(2,32,2.6,'#ff3030',k,gr);g.restore()}}
 else if(w===5){if(bz)for(const x of [16,36,56])halo(x,0,15,'#ff2d55',bz);bladeAura(4,66,1.6,'#ff2d55',k,gr)}}
function enhFront(w,en,off,cnt){
 const st=enhSt(en),k=ENK[st],gr=ENG[st],mk=ENM[st],u=(T*.9)%1,u2=(u+.5)%1,al0=g.globalAlpha,al=al0*ENF[st];g.globalAlpha=al;g.lineCap='round';
 if(w===0){g.strokeStyle='#bfe6ff';g.lineWidth=1.6;g.beginPath();g.moveTo(8,0);g.lineTo(49,0);g.stroke();g.fillStyle='#e8f6ff';for(const x of [17,29,41]){g.beginPath();g.moveTo(x-2.4,0);g.lineTo(x,-1.7);g.lineTo(x+2.4,0);g.lineTo(x,1.7);g.closePath();g.fill()}
  g.fillStyle='#59b8ff';circ(3,0,2);g.fill();halo(3,0,7,'#59b8ff',.9*k);if(st>2)halo(8+44*u,0,9,'#ffffff',.8*(1-u)*k);if(st>4)halo(8+44*u2,0,10,'#ffffff',.8*(1-u2));halo(57,0,(8+2*Math.sin(T*8))*gr,'#8fd4ff',.9*k);motes(10,54,'#bfe6ff',Math.round(5*mk),k)}
 else if(w===1){/* runes march up the shaft towards the head */
  g.fillStyle='#ffe45e';g.fillRect(14,-2.4,4,4.8);g.fillRect(40,-2.4,3,4.8);halo(16,0,7,'#ffe45e',.8*k);halo(41.5,0,7,'#ffe45e',.8*k);
  g.strokeStyle='#fff6c0';g.lineWidth=1.3;for(let i=0;i<6;i++){const x=22+i*8.4+(i>1?4:0),a=.35+.65*Math.max(0,Math.sin(T*5-i*.9));g.globalAlpha=al*a*k;g.beginPath();g.moveTo(x-1.6,-1.8);g.lineTo(x+1.2,0);g.lineTo(x-1.6,1.8);g.stroke()}g.globalAlpha=al;
  g.strokeStyle='#fff6c0';g.lineWidth=1.4;g.beginPath();g.moveTo(80,0);g.lineTo(104,0);g.moveTo(86,-3.6);g.lineTo(91,0);g.lineTo(86,3.6);g.moveTo(93,-2.6);g.lineTo(97,0);g.lineTo(93,2.6);g.stroke();
  halo(107,0,(9+2*Math.sin(T*8))*gr,'#ffe45e',.95*k);halo(70,5,6,'#ff5a5a',.7*k);if(st>4)halo(20+56*u,0,8,'#ffffff',.7*(1-u));if(st>2)motes(78,104,'#fff0a0',Math.round(4*mk),k)}
 else if(w===2){const pu=.7+.3*Math.sin(T*6);
  for(const s of [-1,1]){g.strokeStyle='#ff8a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(40,s*5);g.lineTo(42,s*9);g.lineTo(39.6,s*13);g.lineTo(42.6,s*17);g.lineTo(40.6,s*21.4);g.moveTo(51,s*5);g.lineTo(52.6,s*10);g.lineTo(50.6,s*14);g.lineTo(54,s*19.4);g.moveTo(42,s*9);g.lineTo(37,s*11.4);g.moveTo(52.6,s*10);g.lineTo(57,s*13);g.stroke();
   g.strokeStyle='#fff0c8';g.lineWidth=.7;g.stroke();
   g.globalAlpha=al*pu*k;g.strokeStyle='#ffb040';g.lineWidth=2.6;g.beginPath();g.moveTo(31,s*21.6);g.quadraticCurveTo(46,s*27.8,60.5,s*20.6);g.stroke();g.globalAlpha=al;
   g.strokeStyle='#fff0c8';g.lineWidth=1.5;g.beginPath();g.moveTo(45.5,s*6.6);g.lineTo(45.5,s*14.6);g.moveTo(42.3,s*10);g.lineTo(45.5,s*13.4);g.lineTo(48.7,s*10);g.stroke();halo(45.5,s*10.5,10,'#ffa040',pu*k)}
  halo(45.5,0,13*gr,'#ffa040',pu*k);g.fillStyle='#fff0c8';circ(45.5,0,1.6);g.fill();motes(34,60,'#ffb040',Math.round(6*mk),k)}
 else if(w===3){/* the string and the inlay of the limbs glow */
  g.globalAlpha=al*.45*k;g.strokeStyle='#9dff7a';g.lineWidth=3.4;g.beginPath();g.moveTo(-5,-31);g.lineTo(-5-off,0);g.lineTo(-5,31);g.stroke();g.globalAlpha=al;g.strokeStyle='#eaffd8';g.lineWidth=1.3;g.stroke();
  g.strokeStyle='#9dff7a';g.lineWidth=1;g.globalAlpha=al*.85*k;g.beginPath();g.moveTo(-3.6,-28);g.bezierCurveTo(12.6,-20,12.6,20,-3.6,28);g.stroke();g.globalAlpha=al;
  halo(-5,-31,7*gr,'#9dff7a',.9*k);halo(-5,31,7*gr,'#9dff7a',.9*k);if(st>2)halo(-5-off,(u*2-1)*29*(off>0?.2:1),5,'#eaffd8',.9*(1-Math.abs(u*2-1))*k);if(st>4)halo(-5-off,(u2*2-1)*29*(off>0?.2:1),6,'#ffffff',.9*(1-Math.abs(u2*2-1)));
  if(off>0)halo(38-off,0,9*gr,'#9dff7a',.9*k)}
 else if(w===4){const n=cnt===undefined?2:cnt;for(let i=0;i<n;i++){const dy=i?6:-5;g.strokeStyle='#ff5a5a';g.lineWidth=1.2;g.beginPath();g.moveTo(4,dy+2.4);g.quadraticCurveTo(17,dy+1.6,31,dy+.9);g.stroke();halo(31,dy+1,(6+Math.sin(T*9+i))*gr,'#ff3030',.9*k);if(st>4)halo(4+27*((u+i*.5)%1),dy+1.6,6,'#ffffff',.7*(1-(u+i*.5)%1))}if(n)motes(4,30,'#ff5a5a',Math.round(4*mk),k)}
 else if(w===5){g.strokeStyle='#ff2d55';g.lineWidth=1.8;g.beginPath();g.moveTo(7,1.1);g.lineTo(61,.4);g.stroke();g.strokeStyle='#ffd0d8';g.lineWidth=.7;g.stroke();halo(-10.6,0,8,'#ff2d55',.9*k);halo(66,0,(7+2*Math.sin(T*8))*gr,'#ff5d7a',.95*k);if(st>2)halo(8+54*u,0,8,'#ffffff',.7*(1-u)*k);if(st>4)halo(8+54*u2,0,9,'#ffffff',.7*(1-u2));motes(8,62,'#ff5d7a',Math.round(5*mk),k)}
 g.globalAlpha=al0}
function weapon2(x,y,ang,w,off,cnt,en){
 g.save();g.translate(x+(w===3?0:off),y);g.rotate(ang);g.lineJoin='round';
 if(en)enhBack(w,en,cnt);
 if(w===0){ /* sword: leather grip, brass guard and pommel, fullered blade */
  g.fillStyle='#5a3a1e';g.fillRect(-10,-2,12,4);g.fillStyle='#3a2414';g.fillRect(-7,-2,2,4);g.fillRect(-3,-2,2,4);
  g.fillStyle='#caa24a';circ(-11,0,3.2);g.fill();g.beginPath();g.moveTo(1,-9);g.quadraticCurveTo(4,0,1,9);g.lineTo(5,9);g.quadraticCurveTo(7,0,5,-9);g.closePath();g.fill();
  g.fillStyle=steel(-4,4);g.beginPath();g.moveTo(5,-3.6);g.lineTo(46,-2.6);g.lineTo(57,0);g.lineTo(46,2.6);g.lineTo(5,3.6);g.closePath();g.fill();g.strokeStyle='#4a5464';g.lineWidth=.8;g.stroke();
  g.strokeStyle='#ffffffaa';g.lineWidth=1;g.beginPath();g.moveTo(8,0);g.lineTo(48,0);g.stroke()}
 else if(w===1){ /* spear: ash shaft, binding, tassel, leaf blade */
  g.fillStyle=lg(0,-2,0,2,'#a8743c','#6e4420');g.fillRect(-14,-2,90,4);g.fillStyle='#4a2e16';g.fillRect(14,-2,4,4);g.fillRect(40,-2,3,4);
  g.fillStyle='#b23a3a';g.fillRect(68,-3,7,6);g.strokeStyle='#d64a4a';g.lineWidth=1.6;g.beginPath();g.moveTo(70,3);g.quadraticCurveTo(66,10,69,14+Math.sin(T*8)*2);g.stroke();
  g.fillStyle=steel(-7,7);g.beginPath();g.moveTo(75,0);g.lineTo(84,-7);g.lineTo(107,0);g.lineTo(84,7);g.closePath();g.fill();g.strokeStyle='#4a5464';g.lineWidth=.8;g.stroke();
  g.strokeStyle='#ffffffaa';g.lineWidth=1;g.beginPath();g.moveTo(80,0);g.lineTo(104,0);g.stroke()}
 else if(w===3){ /* bow: limbs curve forward, string is pulled back by `off` */
  g.lineCap='round';g.strokeStyle='#3e2410';g.lineWidth=5.5;g.beginPath();g.moveTo(-5,-31);g.bezierCurveTo(15,-22,15,22,-5,31);g.stroke();
  g.strokeStyle='#a8743c';g.lineWidth=2.4;g.beginPath();g.moveTo(-5,-31);g.bezierCurveTo(15,-22,15,22,-5,31);g.stroke();
  g.fillStyle='#2a1a0e';rr(6,-6,6,12,2);g.fill();g.fillStyle='#caa24a';g.fillRect(-7,-33,4,3);g.fillRect(-7,30,4,3);
  g.strokeStyle='#f0f0f0';g.lineWidth=1;g.beginPath();g.moveTo(-5,-31);g.lineTo(-5-off,0);g.lineTo(-5,31);g.stroke();
  if(off>0){g.fillStyle='#d9b27a';g.fillRect(-5-off,-1,36,2);g.fillStyle='#e8f0ff';g.beginPath();g.moveTo(31-off,-3.5);g.lineTo(40-off,0);g.lineTo(31-off,3.5);g.closePath();g.fill();g.fillStyle='#d64a4a';g.fillRect(-5-off,-2.5,6,5)}}
 else if(w===4){ /* daggers: only the ones still in hand are drawn */
  const bl=dy=>{g.fillStyle=steel(dy-4,dy+4);g.beginPath();g.moveTo(2,dy-3);g.quadraticCurveTo(18,dy-6,32,dy+1);g.quadraticCurveTo(16,dy+2,2,dy+3);g.closePath();g.fill();g.fillStyle='#caa24a';g.fillRect(0,dy-5,3,10);g.fillStyle='#3a2414';g.fillRect(-7,dy-2,7,4)};
  const n=cnt===undefined?2:cnt;if(n>=1)bl(-5);if(n>=2)bl(6)}
 else if(w===5){ /* Carmine's rapier: ruby pommel, swept gold guard, a needle blade with a crimson edge */
  g.fillStyle='#2a0a12';g.fillRect(-9,-1.7,10,3.4);g.fillStyle='#d9b84a';for(let i=0;i<3;i++)g.fillRect(-7.6+i*3,-1.9,1.1,3.8);
  g.fillStyle='#ff2d55';circ(-10.6,0,2.8);g.fill();g.strokeStyle='#5a0a1a';g.lineWidth=.8;g.stroke();g.fillStyle='#ffd0d8';circ(-11.4,-.8,.9);g.fill();
  g.strokeStyle='#d9b84a';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(1.5,-7.5);g.quadraticCurveTo(5.5,0,1.5,7.5);g.stroke();
  g.lineWidth=1.4;g.beginPath();g.moveTo(1.5,6.5);g.quadraticCurveTo(-6,9.5,-10,2.6);g.stroke();
  g.fillStyle='#d9b84a';g.beginPath();g.ellipse(2.4,0,2.3,4.6,0,0,TAU);g.fill();g.strokeStyle='#6a4a10';g.lineWidth=.7;g.stroke();
  g.fillStyle=lg(0,-2,0,2,'#ffffff','#d4dae6','#8e98ac');g.beginPath();g.moveTo(4,-1.9);g.lineTo(56,-1);g.lineTo(66,0);g.lineTo(56,1);g.lineTo(4,1.9);g.closePath();g.fill();g.strokeStyle='#4a5464';g.lineWidth=.7;g.stroke();
  g.strokeStyle='#ff5d7a';g.lineWidth=1;g.beginPath();g.moveTo(7,1.2);g.lineTo(60,.5);g.stroke()}
 else{ /* great axe: banded haft, twin crescent blades with bright bevels, an ember rune and gem, a top spike */
  g.fillStyle=lg(0,-3,0,3,'#8a5a2c','#4a2a12');rr(-13,-2.7,70,5.4,2.2);g.fill();g.strokeStyle='#2a1608';g.lineWidth=.8;g.stroke();
  g.fillStyle='#2e1a0c';for(let i=0;i<4;i++){g.beginPath();g.moveTo(-9+i*5,-2.9);g.lineTo(-7+i*5,-2.9);g.lineTo(-5+i*5,2.9);g.lineTo(-7+i*5,2.9);g.closePath();g.fill()}
  g.fillStyle='#d9b84a';g.fillRect(13,-3.1,2.4,6.2);g.fillRect(27,-3.1,2.4,6.2);
  g.fillStyle='#8e98a8';circ(-14,0,3.6);g.fill();g.stroke();g.fillStyle='#ffa040';circ(-14,0,1.5);g.fill();
  for(const s of [-1,1]){
   g.fillStyle=lg(34,s*3,50,s*27,'#4c5462','#a4aebe','#f4f8fd');
   g.beginPath();g.moveTo(38,s*2.6);g.quadraticCurveTo(37,s*11,27,s*17);g.quadraticCurveTo(28.6,s*21.6,33,s*23.6);g.quadraticCurveTo(46,s*30,60,s*22.6);g.quadraticCurveTo(63.4,s*20,63.6,s*16.4);g.quadraticCurveTo(54,s*11,53,s*2.6);g.closePath();g.fill();g.strokeStyle='#22262e';g.lineWidth=1;g.stroke();
   g.strokeStyle='#ffffff';g.lineWidth=1.7;g.beginPath();g.moveTo(31,s*21.6);g.quadraticCurveTo(46,s*27.8,60.5,s*20.6);g.stroke();
   g.strokeStyle='rgba(30,36,46,.5)';g.lineWidth=.9;g.beginPath();g.moveTo(33,s*17.6);g.quadraticCurveTo(46,s*22.6,58,s*16.6);g.stroke();
   g.strokeStyle='#ffa040';g.lineWidth=1.3;g.beginPath();g.moveTo(45.5,s*6.6);g.lineTo(45.5,s*14.6);g.moveTo(42.3,s*10);g.lineTo(45.5,s*13.4);g.lineTo(48.7,s*10);g.stroke()}
  g.fillStyle=lg(0,-5,0,5,'#7a8494','#3c4452');rr(35.5,-5,20,10,2.4);g.fill();g.strokeStyle='#22262e';g.lineWidth=.9;g.stroke();
  g.fillStyle='#d9b84a';g.fillRect(36.6,-5,1.8,10);g.fillRect(52.6,-5,1.8,10);
  g.fillStyle='#ffa040';circ(45.5,0,2.7);g.fill();g.strokeStyle='#5a2a08';g.lineWidth=.8;g.stroke();g.fillStyle='#fff0c8';circ(44.7,-.8,.9);g.fill();
  g.fillStyle=steel(-3,3);g.beginPath();g.moveTo(56,-2.6);g.lineTo(67,0);g.lineTo(56,2.6);g.closePath();g.fill();g.strokeStyle='#22262e';g.lineWidth=.8;g.stroke()}
 if(en)enhFront(w,en,w===3?off:0,cnt);
 g.restore()}
/* shields: the rim shows the level (iron, steel, silver, gilt, gold); level 5 shimmers */
function drawShield(k,x,y,rot,s,glw){
 const L=SAVE.shs[k]|0,rim=['#8a8a94','#9aa5b8','#c0c8d8','#d9b84a','#ffd24a'][clamp(L-1,0,4)],rimD=mix(rim,'#000000',.45),ink='#14101c';
 g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.lineJoin='round';
 if(k==='thr'){ /* throwing disc: notched steel rim, teal enamel, a gold ring and three curved blades that seem to spin */
  g.fillStyle=rim;circ(0,0,13);g.fill();g.strokeStyle=ink;g.lineWidth=1.2;g.stroke();
  g.fillStyle=rimD;for(let i=0;i<8;i++){const a=i*TAU/8;g.beginPath();g.arc(0,0,13,a-.1,a+.1);g.arc(0,0,10.6,a+.08,a-.08,true);g.closePath();g.fill()}
  g.fillStyle=lg(-10,-10,10,10,'#86e6dc','#1f8a96','#104a58');circ(0,0,10.4);g.fill();
  g.strokeStyle='#f0c858';g.lineWidth=1.3;circ(0,0,8.6);g.stroke();
  g.fillStyle='#f4f8ff';g.strokeStyle='rgba(16,74,88,.8)';g.lineWidth=.6;for(let i=0;i<3;i++){g.save();g.rotate(i*TAU/3);g.beginPath();g.moveTo(.9,-1.2);g.quadraticCurveTo(5.6,-3.2,6.6,-7.8);g.quadraticCurveTo(2,-6.4,-1,-1.6);g.closePath();g.fill();g.stroke();g.restore()}
  g.fillStyle='#f0c858';circ(0,0,2);g.fill();g.strokeStyle=ink;g.lineWidth=.7;g.stroke();
  g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.4;g.beginPath();g.arc(0,0,11.6,PI*1.08,PI*1.5);g.stroke()}
 else if(k==='lng'){ /* tower shield: tall arched board, gold cross, steel edging with rivets and a boss */
  const ww=11.5,hh=23,body=()=>{g.beginPath();g.moveTo(-ww,-hh+3);g.quadraticCurveTo(0,-hh-3.5,ww,-hh+3);g.lineTo(ww,hh-6);g.quadraticCurveTo(ww*.9,hh+1,0,hh+3.5);g.quadraticCurveTo(-ww*.9,hh+1,-ww,hh-6);g.closePath()};
  body();g.fillStyle=lg(-ww,0,ww,0,'#243c6a','#5284d6','#1f3460');g.fill();
  g.fillStyle='rgba(10,20,50,.3)';g.beginPath();g.moveTo(-ww+2.4,hh-7);g.lineTo(0,hh-14);g.lineTo(ww-2.4,hh-7);g.quadraticCurveTo(ww*.8,hh-1,0,hh+1.2);g.quadraticCurveTo(-ww*.8,hh-1,-ww+2.4,hh-7);g.closePath();g.fill();
  g.fillStyle='#f0c858';g.fillRect(-1.7,-hh+1.5,3.4,hh*2);g.fillRect(-ww+1.6,-7.6,ww*2-3.2,3.4);
  g.strokeStyle='rgba(120,80,10,.7)';g.lineWidth=.7;g.strokeRect(-1.7,-hh+1.5,3.4,hh*2);
  body();g.strokeStyle=ink;g.lineWidth=3.6;g.stroke();g.strokeStyle=rim;g.lineWidth=2.2;g.stroke();
  g.fillStyle=lg(-4,-10,4,-2,'#ffffff',rim,rimD);circ(0,-5.9,4.6);g.fill();g.strokeStyle=ink;g.lineWidth=1;g.stroke();g.fillStyle='rgba(255,255,255,.8)';circ(-1.4,-7.3,1.2);g.fill();
  g.fillStyle='#f4f8ff';for(const p of [[-ww+3.2,-hh+6.5],[ww-3.2,-hh+6.5],[-ww+3.2,hh-9],[ww-3.2,hh-9]]){circ(p[0],p[1],1.05);g.fill()}
  g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1.3;g.beginPath();g.moveTo(-ww+2.6,-hh+7);g.lineTo(-ww+2.6,2);g.stroke()}
 else{ /* knight's heater shield: crimson field with an inner border, a gold chevron and star, steel rim, rivets and a boss */
  const ww=12,hh=15,body=m=>{g.beginPath();g.moveTo(-ww*m,-hh*m);g.quadraticCurveTo(0,(-hh-2.6)*m,ww*m,-hh*m);g.lineTo(ww*m,hh*.2*m);g.quadraticCurveTo(ww*.92*m,hh*.95*m,0,hh*1.32*m);g.quadraticCurveTo(-ww*.92*m,hh*.95*m,-ww*m,hh*.2*m);g.closePath()};
  body(1);g.fillStyle=lg(-ww,-hh,ww,hh,'#ea5066','#b01e34','#64101e');g.fill();
  body(.74);g.fillStyle='rgba(70,6,18,.42)';g.fill();
  g.strokeStyle='#f0c858';g.lineWidth=2.6;g.lineCap='butt';g.beginPath();g.moveTo(-8.6,-.5);g.lineTo(0,-8.2);g.lineTo(8.6,-.5);g.stroke();
  g.strokeStyle='rgba(120,80,10,.6)';g.lineWidth=.7;g.beginPath();g.moveTo(-8.6,1);g.lineTo(0,-6.6);g.lineTo(8.6,1);g.stroke();
  g.fillStyle='#f0c858';g.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8-PI/2,r=i%2?1.5:3.9;g.lineTo(Math.cos(a)*r,7.6+Math.sin(a)*r)}g.closePath();g.fill();
  body(1);g.strokeStyle=ink;g.lineWidth=3.6;g.stroke();g.strokeStyle=rim;g.lineWidth=2.2;g.stroke();
  g.fillStyle=lg(-3,-15,3,-9,'#ffffff',rim,rimD);circ(0,-12.3,2.5);g.fill();g.strokeStyle=ink;g.lineWidth=.9;g.stroke();
  g.fillStyle='#f4f8ff';for(const p of [[-8.6,-12.6],[8.6,-12.6],[0,16.4]]){circ(p[0],p[1],1);g.fill()}
  g.strokeStyle='rgba(255,255,255,.42)';g.lineWidth=1.4;g.beginPath();g.moveTo(-9.4,-11);g.quadraticCurveTo(-10,-2,-8.4,6);g.stroke()}
 if(L>=5)halo(0,0,k==='lng'?30:22,'#ffd24a',.22+.1*Math.sin(T*4));
 if(glw){g.globalCompositeOperation='lighter';g.strokeStyle='#ffffff';g.lineWidth=3;circ(0,0,k==='lng'?27:18);g.stroke()}
 g.restore()}
/* a blade of light. The tail fades out (nested layers, so no seams), a wide faint band blooms around the leading half, a white-hot core and edge sit on top,
   and main arcs (thick ones) end in a flare with glints scattered along the cut */
function star4(x,y,r,rot){g.beginPath();for(let i=0;i<8;i++){const a=rot+i*PI/4,q=i%2?r*.22:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()}
function crescent(cx,cy0,R,a0,a1,col,ys,th){
 ys=ys||1;th=th||.36;const n=16,al=g.globalAlpha,P2=(i,r)=>{const a=lerp(a0,a1,i/n);g.lineTo(cx+Math.cos(a)*r,cy0+Math.sin(a)*r*ys)},inr=i=>R-R*th*(i/n)*(i/n),main=th>=.3&&R>=24;
 g.lineJoin='round';g.lineCap='round';
 if(main){g.globalAlpha=al*.16;g.strokeStyle=col;g.lineWidth=R*.34;g.beginPath();for(let i=7;i<=n;i++)P2(i,R*.93);g.stroke()}
 g.fillStyle=col;for(let b=0;b<4;b++){g.beginPath();for(let i=b*4;i<=n;i++)P2(i,R);for(let i=n;i>=b*4;i--)P2(i,inr(i));g.closePath();g.globalAlpha=al*.44;g.fill()}
 g.globalAlpha=al*.6;g.fillStyle='#ffffff';g.beginPath();for(let i=8;i<=n;i++)P2(i,R);for(let i=n;i>=8;i--)P2(i,R-R*th*.4*(i/n)*(i/n));g.closePath();g.fill();
 g.globalAlpha=al;g.strokeStyle='#ffffff';g.lineWidth=1.6;g.beginPath();for(let i=9;i<=n;i++)P2(i,R);g.stroke();
 if(main){const hx=cx+Math.cos(a1)*R,hy=cy0+Math.sin(a1)*R*ys;halo(hx,hy,R*.36,col,.9);g.fillStyle='#ffffff';star4(hx,hy,R*.2,a1+T*3);
  for(let i=0;i<4;i++){if(Math.sin(T*34+i*2.4)<0)continue;const t=.35+.6*hsh(i,(R|0)+1),a=lerp(a0,a1,t),r=R*(1.05+.12*hsh(i,7));star4(cx+Math.cos(a)*r,cy0+Math.sin(a)*r*ys,2.6+2*hsh(i,5),.4)}}
 g.globalAlpha=al}
/* a thrust: a lance of light with a white core, shock rings strung along it and a flare at the point */
function thrustFx(x0,y0,ca,sa,L,col,aid){
 const tx=x0+ca*L,ty=y0+sa*L,al=g.globalAlpha,an=Math.atan2(sa,ca);
 g.fillStyle=lg(x0,y0,tx,ty,hexA(col,0),col);g.beginPath();g.moveTo(x0-sa*8,y0+ca*8);g.lineTo(tx+ca*10,ty+sa*10);g.lineTo(x0+sa*8,y0-ca*8);g.closePath();g.fill();
 g.fillStyle=lg(x0,y0,tx,ty,'rgba(255,255,255,0)','rgba(255,255,255,.95)');g.beginPath();g.moveTo(x0-sa*2.6,y0+ca*2.6);g.lineTo(tx+ca*14,ty+sa*14);g.lineTo(x0+sa*2.6,y0-ca*2.6);g.closePath();g.fill();
 g.strokeStyle='#ffffff';g.lineWidth=1.3;g.lineCap='round';
 for(let i=0;i<3;i++){const t=.42+i*.22,px=x0+ca*L*t,py=y0+sa*L*t;g.globalAlpha=al*(.35+.2*i);g.save();g.translate(px,py);g.rotate(an);g.beginPath();g.ellipse(0,0,2.4+i*.8,7+i*4,0,0,TAU);g.stroke();g.restore()}
 g.globalAlpha=al;g.lineWidth=1.2;g.beginPath();for(let i=0;i<4;i++){const o2=(hsh(aid,5+i)-.5)*26,l0=hsh(aid,9+i)*L*.4;g.moveTo(x0-sa*o2+ca*l0,y0+ca*o2+sa*l0);g.lineTo(x0-sa*o2+ca*(l0+L*.45),y0+ca*o2+sa*(l0+L*.45))}g.stroke();
 halo(tx,ty,L*.2+6,col,.95);g.fillStyle='#ffffff';star4(tx+ca*6,ty+sa*6,L*.11+3,an)}

/* ---------- hero ---------- */
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t),eOut=t=>t<=0?0:t>=1?1:1-(1-t)*(1-t);
/* swing book: light attacks chain through three moves, heavy attacks alternate between two.
   arc = slash from a0 to a1, thr = thrust, spin = full turn, stab2 = two quick stabs, cross = X slash, bow = shot */
const SWG=[
 {L:[{t:'arc',a0:-2,a1:.95,a2:.5,lg:5},{t:'arc',a0:1.35,a1:-1.75,a2:-1.1,lg:4},{t:'thr',an:-.06,pull:-10,push:26,lg:8}],H:[{t:'arc',a0:-2.8,a1:1.15,a2:.7,hop:9,lg:8},{t:'spin',lg:6}]},
 {L:[{t:'thr',an:-.05,pull:-10,push:30,lg:5},{t:'thr',an:.24,pull:-9,push:28,lg:5},{t:'thr',an:-.34,pull:-9,push:28,lg:5}],H:[{t:'thr',an:-.04,pull:-20,push:52,lg:12},{t:'arc',a0:-2.3,a1:.75,a2:.3,hold:14,hop:6,lg:7}]},
 {L:[{t:'arc',a0:-2.3,a1:1.05,a2:.6,lg:5},{t:'arc',a0:1.5,a1:-1.95,a2:-1.2,lg:4},{t:'arc',a0:-.9,a1:1.7,a2:1.2,lg:6}],H:[{t:'arc',a0:-3,a1:1.3,a2:1,hop:12,lg:9},{t:'spin',lg:6}]},
 {L:[{t:'bow',tilt:0},{t:'bow',tilt:-.12},{t:'bow',tilt:.1}],H:[{t:'bow',tilt:0,big:1},{t:'bow',tilt:-.08,big:1}]},
 {L:[{t:'arc',a0:-1.5,a1:.85,a2:.3,lg:5},{t:'arc',a0:1.15,a1:-1.4,a2:-.7,lg:5},{t:'stab2',lg:7}],H:[{t:'cross',a0:-1.6,a1:1,a2:.4,lg:8},{t:'spin',lg:6}]},
 {L:[{t:'thr',an:-.04,pull:-9,push:30,lg:6},{t:'thr',an:.2,pull:-8,push:28,lg:5},{t:'thr',an:-.2,pull:-13,push:40,lg:11}],H:[{t:'thr',an:-.03,pull:-18,push:54,lg:16},{t:'arc',a0:-2.4,a1:.9,a2:.5,hop:5,lg:8}]}];
/* shield moves, used only while a shield is on your arm: bash in the light chain, slam (sword) or braced thrust (spear) in the heavy cycle */
const SWS=[{L:{t:'bash',lg:9},H:{t:'slam',hop:12,lg:8}},{L:{t:'bash',lg:9},H:{t:'phal',an:-.04,pull:-14,push:46,lg:10}}];
/* bare fists (both daggers thrown): two jabs and a low one, a straight and an overhand; S is the shield bash when a shield is carried */
const SWF={L:[{t:'thr',an:-.08,pull:-7,push:13,lg:5},{t:'thr',an:.14,pull:-7,push:13,lg:5},{t:'thr',an:-.3,pull:-9,push:15,lg:7}],H:[{t:'thr',an:-.05,pull:-13,push:18,lg:11},{t:'thr',an:.3,pull:-12,push:17,hop:5,lg:9}],S:{L:{t:'bash',lg:9},H:{t:'bash',lg:10}}};
/* attacks begun in the air have their own moves: cuts that sweep down past your feet, a somersault spin, thrusts and stabs angled down at the ground,
   and with the bow a shot leaning back. The heavy here is the one you get while the Air Smash recharges */
const SWGA=[
 {L:[{t:'arc',a0:-2.7,a1:1.9,a2:1.5,lg:3},{t:'spin',lg:3},{t:'arc',a0:2.3,a1:-1.6,a2:-1.1,lg:4}],H:[{t:'arc',a0:-3.1,a1:2.1,a2:1.7,lg:4}]},
 {L:[{t:'thr',an:.55,pull:-10,push:30,lg:3},{t:'thr',an:.85,pull:-9,push:28,lg:3},{t:'thr',an:.25,pull:-9,push:30,lg:3}],H:[{t:'thr',an:.7,pull:-20,push:50,lg:6}]},
 {L:[{t:'spin',lg:3},{t:'arc',a0:-2.9,a1:2,a2:1.6,lg:4},{t:'arc',a0:2.2,a1:-1.8,a2:-1.2,lg:4}],H:[{t:'spin',lg:5}]},
 {L:[{t:'bow',tilt:-.05,lb:1},{t:'bow',tilt:.08,lb:1},{t:'bow',tilt:0,lb:1}],H:[{t:'bow',tilt:0,big:1,lb:1}]},
 {L:[{t:'cross',a0:-2.2,a1:1.7,a2:1.1,lg:3},{t:'spin',lg:3},{t:'stab2',lg:4}],H:[{t:'cross',a0:-2.6,a1:2,a2:1.3,lg:5}]},
 {L:[{t:'thr',an:.5,pull:-9,push:32,lg:4},{t:'arc',a0:-2.3,a1:1.6,a2:1.1,lg:3},{t:'thr',an:-.35,pull:-10,push:34,lg:5}],H:[{t:'thr',an:.65,pull:-18,push:52,lg:8}]}];
const SWFA={L:[{t:'thr',an:.45,pull:-7,push:13,lg:3},{t:'thr',an:-.4,pull:-7,push:13,lg:3},{t:'thr',an:.75,pull:-9,push:15,lg:4}],H:[{t:'thr',an:.6,pull:-13,push:18,lg:6}]};
function swingPose(){
 const w=P.w,a=WP[w][P.act],fst=w===4&&!!P.fst,vs=(P.air?(fst?SWFA:SWGA[w]):(fst?SWF:SWG[w]))[P.act],ss=fst?SWF.S:SWS[w],v=P.sb&&ss?ss[P.act]:vs[(P.shc&&P.act==='L'&&P.sv>2?2:P.sv)%vs.length],p=clamp(P.e/a.t,0,1),hp=a.h/a.t,s=Math.min(.2,(1-hp)*.55);
 const q=clamp((p-hp)/s,0,1),r=clamp((p-hp-s)/Math.max(.01,1-hp-s),0,1),wd=eOut(clamp(p/hp,0,1)),j=hsh(P.aid,1)*2-1,j2=hsh(P.aid,2)*2-1;
 const bump=p<hp?0:(q<1?ease(q):1-eOut(r));
 const o={t:v.t,ang:-.3,off:0,spin:0,tilt:0,kick:0,chg:0,q,r,j,p,hp,col:fst?(P.act==='L'?'#f4f0ff':'#ffd9a0'):P.act==='L'?WP[w].lc:WP[w].hc,R:Math.max(34,a.r*.8)*(1+j*.07),
  st:p<hp?wd*.5:.5+.5*bump,dx:(v.lg||0)*bump-(p<hp?2*wd:0),dy:v.hop?-v.hop*Math.sin(PI*clamp(p/(hp+s),0,1)):0,lean:p<hp?-.07*wd:.16*bump-.02};
 if(v.t==='arc'||v.t==='cross'){o.a0=v.a0+j*.16;o.a1=v.a1+j2*.16;o.ang=p<hp?lerp(-.3,o.a0,wd):(q<1?lerp(o.a0,o.a1,ease(q)):lerp(o.a1,lerp(v.a2,-.3,.4),eOut(r)));o.off=v.hold||0}
 else if(v.t==='spin'){o.ang=p<hp?lerp(-.3,-.9,wd):lerp(0,-.3,r);o.spin=p<hp?0:(q<1?ease(q)*TAU:0);o.lean=0;o.dx=0}
 else if(v.t==='thr'||v.t==='phal'){o.ang=v.an+j*.05;o.off=p<hp?lerp(0,v.pull,wd):(q<1?lerp(v.pull,v.push,ease(q)):lerp(v.push,0,eOut(r)))}
 else if(v.t==='stab2'){const u=p<hp?0:(p-hp)/(1-hp);o.ang=(u<.5?-.14:.12)+j*.05;o.off=p<hp?-6*wd:20*Math.abs(Math.sin(u*TAU))*(1-u*.2)}
 else if(v.t==='bash'){o.ang=lerp(-.3,-1.5,p<hp?wd:1-r*.7);o.sh={x:p<hp?lerp(-7,-10,wd):(q<1?lerp(-10,27,ease(q)):lerp(27,0,eOut(r))),y:-34,rot:p<hp?.25*(1-wd):-.06,sc:p<hp?lerp(.9,1.05,wd):1.22}}
 else if(v.t==='slam'){o.ang=lerp(-.3,-2.1,p<hp?wd:1-r*.6);o.sa0=-2.1;o.sa=p<hp?lerp(.2,-2.1,wd):(q<1?lerp(-2.1,1.05,ease(q)):1.05);o.sh={x:5+Math.cos(o.sa)*25,y:-39+Math.sin(o.sa)*25,rot:o.sa*.45,sc:1.25}}
 else{const big=v.big?1.3:1;o.off=p<hp?12*big*wd:12*big*(1-eOut(q*2));o.kick=p<hp?0:-(v.big?.3:.16)*Math.sin(clamp(q*.5+r*.5,0,1)*PI);o.tilt=v.tilt*(1-wd)+j*.04;o.lean=p<hp?-.05*wd:.03*(1-r);o.dx=p<hp?-1.5*wd:0;o.chg=v.big&&p<hp?wd:0;if(v.lb){o.lean=-.16+(p<hp?-.05*wd:.04*(1-r));o.kick*=1.6;o.dy=-3*Math.sin(PI*p)}}
 if(v.t==='phal')o.sh={x:p<hp?lerp(-7,17,wd):lerp(19,2,r*r),y:-33,rot:-.06,sc:1.18};
 return o}
/* where a weapon rides when it is not in your hand. x,y = where its grip sits, a = its angle, s = its size, hip = worn in front at the belt, sh = kept in a sheath */
const STOW=[{x:-2,y:-45,a:2.02,s:.74,sh:1},{x:-7,y:-27,a:-1.85,s:.74},{x:-7.5,y:-26,a:-1.9,s:.7},{x:-8.5,y:-33,a:.28,s:.74},{x:2,y:-24.5,a:1.95,s:.62,hip:1,sh:1},{x:1.5,y:-25,a:2.5,s:.55,hip:1,sh:1}];
/* the hero: about four and a half heads tall, with real hips, knees, shoulders and elbows. Feet stay planted: the hips sink as the legs spread */
function drawP(){
 /* while camp is being made the hero drops whatever they were doing: no blink, no skill pose, no swing */
 const camp=!FG&&!!CAMPA&&CAMPA.t<CAMPD;
 if(P.hurt>0&&Math.floor(T*20)%2&&!P.sk0&&P.dash<=0&&!cut&&!camp)return;
 const w=FG?0:P.w,air=!P.on,mv=P.mv&&P.on,sk=shK(),vp=P.vamp,ph=P.wt,vy=clamp(P.vy/420,-1,1),k0=camp?'':P.sk0;
 /* bat form: a vampire's dash, and the Bat Swarm of Carmine's rapier */
 if(!camp&&((vp&&P.dash>0)||k0==='swarm')){const sw=k0==='swarm',n=sw?9:4,d=sw?P.f:P.dd;for(let i=0;i<n;i++){g.save();g.translate(P.x-d*i*(sw?10:13)+Math.sin(T*30+i)*5,P.y-30-(sw?(i%4)*10-14:0)+Math.cos(T*26+i*2)*9);g.scale(d*1.15,1.15);dBat({a:T*40+i*2,hf:0});g.restore()}return}
 const sp=P.act&&!camp?swingPose():null;
 /* weapon pose: rest sways with the stride and rises in a jump; attacks and skills override it */
 let aim=0;if(w===3&&P.lock&&foes().includes(P.lock)&&(P.lock.x-P.x)*P.f>0)aim=clamp(Math.atan2(cy(P.lock)-(P.y-35),Math.abs(P.lock.x-P.x)),-1.2,1.2);
 let ang=w===3?aim+(mv?Math.sin(ph)*.05:0):-.3+(mv?Math.sin(ph)*.16:(air?-.5+vy*.45:Math.sin(T*2.2)*.05)),off=0,spin=0,dx=0,dy=0,lean=mv?.1:(air?vy*.06:0),st=0;
 if(sp){off=sp.off;spin=sp.spin;dx=sp.dx;dy=sp.dy;lean+=sp.lean;st=sp.st;ang=w===3?aim+sp.tilt+sp.kick:sp.ang}
 if(k0==='whirl'){spin=(P.hk?P.e/.42:clamp(P.e/.42,0,1))*TAU*2;ang=0;st=1}
 else if(k0==='lunge'){ang=-.05;off=30;lean+=.22;st=1}
 else if(k0==='slam'){const u=P.e/.35;ang=u<1?lerp(-.3,-3,eOut(u)):lerp(-3,1.3,ease((P.e-.35)/.1));dy=u<1?-16*Math.sin(u*PI*.9):0;lean+=u<1?-.1:.2;st=1}
 else if(k0==='rain'){ang=-1.15;off=P.e<.25?14*(P.e/.25):0;lean-=.08}
 else if(k0==='blades'){const u=clamp(P.e/.3,0,1);ang=lerp(-2.3,.8,ease(u));lean+=.14*u;st=1}
 else if(k0==='smash'){ang=1.25;off=8;lean+=.28;st=1}
 else if(k0==='plunge'){const h0=clamp(P.e/.09,0,1),u=clamp((P.e-.09)/.07,0,1),thr=w===1||w===5||(w===4&&P.fst);
  if(thr){ang=P.did?1.3:(P.e<.09?lerp(-.3,-1.1,h0):1.45);off=P.did?18:(P.e<.09?-10*h0:16)}
  else{ang=P.did?1.2:(P.e<.09?lerp(-.3,-2.5,h0):lerp(-2.5,1.45,ease(u)));off=P.did?8:10*u}
  lean+=P.did?.34:(P.e<.09?-.12:.2);st=1}
 else if(k0==='skyshot'){ang=.95;off=P.e<.16?15*(P.e/.16):15*(1-clamp((P.e-.16)/.06,0,1));lean-=.12;st=.6}
 /* at the forge: a carving knife, tongs at the furnace, the hammer at the anvil, the weapon itself on the whetstone, a block of wax on the bowstring */
 let hov=null,ftool='';
 if(FG&&!(FG.done>0)){const q=clamp(FG.sw/.18,0,1),fk=FG.kind;ftool=fk==='carve'?'knife':fk==='forge'?(FG.hot?'hammer':'tongs'):fk==='temper'?'blade':'wax';
  if(P.mv){}
  else if(ftool==='knife'){ang=.5;off=-4+17*eOut(q);lean=.2+.1*q;st=1}
  else if(ftool==='tongs'){ang=.42-.05*q;lean=.12+.05*q;st=.6}
  else if(ftool==='hammer'){ang=lerp(-2.25,.95,eOut(q));lean=.08+.14*q;st=1}
  else if(ftool==='blade'){ang=.13+Math.sin(T*46)*.012*(1+2*q);off=[0,-59,-15,0,11,-9][FG.w]+3*q;lean=.15+.05*q;st=1}
  else{ang=-.3;lean=0;st=.4;hov=[gs.fx-6.6-P.x,G-66+(FG.n%2?1:-1)*20*(1-2*q)-P.y]}}
 /* making camp: two hammer blows on a tent peg, then down on one knee to strike sparks over the firewood */
 const cp=camp?CAMPA.t:-1;
 if(cp>=0){if(cp<.44){const q=clamp(((cp/.21)%1)/.55,0,1);ftool='hammer';ang=lerp(-2.2,1.05,eOut(q));off=0;spin=0;lean=.1+.16*q;st=1}
  else{const q=cp<.58?0:Math.abs(Math.sin((cp-.58)*26));ftool='flint';ang=.95+.3*q;off=2;spin=0;lean=.34;st=.3}}
 /* drawing a weapon: the hand starts where it was stowed and sweeps it out */
 const dw=cp<0&&!sp&&!k0&&!FG&&P.wsw>0?ease(clamp(P.wsw/.3,0,1)):0,sw0=STOW[w];
 if(dw>0){ang=lerp(ang,sw0.a,dw);lean+=.08*Math.sin(dw*PI)}
 if(P.dash>0&&!camp)lean=.26;
 P.ln=lerp(P.ln||0,lean,Math.min(1,DT*16));
 /* legs: run cycle with knees, tuck in the air, deep bend on landing, wide stance in a swing */
 const crouch=P.lt>0&&!air?clamp(P.lt/.12,0,1):0;let tf,kf,tb,kb;
 if(k0==='smash'||(k0==='plunge'&&!P.did)){tf=-.95;kf=1.5;tb=.45;kb=1.25}
 else if(k0==='plunge'){tf=-.6;kf=1.2;tb=.35;kb=1}
 else if(k0==='skyshot'){tf=-1.15;kf=.55;tb=.6;kb=1.1}
 else if(air&&sp&&P.air){const u=sp.st;tf=-.6-.5*u;kf=.4+.5*(1-u);tb=.3+.45*u;kb=.6+.5*(1-u)}   /* a scissor kick in an air swing */
 else if(crouch){tf=-.55*crouch;kf=1.1*crouch;tb=.3*crouch;kb=.9*crouch}
 else if(air){const tk=P.flip>0?1:1-Math.abs(vy)*.5,fl=Math.max(0,vy);tf=-.8*tk-.1*fl;kf=1.3*tk+.1;tb=.2*tk+.5*fl;kb=1.35*tk+.25*fl}
 else if(mv){tf=-.64*Math.sin(ph);kf=.1+1.0*Math.max(0,Math.cos(ph));tb=.64*Math.sin(ph);kb=.1+1.0*Math.max(0,-Math.cos(ph))}
 else{tf=-.46*st;kf=.3*st;tb=.4*st;kb=.12*st}
 const LT=11,LS=14,ext=(t,k)=>LT*Math.cos(t)+LS*Math.cos(t+k),hipY=air?0:(LT+LS-Math.max(ext(tf,kf),ext(tb,kb)))*.9,bob=mv||air?0:Math.sin(T*2.6)*.7;
 let sy=1;if(P.dk>0)sy=.6;else if(crouch)sy=1-crouch*.1;else if(air&&P.jt<.14)sy=1+.12*(1-P.jt/.14);else if(air)sy=1+Math.abs(vy)*.03;
 const bs=spin?Math.cos(spin):1,bsx=(bs<0?-1:1)*Math.max(.3,Math.abs(bs));
 g.save();g.translate(P.x,P.y);g.scale(P.f,1);
 if(P.flip>0){g.translate(0,-30);g.rotate(ease(1-P.flip/.42)*TAU);g.translate(0,30)}
 g.translate(dx,dy);g.rotate(P.ln);
 g.save();g.scale(bsx/sy,sy);
 if(P.dash>0||k0==='lunge')g.globalAlpha=.85;
 g.lineJoin='round';g.lineCap='round';g.strokeStyle=OL;g.lineWidth=1.3;
 const by=bob+hipY,cs=P.dash>0?16:(mv?10:(air?6:3)),cw=Math.sin(T*8)*2.5+(mv?Math.sin(ph*2)*1.5:0),lift=air?clamp(P.vy*.02,-10,12):0;
 const aBt=worn('boots'),aLg=worn('legs'),aCh=worn('chest'),aHm=worn('helm'),GD='#ffd24a';
 const skin=P.gob?'#8fce6a':(vp?'#f1e4ea':(P.wolf?'#7a7e90':(P.sylph?'#e6f4ff':'#f2cfa6'))),skinD=P.gob?'#6aa84a':(vp?'#cdb8c4':(P.wolf?'#5c6072':(P.sylph?'#b4cde4':'#d9a878')));   /* wolfkin: grey fur (paws too), sylph: ice blue, as in the race pictures in the camp */
 /* race traits: sylph wings, wolfkin tail */
 if(P.sylph){const fp=Math.sin(T*(air?22:7))*.35;g.fillStyle='rgba(160,240,255,.55)';g.strokeStyle='rgba(60,140,170,.85)';g.lineWidth=1;for(const k of [0,1]){g.save();g.translate(-5,-39+by);g.rotate(-.5-k*.5+fp);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-15,-17,-29,-9);g.quadraticCurveTo(-15,-2,0,3);g.closePath();g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(-2,0);g.quadraticCurveTo(-14,-9,-25,-8);g.stroke();g.strokeStyle='rgba(60,140,170,.85)';g.restore()}g.strokeStyle=OL;g.lineWidth=1.3}
 const wtail=()=>{g.fillStyle='#7a7e90';g.beginPath();g.moveTo(-6,-25+by);g.quadraticCurveTo(-22-cs*.5,-32+by+cw,-24-cs*.4,-17+by+cw);g.quadraticCurveTo(-14,-18+by,-5.6,-20+by);g.closePath();g.fill();g.stroke();g.fillStyle='#c8ccd8';g.beginPath();g.moveTo(-24-cs*.4,-17+by+cw);g.quadraticCurveTo(-21-cs*.4,-22+by+cw,-18-cs*.3,-21+by+cw*.8);g.quadraticCurveTo(-19,-17+by+cw*.6,-24-cs*.4,-17+by+cw);g.fill()};
 /* cape: a swallow-tailed cloak with a gold hem, pinned at the shoulder */
 {const tx=-17.5-cs*1.5+cw,ty=-11+by*.5-lift;
  g.fillStyle=vp?lg(-30,-42,-6,-8,'#14060c','#7a1030'):lg(-30,-42,-6,-8,'#8c1230','#e0344f');
  g.beginPath();g.moveTo(-4.4,-40.6+by);g.quadraticCurveTo(-14.5-cs,-33+by-lift*.3,tx,ty);g.lineTo(tx+4.2,ty-4.6+lift*.15);g.lineTo(tx+7.2+cs*.25,ty+1.6+lift*.3);g.quadraticCurveTo(-8.4-cs*.2,-23+by,-7.4,-28+by);g.lineTo(-7.8,-38.6+by);g.closePath();g.fill();g.stroke();
  g.strokeStyle=vp?'rgba(255,90,120,.55)':'rgba(255,214,90,.8)';g.lineWidth=1;g.beginPath();g.moveTo(tx+.8,ty-1.6);g.lineTo(tx+4.3,ty-5.6+lift*.15);g.lineTo(tx+6.8+cs*.25,ty+.2+lift*.3);g.stroke();
  g.strokeStyle='rgba(0,0,0,.2)';g.beginPath();g.moveTo(-6.6,-36+by);g.quadraticCurveTo(-12-cs*.7,-28+by-lift*.2,tx+3.6,ty-6);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}
 if(P.wolf)wtail();
 /* what you carry shows on your body: the weapon you are not holding hangs on your back or at your belt (blades in their sheaths), a quiver rides behind a bow, and a shield you cannot use with this weapon is slung over the cape */
 const cwl=FG?[]:carried(),ow=cwl.find(q=>q!==w),sto=ow===undefined?null:STOW[ow],she2=SAVE.she&&shOwn(SAVE.she)&&!P.shOut?SAVE.she:'',shFront=sk&&!P.blk&&!(sp&&sp.sh);
 const stowW=(ow,sto)=>{const dn=ow===4?P.dg:2;   /* only the daggers you still have go back in their sheaths */
  g.save();g.translate(sto.x,sto.y+by);g.scale(sto.s,sto.s);g.rotate(sto.a);weapon2(0,0,0,ow,0,dn,sto.sh?0:(P.en&&P.en[ow])|0);g.lineJoin='round';
  if(ow===0){g.fillStyle=lg(0,-4.6,0,4.6,'#8a5630','#4a2a12');rr(4.4,-4.7,51,9.4,2.4);g.fill();g.strokeStyle='#2a1608';g.lineWidth=1.1;g.stroke();g.fillStyle='#caa24a';rr(48,-4.7,7.4,9.4,2.4);g.fill();g.fillRect(4.4,-4.7,3.2,9.4)}
  else if(ow===5){g.fillStyle=lg(0,-2.8,0,2.8,'#6a1428','#3a0812');rr(3.6,-2.8,61,5.6,2);g.fill();g.strokeStyle='#1c0408';g.lineWidth=1;g.stroke();g.fillStyle='#caa24a';rr(58,-2.8,6.6,5.6,2);g.fill()}
  else if(ow===4){for(const dy of [-5,6]){g.fillStyle='#3a2414';rr(1.8,dy-3.4,30,6.8,2.2);g.fill();g.strokeStyle='#1a0e06';g.lineWidth=1;g.stroke();g.fillStyle='#caa24a';g.fillRect(27,dy-3.4,3.4,6.8)}}
  if(sto.sh&&dn&&P.en&&P.en[ow]){const st=enhSt(P.en[ow]);halo(-4,0,9*(.6+.4*ENG[st]),WP[ow].lc,.9*ENK[st])}   /* a sheathed blade shows its stage at the hilt */
  g.restore();g.strokeStyle=OL;g.lineWidth=1.3;g.lineJoin='round';g.lineCap='round'};
 if(cwl.includes(3)){g.save();g.translate(-7.6,-37+by);g.rotate(.5);g.fillStyle=lg(-3,0,3,0,'#8a5630','#5a3418');rr(-3.2,-2,6.4,17,2.2);g.fill();g.stroke();g.fillStyle='#caa24a';g.fillRect(-3.2,1,6.4,1.6);for(let i=0;i<3;i++){g.fillStyle=['#d64a4a','#f4efe6','#d64a4a'][i];g.fillRect(-2.5+i*1.9,-7,1.4,5.4)}g.restore()}
 if(sto&&!sto.hip)stowW(ow,sto);if(cp>=0&&!STOW[w].hip)stowW(w,STOW[w]);
 if(she2&&!sk)drawShield(she2,-8.6,-33+by,.2,.76);
 /* legs: a tapered thigh, a calf and a boot with a heel, a toe and a folded cuff. Leggings add thigh plates and knee guards; armored boots are steel with a spur */
 const leg=(th,kn,c,front)=>{const hi=mix(c,'#ffffff',front?.2:.08),stl=front?'#98a0b2':'#6c7486',stl2=front?'#eef2f8':'#aab2c2';
  g.save();g.translate(front?1.3:-1.5,-23+hipY);g.rotate(th);
  g.fillStyle=c;g.beginPath();g.moveTo(-4.2,-1.6);g.quadraticCurveTo(-5,5,-3.2,11.8);g.lineTo(3.2,11.8);g.quadraticCurveTo(4.8,5,4.1,-1.6);g.quadraticCurveTo(0,-3.6,-4.2,-1.6);g.closePath();g.fill();g.stroke();
  if(aLg){g.fillStyle=lg(-3.4,0,4.6,0,stl,stl2);g.beginPath();g.moveTo(-3.5,-1.2);g.quadraticCurveTo(0,-2.9,3.8,-1.2);g.quadraticCurveTo(4.3,5,2.9,11);g.lineTo(-2.9,11);g.quadraticCurveTo(-4.3,5,-3.5,-1.2);g.closePath();g.fill();g.strokeStyle='rgba(20,24,36,.6)';g.lineWidth=.7;g.stroke();g.strokeStyle='rgba(30,36,50,.35)';g.lineWidth=.8;g.beginPath();g.moveTo(-3.7,4.6);g.lineTo(4,4.6);g.stroke();g.strokeStyle='rgba(255,255,255,'+(front?.6:.25)+')';g.lineWidth=1;g.beginPath();g.moveTo(2.2,.2);g.quadraticCurveTo(3,4.8,1.9,9.8);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}
  else{g.strokeStyle=hi;g.lineWidth=1.1;g.beginPath();g.moveTo(2.3,-.2);g.quadraticCurveTo(3.2,5,2,10.2);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}
  g.translate(0,LT);g.rotate(kn);
  g.fillStyle=aLg?lg(-3.4,0,3.4,0,stl,stl2):c;g.beginPath();g.moveTo(-3.1,-1);g.quadraticCurveTo(-4.8,3.6,-2.7,9.2);g.lineTo(2.6,9.2);g.quadraticCurveTo(3.4,4,3,-1);g.closePath();g.fill();g.stroke();
  const bc=aBt?lg(0,4,0,13,stl2,stl):(vp?lg(0,4,0,13,'#3c1c24','#22101a'):lg(0,4,0,13,'#7a5230','#4e3018')),cuff=aBt?GD:(vp?'#5a1a26':'#9a6c3c');
  g.fillStyle=bc;g.beginPath();g.moveTo(-3.6,4.6);g.lineTo(3.6,4.6);g.lineTo(3.7,8.4);g.quadraticCurveTo(8.6,9,8.9,12.7);g.lineTo(-3.9,12.7);g.closePath();g.fill();g.stroke();
  g.fillStyle='#1c120c';g.beginPath();g.moveTo(-4.2,12.2);g.lineTo(9.3,12.2);g.lineTo(9.3,14);g.lineTo(-.6,14);g.lineTo(-1.2,13.2);g.lineTo(-4.2,14);g.closePath();g.fill();
  g.fillStyle=cuff;rr(-4.1,3.5,8.2,2.7,1.1);g.fill();g.stroke();
  if(aBt){g.strokeStyle='rgba(30,36,50,.3)';g.lineWidth=.8;g.beginPath();g.moveTo(3.6,9.2);g.lineTo(4.4,12);g.stroke();g.strokeStyle=OL;g.lineWidth=1.1;g.fillStyle=GD;g.beginPath();g.moveTo(-3.8,10.6);g.lineTo(-7.2,9.5);g.lineTo(-3.8,8.4);g.closePath();g.fill();g.stroke();g.lineWidth=1.3}
  else{g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=1;g.beginPath();g.moveTo(4.6,9.6);g.quadraticCurveTo(7.4,10,7.8,11.6);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}
  g.fillStyle=aLg?stl2:hi;circ(.3,-.2,aLg?3:2.4);g.fill();g.stroke();if(aLg){g.fillStyle=GD;circ(.3,-.2,1.05);g.fill()}
  g.restore()};
 /* arms: upper arm and forearm bend at an elbow, with a bracer and a hand; the chestplate adds mail sleeves and spiked shoulder plates */
 const arm2=(sx,sy0,hx,hy,cu,cf)=>{const L=8.3,ax=hx-sx,ay=hy-sy0,d=Math.hypot(ax,ay)||.01,l=Math.max(L,d/2+.05),h=Math.sqrt(Math.max(0,l*l-d*d/4)),ex=sx+ax/2-ay/d*h,ey=sy0+ay/2+ax/d*h;
  for(const q of [[sx,sy0,ex,ey,5.3,cu],[ex,ey,hx,hy,4.6,cf]]){g.strokeStyle=OL;g.lineWidth=q[4]+2;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke();g.strokeStyle=q[5];g.lineWidth=q[4];g.stroke()}
  const ux=hx-ex,uy=hy-ey,ul=Math.hypot(ux,uy)||1;g.strokeStyle=aCh?'#eef2f8':GD;g.lineWidth=4.7;g.lineCap='butt';g.beginPath();g.moveTo(hx-ux/ul*5.4,hy-uy/ul*5.4);g.lineTo(hx-ux/ul*2.5,hy-uy/ul*2.5);g.stroke();g.lineCap='round';
  g.strokeStyle=OL;g.lineWidth=1.1;g.fillStyle=cu;circ(sx,sy0,3.6);g.fill();g.stroke();g.fillStyle=skin;circ(hx,hy,2.9);g.fill();g.stroke();g.lineWidth=1.3};
 const pauldron=(x,y,dark)=>{g.fillStyle=lg(x-8,y-8,x-2,y-2,'#f6f8fc','#9aa2b2');g.beginPath();g.moveTo(x-5.6,y-.6);g.lineTo(x-8.4,y-7.4);g.lineTo(x-2.4,y-4.6);g.closePath();g.fill();g.stroke();
  g.fillStyle=dark?lg(x-6,y-6,x+6,y+4,'#b4bccb','#5e6678'):lg(x-6,y-6,x+6,y+4,'#f6f8fc','#8a92a4');g.beginPath();g.moveTo(x-6,y+2.6);g.quadraticCurveTo(x-6.4,y-5.2,x,y-5.8);g.quadraticCurveTo(x+6.4,y-5.2,x+6,y+2.6);g.quadraticCurveTo(x,y+.5,x-6,y+2.6);g.closePath();g.fill();g.stroke();
  g.strokeStyle=GD;g.lineWidth=1.2;g.beginPath();g.moveTo(x-5.2,y+1.4);g.quadraticCurveTo(x,y-.6,x+5.2,y+1.4);g.stroke();g.strokeStyle='rgba(30,36,50,.45)';g.lineWidth=.8;g.beginPath();g.moveTo(x-5.3,y-2);g.quadraticCurveTo(x,y-4.1,x+5.3,y-2);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3};
 /* weapon hand: the arm follows the weapon so slashes swing from the shoulder */
 const shx=3.9,shy=-38.6+by,bsy=-38.9+by,aa=clamp(ang,-2.8,1.8)*.7+.35,isBow=w===3;
 const px=isBow?11.5:shx+Math.cos(aa)*9.8,py=isBow?-36+by:shy+Math.sin(aa)*9.8,ca=Math.cos(ang),sa=Math.sin(ang),hs=isBow?0:clamp(off,-10,15);
 let hX=px+ca*hs,hY=py+sa*hs,wX=isBow?px:px+ca*off,wY=isBow?py:py+sa*off;if(hov){hX=hov[0];hY=hov[1]}
 if(dw>0){hX=lerp(hX,sw0.x,dw);hY=lerp(hY,sw0.y+by,dw);wX=hX;wY=hY}
 /* a shield you can use is worn on the off arm, in front of the body where it shows; it swings clear in an attack */
 const shX=lerp(9.6,3.4,st)+(mv?Math.sin(ph)*1.2:0),shY=-30.6+by+(mv?Math.abs(Math.cos(ph)):0);
 /* back arm: swings against the stride, reaches up in a jump, pulls the bowstring */
 const sleeve=aCh?'#7c8496':(vp?'#4a0c1c':'#1c3c94'),sleeve2=aCh?'#8a92a4':(vp?'#6a1428':'#2a4eb0'),fsl=aCh?'#aab2c2':(vp?'#8a1838':'#3a66dc'),fsl2=aCh?'#b8c0ce':(vp?'#a02444':'#4f80f4');
 if(isBow&&off>.5){const sx0=px-ca*(5+off),sy0=py-sa*(5+off);arm2(-3.9,bsy,sx0,sy0,sleeve,sleeve2)}
 else if(shFront)arm2(-3.9,bsy,shX-1.5,shY+1.5,sleeve,sleeve2);
 else if(!(sk&&P.blk)&&!(sp&&sp.sh)){const ab=mv?-.75*Math.sin(ph):(air?(vy<0?-2.3:-1.4-vy*.3):(crouch?.5*crouch:-.55*st+Math.sin(T*2.6)*.04));
  arm2(-3.9,bsy,-3.9-13.2*Math.sin(ab),bsy+13.2*Math.cos(ab),sleeve,sleeve2)}
 if(aCh)pauldron(-5.2,-40.2+by,1);
 leg(tb,kb,vp?'#2a0a14':'#17234c');
 /* neck */
 g.fillStyle=skinD;rr(-1.5,-45+by,4.6,5.4,1.6);g.fill();g.stroke();
 /* torso: broad at the chest, narrow at the waist */
 const torso=()=>{g.beginPath();g.moveTo(-8.1,-40.6+by);g.quadraticCurveTo(0,-43.6+by,7.7,-40.6+by);g.quadraticCurveTo(10.4,-36+by,6.6,-29.4+by);g.lineTo(6.2,-23.2+by);g.lineTo(-6.6,-23.2+by);g.quadraticCurveTo(-7.4,-30+by,-9.1,-36+by);g.closePath()};
 torso();g.fillStyle=aCh?lg(-8,0,9,0,'#7c8496','#eef2f8','#aab2c2'):(vp?lg(-8,0,9,0,'#5a0e22','#b0203f','#8a1838'):lg(-8,0,9,0,'#2548a8','#4f80f4','#3a66dc'));g.fill();g.stroke();
 if(aCh){/* breastplate: chest plates, a centre ridge, belly lames and a gold gorget */
  g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(3.6,-36.4+by,2.6,3.6,-.2,0,TAU);g.fill();
  g.strokeStyle='rgba(40,46,60,.5)';g.lineWidth=1;g.beginPath();g.moveTo(.6,-41+by);g.lineTo(.6,-24+by);g.moveTo(-7.4,-35.4+by);g.quadraticCurveTo(-3,-31.4+by,.6,-33.8+by);g.quadraticCurveTo(4.4,-31.2+by,7.8,-35+by);g.moveTo(-6.8,-28.6+by);g.quadraticCurveTo(0,-27.4+by,6.4,-28.6+by);g.stroke();
  g.strokeStyle=GD;g.lineWidth=1.8;g.beginPath();g.moveTo(-5.6,-41.4+by);g.quadraticCurveTo(.4,-38+by,6,-41.2+by);g.stroke();g.fillStyle='#8fdcff';circ(.6,-37.2+by,1.2);g.fill();g.strokeStyle=OL;g.lineWidth=1.3}
 else{/* tunic: an open collar over a white shirt, gold piping, a crest and a fold of cloth */
  g.fillStyle='#f4efe6';g.beginPath();g.moveTo(-1.8,-42+by);g.lineTo(1.3,-37.6+by);g.lineTo(4.2,-41.8+by);g.closePath();g.fill();
  g.strokeStyle=GD;g.lineWidth=1.2;g.beginPath();g.moveTo(-2.8,-42+by);g.lineTo(1.3,-36.6+by);g.lineTo(5.2,-41.7+by);g.stroke();
  g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=1.1;g.beginPath();g.moveTo(-5.2,-38+by);g.quadraticCurveTo(-6,-31+by,-4.6,-25+by);g.stroke();
  g.strokeStyle='rgba(255,255,255,.24)';g.beginPath();g.moveTo(6.4,-38.6+by);g.quadraticCurveTo(7.4,-34.6+by,5.4,-29.6+by);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3;
  g.fillStyle=GD;g.beginPath();g.moveTo(1.4,-35.4+by);g.lineTo(3.9,-32.2+by);g.lineTo(1.4,-29+by);g.lineTo(-1.1,-32.2+by);g.closePath();g.fill();g.fillStyle=vp?'#5a0e22':'#2548a8';circ(1.4,-32.2+by,.9);g.fill()}
 /* belt with a buckle and a pouch */
 g.fillStyle='#5a3a1e';rr(-7,-26.4+by,13.6,3.3,1.2);g.fill();g.stroke();g.fillStyle=GD;rr(-.2,-26.9+by,3.6,4.3,.9);g.fill();g.stroke();
 g.fillStyle='#7a5230';rr(-6.6,-24.2+by,3.6,3.6,1.1);g.fill();g.stroke();
 leg(tf,kf,vp?'#3a0e1c':'#21306a',1);
 /* the skirt of the tunic, or the hip plates of the chestplate, cover the top of the legs */
 if(aCh){g.fillStyle=lg(-9,0,9,0,'#8a92a4','#e4e9f2','#9aa2b2');g.beginPath();g.moveTo(-7.4,-23.4+by);g.lineTo(7,-23.4+by);g.lineTo(7.8,-17.4+by);g.lineTo(2.4,-18.6+by);g.lineTo(-8,-17.2+by);g.closePath();g.fill();g.stroke();g.strokeStyle='rgba(30,36,50,.3)';g.lineWidth=.8;g.beginPath();g.moveTo(-2.6,-23+by);g.lineTo(-2.3,-18.2+by);g.moveTo(3,-23+by);g.lineTo(3,-18.4+by);g.stroke();g.strokeStyle=GD;g.lineWidth=1.3;g.beginPath();g.moveTo(-7.8,-18+by);g.lineTo(2.4,-19.4+by);g.lineTo(7.6,-18.2+by);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}
 else{g.fillStyle=vp?'#5a0e22':'#2a4eb0';g.beginPath();g.moveTo(-7.2,-23.4+by);g.lineTo(6.8,-23.4+by);g.lineTo(7.6,-18+by);g.lineTo(2.4,-19.4+by);g.lineTo(-8,-17.6+by);g.closePath();g.fill();g.stroke();g.strokeStyle=vp?'rgba(255,90,120,.6)':'rgba(255,214,90,.85)';g.lineWidth=1;g.beginPath();g.moveTo(-7.5,-18.6+by);g.lineTo(2.4,-20.4+by);g.lineTo(7.2,-19+by);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}
 g.fillStyle=GD;circ(-4.4,-40.4+by,1.7);g.fill();g.stroke();
 if(sto&&sto.hip)stowW(ow,sto);if(cp>=0&&STOW[w].hip)stowW(w,STOW[w]);
 /* head */
 const hy=-49.6+by+(air?-vy*.8:0),blink=(T*.31+.2)%1<.04,angry=!!P.act||!!k0;
 /* wolfkin head: a ruff of fur under the jaw, and a pale snout with a black nose that juts out over the helmet's nose guard (fangs bared while attacking) */
 const wruff=()=>{g.save();g.fillStyle=skin;g.beginPath();g.moveTo(4.3,hy+5.2);g.lineTo(3.3,hy+7.6);g.lineTo(2,hy+6.3);g.lineTo(.7,hy+8.2);g.lineTo(-.5,hy+6.3);g.lineTo(-1.6,hy+7.4);g.lineTo(-2.5,hy+5.2);g.fill();g.stroke();g.restore()};
 const wsnout=()=>{g.save();g.fillStyle='#d8dae4';g.beginPath();g.moveTo(3.2,hy+3.3);g.quadraticCurveTo(7,hy+1.7,10.3,hy+2.2);g.quadraticCurveTo(11.8,hy+2.7,11.4,hy+3.9);g.quadraticCurveTo(11,hy+5.2,9,hy+5.4);g.quadraticCurveTo(6.2,hy+6.1,3.7,hy+5.7);g.fill();g.stroke();
  g.fillStyle='#1a1024';g.beginPath();g.ellipse(10.7,hy+2.7,1.35,1.05,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(10.2,hy+2.1,.6,.5);
  g.strokeStyle='rgba(26,16,36,.8)';g.lineWidth=.9;g.beginPath();g.moveTo(11,hy+4.3);g.quadraticCurveTo(8.6,hy+4.7,6.6,hy+4.4);g.stroke();
  if(angry){g.fillStyle='#ffffff';g.beginPath();g.moveTo(8.4,hy+4.5);g.lineTo(8.9,hy+5.7);g.lineTo(9.4,hy+4.4);g.closePath();g.fill()}g.restore()};
 const face=()=>{g.fillStyle=skin;g.beginPath();g.ellipse(.9,hy,5.9,6.4,0,0,TAU);g.fill();g.stroke();
  g.fillStyle=skinD;g.globalAlpha*=.45;g.beginPath();g.ellipse(-1.2,hy+2.6,3.8,3.2,0,0,TAU);g.fill();g.globalAlpha/=.45;
  if(P.wolf)wruff();   /* a wolf has no human nose or mouth: its snout is drawn later, over the helmet */
  else{g.strokeStyle=skinD;g.lineWidth=1;g.beginPath();g.moveTo(6.5,hy+.6);g.quadraticCurveTo(7.7,hy+2,6.4,hy+2.6);g.stroke();
  g.strokeStyle='rgba(90,40,30,.85)';g.lineWidth=.9;g.beginPath();g.moveTo(3.5,hy+3.9);g.lineTo(5.5,hy+(angry?3.5:3.8));g.stroke()}g.strokeStyle=OL;g.lineWidth=1.3};
 if(vp){
  /* high collar, pale face, swept-back hair with a widow's peak, a burning eye and fangs */
  g.fillStyle='#1a060c';g.beginPath();g.moveTo(-7.6,-39.6+by);g.lineTo(-12,hy-3.4);g.lineTo(-1.6,-41.8+by);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(7.2,-39.6+by);g.lineTo(10,hy-2.6);g.lineTo(2.2,-41.8+by);g.closePath();g.fill();g.stroke();
  g.fillStyle='#7a1030';g.beginPath();g.moveTo(-6.8,-39.8+by);g.lineTo(-10,hy-.6);g.lineTo(-2.6,-41+by);g.closePath();g.fill();
  face();
  g.fillStyle='#14060c';g.beginPath();g.arc(.9,hy-.6,6.5,PI*.94,PI*2.03);g.quadraticCurveTo(5,hy-3.8,2.8,hy-2.4);g.quadraticCurveTo(-1.4,hy-4.4,-4.6,hy+.6);g.quadraticCurveTo(-6.6,hy+3,-5.6,hy+5.4);g.quadraticCurveTo(-8.4,hy+2,-5.6,hy-.8);g.closePath();g.fill();
  g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;g.beginPath();g.arc(.9,hy-.6,5.2,PI*1.2,PI*1.62);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3;
  if(aHm){g.beginPath();g.arc(.9,hy-.6,6.7,PI*1.1,PI*1.9);g.strokeStyle=OL;g.lineWidth=3.5;g.stroke();g.strokeStyle=GD;g.lineWidth=1.9;g.stroke();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.7;g.beginPath();g.arc(.9,hy-.6,7,PI*1.45,PI*1.8);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3;g.fillStyle='#8fdcff';halo(.9,hy-7.4,6,'#8fdcff',.6);circ(.9,hy-7.4,1.7);g.fill();g.stroke()}
  halo(4.4,hy+.6,5.5,'#ff2a4a',.8);g.fillStyle='#ff2a4a';g.beginPath();g.ellipse(4.4,hy+.6,1.5,blink?.3:1.3,0,0,TAU);g.fill();g.fillStyle='#ffffff';g.beginPath();g.moveTo(3.6,hy+4);g.lineTo(4.2,hy+6.2);g.lineTo(4.8,hy+4);g.closePath();g.fill();g.beginPath();g.moveTo(5.4,hy+3.9);g.lineTo(5.9,hy+5.8);g.lineTo(6.4,hy+3.8);g.closePath();g.fill()}
 else{
  if(P.gob){g.fillStyle=skin;for(const s of [-1,1]){g.beginPath();g.moveTo(.9+s*4.6,hy-2);g.lineTo(.9+s*15,hy-7+Math.sin(T*3+s)*.8);g.lineTo(.9+s*5.4,hy+3.4);g.closePath();g.fill();g.stroke()}}
  if(P.sylph){   /* sylph: long ice-blue hair streams out from under the back of the helmet, swept back by running and jumps */
   g.save();g.fillStyle=lg(-13,hy-4,-4,hy+12,'#c8f2ff','#5fb6e6');g.beginPath();g.moveTo(-1,hy-5.2);
   g.quadraticCurveTo(-9-cs*.3,hy-4.6+cw*.3-lift*.4,-12.6-cs*.5,hy+4.6+cw*.6-lift*.6);
   g.quadraticCurveTo(-13-cs*.45,hy+9.4+cw*.55-lift*.55,-11.8-cs*.4,hy+12.2+cw*.5-lift*.5);g.lineTo(-10-cs*.32,hy+9.2+cw*.42-lift*.42);g.quadraticCurveTo(-9.4-cs*.28,hy+11.6+cw*.4-lift*.4,-7.8-cs*.24,hy+12.6+cw*.36-lift*.36);
   g.quadraticCurveTo(-7,hy+7,-3.4,hy+5.4);g.closePath();g.fill();g.stroke();
   g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.9;g.beginPath();g.moveTo(-3.2,hy-3.4);g.quadraticCurveTo(-9-cs*.3,hy-2.4+cw*.3-lift*.4,-11-cs*.42,hy+7.4+cw*.5-lift*.5);g.moveTo(-3.6,hy+1);g.quadraticCurveTo(-7.4-cs*.2,hy+2.6+cw*.3-lift*.3,-8.6-cs*.26,hy+9.6+cw*.38-lift*.38);g.stroke();g.restore()}
  /* the back of the helmet hangs behind the face */
  const hm0=aHm?'#fff0b0':'#f4f8ff',hm1=aHm?'#c8962a':'#8e9ab0',hm2=aHm?'#a87a1c':'#6c7890';
  g.fillStyle=hm2;g.beginPath();g.moveTo(-5.4,hy-2);g.quadraticCurveTo(-7.6,hy+2.6,-5.2,hy+6.2);g.lineTo(-1.8,hy+4.6);g.lineTo(-1.6,hy-2);g.closePath();g.fill();g.stroke();
  face();
  if(P.sylph){g.save();g.fillStyle='#8fdcff';g.strokeStyle='#3f8fc0';g.lineWidth=.8;g.beginPath();g.moveTo(-1.4,hy-1.8);g.quadraticCurveTo(1.5,hy-.6,1.1,hy+2.8);g.quadraticCurveTo(.9,hy+4.6,.3,hy+5.8);g.quadraticCurveTo(-.1,hy+2.6,-1.4,hy+.6);g.closePath();g.fill();g.stroke();g.restore()}   /* a lock of sylph hair at the temple */
  if(blink){g.strokeStyle='#1a1024';g.lineWidth=1.1;g.beginPath();g.moveTo(3,hy+.7);g.lineTo(5.6,hy+.7);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}
  else{g.fillStyle=P.wolf?'#ffd24a':'#ffffff';g.beginPath();g.ellipse(4.2,hy+.5,1.5,1.8,0,0,TAU);g.fill();g.fillStyle='#1a1024';g.beginPath();g.ellipse(4.7,hy+.6,P.wolf?.6:.95,1.45,0,0,TAU);g.fill();g.fillStyle='#ffffff';g.fillRect(4.8,hy-.3,.7,.7)}
  g.strokeStyle=P.wolf?'#2e3040':(P.sylph?'#3f8fc0':'#5a3a1e');g.lineWidth=1.1;g.beginPath();g.moveTo(2.5,hy-(angry?1.1:1.9));g.lineTo(5.9,hy-(angry?2.3:2));g.stroke();g.strokeStyle=OL;g.lineWidth=1.3;
  /* helmet: dome, brow band with rivets, nose guard, crest and a plume */
  g.fillStyle=lg(0,hy-8,0,hy-1,hm0,hm1);g.beginPath();g.arc(.9,hy-.8,7,PI*1.03,PI*1.97);g.lineTo(7.7,hy-1.9);g.lineTo(-5.9,hy-1.9);g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.2;g.beginPath();g.arc(.9,hy-.8,5.4,PI*1.5,PI*1.8);g.stroke();
  g.strokeStyle=hm2;g.lineWidth=2;g.beginPath();g.arc(.9,hy-.8,7.4,PI*1.2,PI*1.76);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3;
  g.fillStyle=hm2;rr(-6.5,hy-3.3,14.8,2.5,1.1);g.fill();g.stroke();g.fillStyle=aHm?'#fff3c0':'#eef2f8';for(const x of [-4.2,-.6,3,6.4]){circ(x,hy-2.05,.62);g.fill()}
  g.fillStyle=hm1;rr(6.2,hy-1.4,1.9,4.6,.8);g.fill();g.stroke();
  if(aHm){/* Warded Helm: a cheek guard and the glowing ward stone */
   g.fillStyle=lg(-6,hy,-1,hy+7,'#f0c858','#a87a1c');g.beginPath();g.moveTo(-5.8,hy-1.2);g.lineTo(-6,hy+3.4);g.quadraticCurveTo(-4.8,hy+6.6,-2.2,hy+5);g.lineTo(-1.7,hy-1.2);g.closePath();g.fill();g.stroke();
   {const wx=P.wolf?.9:2.6;halo(wx,hy-5.6,7+1.5*Math.sin(T*4),'#8fdcff',.8);g.fillStyle='#8fdcff';circ(wx,hy-5.6,1.8);g.fill();g.stroke()}}
  if(P.wolf)wsnout();
  g.fillStyle=lg(-12,hy-14,0,hy-6,'#ff5a3a','#ffb020');g.beginPath();g.moveTo(1.4,hy-7.6);g.quadraticCurveTo(-5,hy-15.6-lift*.3,-12.4-cs*.42,hy-9+cw-lift*.5);g.quadraticCurveTo(-8-cs*.25,hy-8.8+cw*.5,-5.2,hy-6);g.quadraticCurveTo(-2,hy-8.6,1.4,hy-7.6);g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1;g.beginPath();g.moveTo(-.4,hy-8.8);g.quadraticCurveTo(-5,hy-13.4-lift*.3,-10-cs*.36,hy-9.6+cw-lift*.5);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3;
  if(P.wolf){g.fillStyle='#7a7e90';for(const s of [-1,1]){g.beginPath();g.moveTo(.9+s*2.4,hy-6.6);g.lineTo(.9+s*6.4,hy-15);g.lineTo(.9+s*7.2,hy-4.8);g.closePath();g.fill();g.stroke()}}}
 if(shFront)drawShield(sk,shX,shY,-.08,sk==='lng'?.78:.84);
 /* motion blur: faint copies of the weapon trail behind a fast swing */
 if(sp&&sp.q>0&&sp.q<1&&!isBow){for(let n=2;n>=1;n--){g.globalAlpha=.3/n;
   if(sp.t==='arc'||sp.t==='cross')weapon2(px,py,ang-sgn(sp.a1-sp.a0)*n*.3,w,0,P.dg);else if(sp.t==='thr'||sp.t==='stab2'||sp.t==='phal')weapon2(wX-ca*n*9,wY-sa*n*9,ang,w,0,P.dg)}g.globalAlpha=1}
 arm2(shx-1,shy,hX,hY,fsl,fsl2);
 const wen=(P.en&&P.en[w])|0;
 if(ftool==='knife'){g.save();g.translate(wX,wY);g.rotate(ang);g.fillStyle='#7a4a22';rr(-3,-2,11,4,1.8);g.fill();g.stroke();g.fillStyle=lg(0,-3,0,3,'#f4f8ff','#8e9ab0');g.beginPath();g.moveTo(8,-2.6);g.lineTo(24,-1);g.lineTo(27,2.2);g.lineTo(8,2.6);g.closePath();g.fill();g.stroke();g.restore()}
 else if(ftool==='hammer'){g.save();g.translate(wX,wY);g.rotate(ang);g.fillStyle='#7a4a22';rr(-4,-1.8,30,3.6,1.6);g.fill();g.stroke();g.fillStyle=lg(0,-9,0,9,'#e8edf4','#6c7486');rr(22,-9,12,18,2.5);g.fill();g.stroke();g.restore()}
 else if(ftool==='tongs'){const tx=gs.fx+60-P.x,ty=G-18-P.y,L=Math.hypot(tx-hX,ty-hY);g.save();g.translate(hX,hY);g.rotate(Math.atan2(ty-hY,tx-hX));g.strokeStyle='#2a2630';g.lineWidth=2.4;g.beginPath();g.moveTo(-6,-2.4);g.lineTo(L,1);g.moveTo(-6,2.4);g.lineTo(L,-1);g.stroke();g.fillStyle='#5a5664';circ(L*.34,0,1.9);g.fill();g.restore();g.strokeStyle=OL;g.lineWidth=1.3}
 else if(ftool==='blade'){weapon2(wX,wY,ang,FG.w,0,2,(P.en&&P.en[FG.w])|0);
  /* a bright line creeps along the edge as it is honed */
  const B2=[[5,57,0],[76,106,0],[32,60,24],[0,0,0],[2,31,-2],[4,65,0]][FG.w];g.save();g.translate(wX,wY);g.rotate(ang);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=1.3;g.beginPath();g.moveTo(B2[0],B2[2]);g.lineTo(lerp(B2[0],B2[1],FG.p),B2[2]);g.stroke();halo(lerp(B2[0],B2[1],FG.p),B2[2],5+4*clamp(FG.sw/.18,0,1),'#ffffff',.9);g.restore();g.strokeStyle=OL;g.lineWidth=1.3}
 else if(ftool==='flint'){g.fillStyle='#c8d0dc';rr(hX-1.4,hY-5,3.2,10,1.2);g.fill();g.stroke();g.fillStyle='#4a4654';g.beginPath();g.moveTo(hX+3.4,hY+2);g.lineTo(hX+8.6,hY);g.lineTo(hX+9.6,hY+4.4);g.lineTo(hX+4.4,hY+5.6);g.closePath();g.fill();g.stroke()}
 else if(ftool==='wax'){g.fillStyle='#ffe08a';rr(hX-3.6,hY-2.8,7.2,5.6,1.6);g.fill();g.stroke()}
 else if(FG&&FG.enh){}
 else if(FG){g.save();g.translate(wX,wY);g.rotate(ang);g.fillStyle='#7a4a22';rr(-4,-1.8,30,3.6,1.6);g.fill();g.stroke();g.fillStyle=lg(0,-9,0,9,'#e8edf4','#6c7486');rr(22,-9,12,18,2.5);g.fill();g.stroke();g.restore()}
 else if(dw>0){const sc=lerp(1,sw0.s,dw),L=(w===1?100:w===4?30:w===5?64:w===3?0:55)*sc;g.save();g.translate(wX,wY);g.scale(sc,sc);weapon2(0,0,ang,w,0,P.dg,wen);g.restore();
  /* the blade catches the light as it comes free */
  if(L&&dw<.85){const gl=Math.sin(clamp((.85-dw)/.85,0,1)*PI);halo(wX+ca*L,wY+sa*L,7+9*gl,'#ffffff',.9*gl);g.fillStyle='#ffffff';star4(wX+ca*L,wY+sa*L,2+6*gl,T*6);g.strokeStyle='rgba(255,255,255,'+(.55*gl).toFixed(2)+')';g.lineWidth=1.4;g.beginPath();g.arc(wX,wY,L,ang-.5,ang+.1);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}}
 else{weapon2(wX,wY,ang,w,isBow?off:0,P.dg,wen);
  /* a heavy blow gathers light at the weapon's end while it is wound up */
  if(sp&&P.act==='H'&&sp.p<sp.hp&&!isBow){const L=w===1?104:w===4?(P.fst?5:30):w===5?64:w===2?62:55,cx=wX+ca*L,cy1=wY+sa*L,c2=sp.p/sp.hp;halo(cx,cy1,6+16*c2,sp.col,.5+.5*c2);g.fillStyle='#ffffff';star4(cx,cy1,2+5*c2,T*9);
   g.fillStyle=sp.col;for(let i=0;i<5;i++){const t=(T*2.2+i/5)%1,a=i*1.26+P.aid;circ(cx+Math.cos(a)*(1-t)*22,cy1+Math.sin(a)*(1-t)*22,1.6*t+.5);g.fill()}}}
 g.fillStyle=skin;circ(hX,hY,sp&&w===4&&P.fst?3.7:2.85);g.fill();g.stroke();if(aCh){g.save();g.translate(shx-1.9,shy+1);g.scale(.86,.86);pauldron(0,0);g.restore()}
 if(sp&&sp.chg>0){const tx=px+ca*(38-off),ty=py+sa*(38-off);halo(tx,ty,10+12*sp.chg,'#ff4a4a',.9);g.globalCompositeOperation='lighter';g.fillStyle='#ff4a4a';circ(tx,ty,2+5*sp.chg+Math.sin(T*40));g.fill();g.globalCompositeOperation='source-over'}
 if(sp&&sp.sh&&SAVE.she){const s=sp.sh;arm2(-3.9,bsy,s.x-2,s.y+by,sleeve,sleeve2);drawShield(SAVE.she,s.x,s.y+by,s.rot,s.sc,sp.q>0&&sp.q<1)}
 if(P.blk){const par=P.bt<=pwin();
  if(sk)drawShield(sk,17,-32+by,-.1,1.15,par);
  else{g.strokeStyle=par?'#ffffff':'#6fd0ff';g.fillStyle=par?'rgba(255,255,255,.4)':'rgba(111,208,255,.2)';g.lineWidth=4;g.beginPath();g.arc(14,-33,31,-1.3,1.3);g.fill();g.stroke()}}
 g.restore();
 /* slash trails: shape follows the move, size and angle differ on every swing */
 if(sp&&!isBow&&P.did){const fa=sp.q<1?1:Math.max(0,1-sp.r*1.7);
  if(fa>0){g.globalAlpha=fa*.9;const th=.3+.1*Math.abs(sp.j);
   if(sp.t==='arc'||sp.t==='cross'){const d=sgn(sp.a1-sp.a0),cur=sp.q<1?ang:sp.a1,as=cur-d*Math.min(Math.abs(cur-sp.a0),2.7);
    crescent(px,py,sp.R,as,cur,sp.col,1,th);g.globalAlpha=fa*.55;crescent(px,py,sp.R*.8,as+d*.3,cur,'#ffffff',1,.14);
    if(sp.t==='cross'){g.globalAlpha=fa*.9;crescent(px,py,sp.R*.94,-as+.25,-cur+.25,sp.col,1,th)}}
   else if(sp.t==='spin')crescent(0,-35,sp.R,sp.spin-2.6,sp.spin,sp.col,.3,th);
   else if(sp.t==='bash'){const bx=sp.sh.x+8,r0=14+(1-fa)*20+sp.q*8;g.lineCap='round';g.strokeStyle=sp.col;g.lineWidth=5*fa+1;g.beginPath();g.arc(bx,-34,r0,-1.15,1.15);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.arc(bx+7,-34,r0*.8,-.9,.9);g.stroke();
    g.lineWidth=1.4;g.beginPath();for(let i=0;i<4;i++){const an=(hsh(P.aid,20+i)-.5)*1.8;g.moveTo(bx+Math.cos(an)*(r0+4),-34+Math.sin(an)*(r0+4));g.lineTo(bx+Math.cos(an)*(r0+16),-34+Math.sin(an)*(r0+16))}g.stroke()}
   else if(sp.t==='slam')crescent(5,-39,37,sp.sa-Math.min(sp.sa-sp.sa0,2.4),sp.sa,sp.col,1,.5);
   else thrustFx(hX,hY,ca,sa,(w===1?100:w===4?(P.fst?2:34):w===5?70:58)+16+(P.act==='H'?14:0),sp.col,P.aid)}}
 if(k0==='whirl'){/* two blades of wind chase each other round you, with dust skimming the ground */
  g.globalAlpha=.9;crescent(0,-35,78,spin-3,spin,'#59b8ff',.3,.34);g.globalAlpha=.7;crescent(0,-35,70,spin-3+PI,spin+PI,'#bfe6ff',.3,.32);
  g.globalAlpha=.55;g.strokeStyle='#e8f6ff';g.lineWidth=1.4;g.lineCap='round';for(let i=0;i<9;i++){const a=spin*.7+i*1.26,r=48+i*5.5;g.beginPath();g.ellipse(0,-35+(i-4)*4.5,r,r*.3,0,a,a+.9);g.stroke()}
  g.globalAlpha=.16;g.fillStyle='#59b8ff';g.beginPath();g.ellipse(0,0,96,10,0,0,TAU);g.fill();g.globalAlpha=.4;g.strokeStyle='#59b8ff';g.lineWidth=3;g.beginPath();g.ellipse(0,0,84,9,0,spin,spin+4.4);g.stroke();g.globalAlpha=1;halo(0,-35,60,'#59b8ff',.35)}
 else if(k0==='slam'&&P.e>=.35){g.globalAlpha=clamp(1-(P.e-.35)/.3,0,1);crescent(px,py,88,-2.6,1.2,'#ffa040',1,.4)}
 else if(k0==='lunge'){g.globalAlpha=.9;thrustFx(-70,-36,1,0,196,'#ffe45e',P.aid);g.globalAlpha=.5;g.fillStyle=lg(-150,0,-40,0,'rgba(255,228,94,0)','rgba(255,228,94,.7)');g.fillRect(-150,-52,110,3);g.fillRect(-130,-30,90,3);g.fillRect(-160,-18,120,2.4)}
 else if(k0==='blades'&&P.e<.34){g.globalAlpha=clamp(1.2-P.e/.3,0,1);crescent(px,py,54,ang-2.2,ang,'#ff5d7a',1,.34)}
 else if(k0==='smash'){g.globalAlpha=.75;g.fillStyle=lg(0,-150,0,-20,'rgba(255,45,85,0)','rgba(255,45,85,.8)');g.beginPath();g.moveTo(-10,-150);g.lineTo(10,-150);g.lineTo(7,-24);g.lineTo(-7,-24);g.closePath();g.fill()}
 else if(k0==='plunge'&&!P.did&&P.e>=.09){const c=w===4&&P.fst?'#ffd9a0':WP[w].hc;g.globalAlpha=.7;g.fillStyle=lg(0,-180,0,-66,'rgba(255,255,255,0)',c);g.beginPath();g.moveTo(-8,-180);g.lineTo(8,-180);g.lineTo(5,-66);g.lineTo(-5,-66);g.closePath();g.fill()}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(P.stun>0){g.fillStyle='#ffd24a';for(let i=0;i<3;i++){circ(Math.cos(T*8+i*2.1)*14,-71+Math.sin(T*8+i*2.1)*4,3);g.fill()}}
 g.restore()}
/* ---------- humanoid enemies ---------- */
const ES={
 goblin:{b:['#3f7a2e','#74b85a'],sk:'#8fce6a',gear:'ears',wp:'club',eye:'#ffe066'},
 tgob:{b:['#8a6a1a','#f0c040'],sk:'#8fce6a',gear:'ears',wp:'none',eye:'#ffe066'},
 zombie:{b:['#3e4f34','#6f8a58'],sk:'#9ab87a',gear:'zombie',wp:'arms',eye:'#e8ffb0'},
 rogue:{b:['#241a40','#5a3a8a'],sk:'#e8c8a8',gear:'hood',wp:'dagger',eye:'#ffffff'},
 archer:{b:['#1f4a36','#3f8f66'],sk:'#e8c8a8',gear:'hood',wp:'bow',eye:'#ffffff'},
 sniper:{b:['#3a1420','#7a2a3a'],sk:'#e8c8a8',gear:'hood',wp:'bow',eye:'#ffd24a'},
 skeleton:{b:['#8a8478','#d8d2c4'],sk:'#ece6d8',gear:'skull',wp:'spear',eye:'#ff5a3a'},
 spitter:{b:['#3e2a5c','#9a5fd0'],sk:'#b88ae0',gear:'sacs',wp:'none',eye:'#c8ff5a'},
 bomber:{b:['#7a2418','#d9552a'],sk:'#f0b890',gear:'band',wp:'bomb',eye:'#ffffff'},
 shaman:{b:['#5a3a1e','#b0763a'],sk:'#8fce6a',gear:'mask',wp:'staff',eye:'#ff5a3a',orb:'#ff7a3a',feather:1},
 knight:{b:['#4a5368','#aab4c6'],sk:'#aab4c6',gear:'helm',plume:'#d1103a',wp:'sword',eye:'#111111',arm:1},
 soldier:{b:['#5a2a30','#b85a62'],sk:'#e8c8a8',gear:'cap',wp:'sword',eye:'#111111',arm:1},
 brute:{b:['#5a3220','#b0653d'],sk:'#c88a5a',gear:'bald',wp:'club',eye:'#ffffff',wide:1},
 warlord:{b:['#3e1a1a','#c0422a'],sk:'#b87a52',gear:'horns',wp:'axe',eye:'#ff3b3b',wide:1,cape:'#5a1410'},
 archmage:{b:['#2a1a6a','#7a5ae0'],sk:'#e8d0c0',gear:'hat',wp:'staff',eye:'#b0e8ff',robe:1,orb:'#b08aff'},
 necro:{b:['#1c2a22','#3f7a58'],sk:'#c8d8c0',gear:'hood',wp:'staff',eye:'#7dff9b',robe:1,orb:'#7dff9b'},
 duelist:{b:['#1a1a22','#4a4a5a'],sk:'#f0e8e0',gear:'mask',wp:'rapier',eye:'#ffffff',cape:'#2a2a3a'},
 champion:{b:['#5a0f1e','#c8283a'],sk:'#c8ccd6',gear:'helm',plume:'#ffd24a',wp:'sword',eye:'#ffd24a',arm:1,cape:'#8c1736',wide:1}};
function gear(st,hy,C,ol){
 const t=st.gear;g.strokeStyle=ol;g.lineWidth=1.3;
 if(t==='ears'){g.fillStyle=C(st.sk);for(const s of [-1,1]){g.beginPath();g.moveTo(1+s*6,hy-3);g.lineTo(1+s*16,hy-9+Math.sin(T*3.4+s*2)*1.4);g.lineTo(1+s*7,hy+3);g.closePath();g.fill();g.stroke()}}
 else if(t==='hood'){g.fillStyle=C(st.b[0]);g.beginPath();g.moveTo(-9,hy+6);g.quadraticCurveTo(-15,hy-12,2,hy-11.5);g.quadraticCurveTo(11.5,hy-10,10.5,hy-2);g.lineTo(6.5,hy-4.5);g.quadraticCurveTo(0,hy-7,-3,hy+3);g.closePath();g.fill();g.stroke()}
 else if(t==='helm'){g.fillStyle=C('#aab4c6');circ(1,hy,9.2);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(1,hy,9.2,PI*1.1,PI*1.6);g.arc(1,hy,6,PI*1.6,PI*1.1,true);g.closePath();g.fill();
  g.fillStyle='#14121c';rr(2,hy-2.4,8.4,3,1);g.fill();g.fillStyle=C(st.eye);g.fillRect(5.5,hy-1.6,2.4,1.4);
  g.strokeStyle=C(st.plume||'#d1103a');g.lineWidth=3.4;g.beginPath();g.moveTo(1,hy-9);g.quadraticCurveTo(-6,hy-18,-12,hy-9+Math.sin(T*6)*1.5);g.stroke();g.strokeStyle=ol;g.lineWidth=1.3}
 else if(t==='cap'){g.fillStyle=C('#8e98a8');g.beginPath();g.arc(1,hy-1,9,PI,0);g.closePath();g.fill();g.stroke();g.fillRect(-10,hy-2,22,2.6)}
 else if(t==='skull'){g.fillStyle='#14121c';circ(4.5,hy-1,2.4);g.fill();circ(-1,hy-1,2);g.fill();g.strokeStyle='#5a5448';g.lineWidth=1;g.beginPath();g.moveTo(0,hy+5);g.lineTo(7,hy+5);g.moveTo(2,hy+3.5);g.lineTo(2,hy+6.5);g.moveTo(4.5,hy+3.5);g.lineTo(4.5,hy+6.5);g.stroke();
  g.fillStyle=C(st.eye);circ(4.5,hy-1,1);g.fill();g.strokeStyle='#6a6458';g.beginPath();for(let i=0;i<3;i++){g.moveTo(-7,-30+i*5);g.lineTo(7,-30+i*5)}g.stroke();g.strokeStyle=ol;g.lineWidth=1.3}
 else if(t==='zombie'){g.strokeStyle='#2a3a22';g.lineWidth=1.6;g.beginPath();g.moveTo(-6,hy-7);g.lineTo(-3,hy-11);g.moveTo(0,hy-8);g.lineTo(2,hy-12);g.moveTo(5,hy-7);g.lineTo(8,hy-10);g.stroke();g.lineWidth=1;g.beginPath();g.moveTo(-4,hy+4);g.lineTo(5,hy+3);g.moveTo(-2,hy+2.5);g.lineTo(-2,hy+5.5);g.moveTo(2,hy+2);g.lineTo(2,hy+5);g.stroke();g.strokeStyle=ol;g.lineWidth=1.3}
 else if(t==='sacs'){g.fillStyle=C('#c8ff5a');halo(-7,hy+8,11,'#c8ff5a',.6);circ(-7,hy+7,4+Math.sin(T*5)*.6);g.fill();circ(-9,hy+14,3+Math.sin(T*5+1.5)*.5);g.fill();g.fillStyle='#14121c';g.beginPath();g.ellipse(6,hy+3.5,2.6,2,0,0,TAU);g.fill()}
 else if(t==='band'){g.fillStyle=C('#ffd24a');g.fillRect(-7.5,hy-5,17,3);g.strokeStyle=C('#ffd24a');g.lineWidth=2;g.beginPath();g.moveTo(-7,hy-3.5);g.lineTo(-13,hy-1+Math.sin(T*9)*2);g.stroke();g.strokeStyle=ol;g.lineWidth=1.3}
 else if(t==='mask'){g.fillStyle=C('#f4efe6');g.beginPath();g.ellipse(3,hy,6.2,8,0,0,TAU);g.fill();g.stroke();g.fillStyle='#14121c';g.fillRect(3.5,hy-2.6,4,1.6);g.fillRect(-1,hy-2.6,3,1.6);
  if(st.feather){const fc=['#ff5a3a','#ffd24a','#5ab8ff'];for(let i=0;i<3;i++){g.strokeStyle=C(fc[i]);g.lineWidth=2.6;g.beginPath();g.moveTo(-2+i*3,hy-7);g.lineTo(-7+i*5+Math.sin(T*4+i)*1.6,hy-18);g.stroke()}g.strokeStyle=ol;g.lineWidth=1.3}}
 else if(t==='bald'){g.fillStyle='#ffffff';g.beginPath();g.moveTo(3,hy+4);g.lineTo(4.5,hy+.5);g.lineTo(6,hy+4);g.closePath();g.fill();g.beginPath();g.moveTo(7,hy+4);g.lineTo(8.2,hy+1);g.lineTo(9.4,hy+4);g.closePath();g.fill();g.strokeStyle='#7a3a2a';g.lineWidth=1;g.beginPath();g.moveTo(-3,hy-7);g.lineTo(2,hy-2);g.stroke();g.strokeStyle=ol;g.lineWidth=1.3}
 else if(t==='horns'){g.fillStyle=C('#3a3038');g.beginPath();g.arc(1,hy-1,9.2,PI,0);g.closePath();g.fill();g.stroke();g.fillStyle=C('#efe6d4');for(const s of [-1,1]){g.beginPath();g.moveTo(1+s*7,hy-5);g.quadraticCurveTo(1+s*17,hy-8,1+s*14,hy-19);g.quadraticCurveTo(1+s*10,hy-10,1+s*4,hy-8);g.closePath();g.fill();g.stroke()}}
 else if(t==='hat'){g.fillStyle=C(st.b[0]);g.beginPath();g.moveTo(-10,hy-5);g.quadraticCurveTo(-2,hy-22,-8,hy-30+Math.sin(T*3)*1.5);g.quadraticCurveTo(6,hy-20,12,hy-5);g.closePath();g.fill();g.stroke();g.beginPath();g.ellipse(1,hy-5,14,3.4,0,0,TAU);g.fill();g.stroke();g.fillStyle=C('#ffd24a');g.fillRect(-7,hy-9.5,16,2.4);
  g.fillStyle=C('#f0f0f0');g.beginPath();g.moveTo(-1,hy+5);g.lineTo(9,hy+5);g.lineTo(5,hy+17);g.closePath();g.fill();g.stroke()}}
/* how far a foe moved this frame, scaled so the answer is the same at any frame rate */
const mvd=o=>Math.abs(o.x-(o.px===undefined?o.x:o.px))/((DT*60)||1);
function limb(x0,y0,x1,y1,wd,col,ol){g.strokeStyle=ol;g.lineWidth=wd+2;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=col;g.lineWidth=wd;g.stroke()}
/* a limb of two bones that bends at the joint */
function bone2(sx,sy,hx,hy,L,wd,c1,c2,ol,flip){
 const ax=hx-sx,ay=hy-sy,d=Math.hypot(ax,ay)||.01,l=Math.max(L,d/2+.05),h=Math.sqrt(Math.max(0,l*l-d*d/4))*(flip?-1:1),ex=sx+ax/2-ay/d*h,ey=sy+ay/2+ax/d*h;
 limb(sx,sy,ex,ey,wd,c1,ol);limb(ex,ey,hx,hy,wd*.9,c2,ol)}
/* the weapon hand moves: it bobs at rest, swings with the stride, rises for a wind-up and drives forward in a blow */
function eweap(o,st,ang,C,ol,tall,hx,hy0,sx,sy){
 const fl=o.hf>0,wu=o.s==='wind'||o.s==='throw';
 bone2(sx,sy,hx,hy0,6.6,4.2,C(st.b[0]),C(st.b[1]),ol,1);
 g.save();g.translate(hx,hy0);g.lineCap='round';g.lineWidth=1.3;g.strokeStyle=ol;
 const wp=st.wp;
 if(wp==='bow'){const pl=o.s==='wind'?8:0;g.strokeStyle=C('#8a5a2c');g.lineWidth=3;g.beginPath();g.moveTo(2,-15);g.bezierCurveTo(14-pl*.3,-9,14-pl*.3,9,2,15);g.stroke();g.strokeStyle='#eeeeee';g.lineWidth=1;g.beginPath();g.moveTo(2,-15);g.lineTo(2-pl,0);g.lineTo(2,15);g.stroke();if(pl){g.fillStyle='#d9b27a';g.fillRect(2-pl,-1,22,2);g.fillStyle='#ffffff';g.beginPath();g.moveTo(24-pl,-3);g.lineTo(30-pl,0);g.lineTo(24-pl,3);g.closePath();g.fill();halo(28-pl,0,5+2*Math.sin(T*24),'#ffffff',.8)}}
 else if(wp==='arms'){g.strokeStyle=C(st.sk);g.lineWidth=4.5;g.beginPath();g.moveTo(-2,-2);g.lineTo(14,-4+Math.sin(T*5+o.a)*2);g.moveTo(-6,0);g.lineTo(11,2+Math.sin(T*5+o.a+1)*2);g.stroke()}
 else if(wp==='bomb'){const bz=Math.sin(T*14+o.a)*.6;g.fillStyle=C('#22222a');circ(8,-2+bz,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.3)';circ(5.5,-4.5+bz,2);g.fill();g.strokeStyle='#caa24a';g.lineWidth=1.6;g.beginPath();g.moveTo(11,-8+bz);g.quadraticCurveTo(14+Math.sin(T*9)*1.5,-11,14,-13+bz);g.stroke();
  const fz=o.s==='wind'?4:2.5;halo(14,-14+bz,fz*2.6,'#ffb020',.8);g.fillStyle='#ffd24a';circ(14,-14+bz,fz*(.7+.3*Math.abs(Math.sin(T*30))));g.fill();g.fillStyle='#ffffff';circ(14,-14+bz,fz*.35);g.fill()}
 else if(wp!=='none'){g.rotate(ang);
  if(wp==='club'){g.fillStyle=C('#7a4a22');g.beginPath();g.moveTo(0,-2);g.lineTo(22,-5);g.quadraticCurveTo(29,0,22,5);g.lineTo(0,2);g.closePath();g.fill();g.stroke();g.fillStyle=C('#c8c8c8');circ(20,-4,1.3);g.fill();circ(23,2,1.3);g.fill();circ(16,3,1.2);g.fill()}
  else if(wp==='sword'){g.fillStyle=C('#caa24a');g.fillRect(2,-5,3,10);g.fillStyle=fl?'#ffffff':lg(0,-3,0,3,'#f4f8ff','#8e9ab0');g.beginPath();g.moveTo(5,-2.6);g.lineTo(30,-2);g.lineTo(36,0);g.lineTo(30,2);g.lineTo(5,2.6);g.closePath();g.fill();g.stroke()}
  else if(wp==='rapier'){g.fillStyle=C('#caa24a');g.beginPath();g.arc(3,0,5,-PI/2,PI/2);g.closePath();g.fill();g.stroke();g.strokeStyle=C('#f4f8ff');g.lineWidth=2;g.beginPath();g.moveTo(5,0);g.lineTo(42,0);g.stroke()}
  else if(wp==='dagger'){g.fillStyle=C('#caa24a');g.fillRect(1,-4,2.5,8);g.fillStyle=C('#e8f0ff');g.beginPath();g.moveTo(3.5,-2.4);g.lineTo(18,0);g.lineTo(3.5,2.4);g.closePath();g.fill();g.stroke()}
  else if(wp==='spear'){g.fillStyle=C('#8a6a40');g.fillRect(-12,-1.4,48,2.8);g.fillStyle=C('#ece6d8');g.beginPath();g.moveTo(36,-4);g.lineTo(50,0);g.lineTo(36,4);g.closePath();g.fill();g.stroke()}
  else if(wp==='axe'){g.fillStyle=C('#5a3418');g.fillRect(-8,-2,44,4);g.fillStyle=fl?'#ffffff':lg(26,-16,44,14,'#f6f9fd','#6e7a8c');g.beginPath();g.moveTo(26,-2);g.lineTo(28,-15);g.quadraticCurveTo(44,-16,45,0);g.quadraticCurveTo(44,16,28,15);g.lineTo(26,2);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(26,-2);g.lineTo(18,-10);g.lineTo(18,10);g.lineTo(26,2);g.closePath();g.fill();g.stroke()}
  else if(wp==='staff'){g.fillStyle=C('#5a3a1e');g.fillRect(-14,-1.6,40,3.2);const oc=st.orb||'#ffffff',wd=o.s==='wind',r=4.6+(wd?Math.sin(T*26)*1.5:Math.sin(T*4)*.5);halo(28,0,wd?17+3*Math.sin(T*20):10,oc,wd?1:.7);g.fillStyle=C(oc);circ(28,0,r);g.fill();g.fillStyle='rgba(255,255,255,.75)';circ(26.6,-1.4,r*.34);g.fill();
   /* sparks circle the orb, faster while a spell is gathered */
   g.fillStyle=C(oc);for(let i=0;i<3;i++){const an=T*(wd?11:3.2)+i*2.09+o.a;circ(28+Math.cos(an)*(wd?9:7.4),Math.sin(an)*(wd?9:7.4),1.2);g.fill()}}
  /* a glint runs to the tip while the blow is wound up */
  if(wu&&wp!=='staff'){const L={club:26,sword:34,rapier:40,dagger:17,spear:48,axe:42}[wp]||30,pu=.5+.5*Math.sin(T*22);g.fillStyle='#ffffff';g.globalAlpha*=.6+.4*pu;g.beginPath();g.moveTo(L-5,0);g.lineTo(L,-1.6);g.lineTo(L+5,0);g.lineTo(L,1.6);g.closePath();g.fill();g.beginPath();g.moveTo(L,-5);g.lineTo(L+1.4,0);g.lineTo(L,5);g.lineTo(L-1.4,0);g.closePath();g.fill();g.globalAlpha/=.6+.4*pu}}
 g.restore();
 g.fillStyle=C(st.sk);g.strokeStyle=ol;g.lineWidth=1.1;circ(hx,hy0,2.5);g.fill();g.stroke();g.lineWidth=1.3}
/* things that circle or trail a mini boss: a war banner, rune stones, soul wisps, a scarf, a burning plume. front = the half drawn over the body */
function miniExtra(o,st,C,ol,tall,w2,SHY,hy,front){
 const t=o.t;
 if(t==='warlord'&&!front){const wv0=Math.sin(T*5+o.a)*3,wv1=Math.sin(T*5+o.a+1.3)*3;g.strokeStyle=C('#3a2414');g.lineWidth=2.4;g.beginPath();g.moveTo(-w2+2,SHY+8);g.lineTo(-w2-4,SHY-30);g.stroke();g.strokeStyle=ol;g.lineWidth=1.2;
  g.fillStyle=C('#c0422a');g.beginPath();g.moveTo(-w2-4,SHY-30);g.quadraticCurveTo(-w2-13,SHY-32+wv0,-w2-22,SHY-28+wv1);g.lineTo(-w2-17,SHY-23+wv1);g.lineTo(-w2-23,SHY-17+wv0);g.quadraticCurveTo(-w2-13,SHY-19+wv1*.6,-w2-3,SHY-18);g.closePath();g.fill();g.stroke();g.fillStyle=C('#efe6d4');circ(-w2-12,SHY-24.6+wv0*.5,2.6);g.fill()}
 else if(t==='archmage'||t==='necro'){const col=MB[t].col,n=t==='necro'?2:3;
  for(let i=0;i<n;i++){const an=T*(t==='necro'?1.9:1.5)+i*TAU/n+o.a,sn=Math.sin(an);if((sn>0)!==!!front)continue;const x=1+Math.cos(an)*24,y=-27-tall+sn*7+Math.sin(T*3+i)*2;
   halo(x,y,9,col,.6);
   if(t==='necro'){g.fillStyle=C('#e8f0e0');circ(x,y,3.4);g.fill();g.strokeStyle=ol;g.lineWidth=1;g.stroke();g.fillStyle='#10201a';circ(x-1.1,y-.4,.9);g.fill();circ(x+1.2,y-.4,.9);g.fill();g.strokeStyle=C(col);g.lineWidth=1.6;g.beginPath();g.moveTo(x-Math.cos(an+1.57)*3,y+2);g.lineTo(x-Math.cos(an+1.57)*9,y+3+Math.sin(T*8+i)*1.5);g.stroke()}
   else{g.fillStyle=C(col);g.strokeStyle=ol;g.lineWidth=1;g.beginPath();g.moveTo(x,y-4.6);g.lineTo(x+3,y);g.lineTo(x,y+4.6);g.lineTo(x-3,y);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x-.6,y-2.4,1.2,2.4)}}
  g.strokeStyle=ol;g.lineWidth=1.3}
 else if(t==='duelist'&&!front){g.fillStyle=C('#c81e3a');for(let k=0;k<2;k++){const a0=Math.sin(T*6+o.a+k*1.4)*3,a1=Math.sin(T*6+o.a+k*1.4+1.5)*3.6;g.beginPath();g.moveTo(-2,hy+7.4+k*1.6);g.quadraticCurveTo(-13,hy+5+a0+k*4,-23-k*4,hy+8.6+a1+k*5);g.lineTo(-22-k*4,hy+12+a1+k*5);g.quadraticCurveTo(-12,hy+9+a0+k*4,-2,hy+10.4+k*1.6);g.closePath();g.fill();g.stroke()}}
 else if(t==='champion'&&front){for(let i=0;i<3;i++){const f=Math.abs(Math.sin(T*9+i*1.9+o.a)),x=-1.6-i*3.6,h=7+f*6-i;g.fillStyle=C(i===1?'#ffd24a':'#ff5a3a');g.beginPath();g.moveTo(x-2.3,hy-9.4);g.quadraticCurveTo(x-3-i,hy-9.4-h*.6,x-1.4-i*1.3,hy-9.4-h);g.quadraticCurveTo(x+1.6,hy-9.4-h*.5,x+2.3,hy-9.4);g.closePath();g.fill()}halo(-5,hy-14,11,'#ff8a3a',.5)}}
function human(o,st){
 const fl=o.hf>0,C=c=>fl?'#ffffff':c,ol=fl?'#ffffff':OL,tall=st.wide?4:0,w2=st.wide?12.5:9.5;
 const mvn=mvd(o)>.15,wk=T*11+o.a,sw=mvn?Math.sin(wk):0,cw=mvn?Math.cos(wk):0,br=Math.sin(T*2.4+o.a);
 const wu=o.s==='wind'||o.s==='throw',big=o.mini&&o.s==='wind'&&o.tel==='r',atk=o.af>0,stg=o.s==='stagger';
 const bobY=mvn?-Math.abs(cw)*1.5:br*.6,lean=stg?-.16+Math.sin(T*9+o.a)*.05:(wu?-.13:(atk?.2:(mvn?.09:0))),HIP=-17,SHY=-33.5-tall,hy=-43.5-tall;
 g.lineWidth=1.3;g.strokeStyle=ol;g.lineJoin='round';g.lineCap='round';
 /* cape: three tails that trail when the wearer moves */
 if(st.cape){const c0=Math.sin(T*4+o.a)*3-(mvn?6:0),c1=Math.sin(T*4+o.a+1.2)*3-(mvn?9:0);g.fillStyle=C(st.cape);g.beginPath();g.moveTo(-w2+2,SHY-1+bobY);g.quadraticCurveTo(-w2-11+c0*.5,-22,-w2-9+c0,-3);g.lineTo(-w2-5+c1*.6,-8);g.lineTo(-w2-1+c1*.5,-1);g.lineTo(-w2+2+c0*.2,-8);g.lineTo(-w2+5,-2);g.lineTo(-w2+6,-14);g.closePath();g.fill();g.stroke()}
 /* legs: thigh and shin with a knee, and a boot; a robe sways instead */
 if(st.robe){const h0=Math.sin(T*3+o.a)*1.6+sw*2,h1=Math.sin(T*3+o.a+1.5)*1.6-sw*2;
  g.fillStyle=C('#1a1024');g.beginPath();g.ellipse(-3.6+sw*2.4,.2,3.4,1.7,0,0,TAU);g.ellipse(4+-sw*2.4,.2,3.4,1.7,0,0,TAU);g.fill();
  g.fillStyle=C(st.b[0]);g.beginPath();g.moveTo(-w2+1.4,-20+bobY);g.lineTo(-w2-3+h0,-1);g.quadraticCurveTo(-w2*.4,1.6+h1,0,-.4);g.quadraticCurveTo(w2*.5,1.6-h0,w2+3+h1,-1);g.lineTo(w2-1.4,-20+bobY);g.closePath();g.fill();g.stroke();
  g.strokeStyle=C(st.b[1]);g.lineWidth=1.2;g.beginPath();g.moveTo(-w2-2+h0,-3.4);g.quadraticCurveTo(-w2*.4,-.8+h1,0,-2.8);g.quadraticCurveTo(w2*.5,-.8-h0,w2+2+h1,-3.4);g.stroke();g.strokeStyle=ol;g.lineWidth=1.3}
 else for(const s of [-1,1]){const th=s*sw*.62+(wu||atk?s*.14:0),kn=mvn?Math.max(0,-s*cw)*.95:(wu?.22:0);g.save();g.translate(s*3.6,HIP+bobY*.3);g.rotate(th);
   g.fillStyle=C(s<0?mix(st.b[0],'#000000',.18):st.b[0]);rr(-3.3,-1,6.6,9.8,2.6);g.fill();g.stroke();g.translate(0,8);g.rotate(kn);rr(-2.9,-1,5.8,8.2,2.4);g.fill();g.stroke();
   g.fillStyle=C(mix(st.b[0],'#000000',.42));g.beginPath();g.moveTo(-3.2,5.6);g.lineTo(3,5.6);g.quadraticCurveTo(7.2,6.4,7.4,9.3);g.lineTo(-3.4,9.3);g.closePath();g.fill();g.stroke();g.restore()}
 /* everything above the hips leans and bobs together */
 g.save();g.translate(0,HIP+bobY);g.rotate(lean);g.translate(0,-HIP);
 if(o.mini)miniExtra(o,st,C,ol,tall,w2,SHY,hy,0);
 /* far arm: swings against the stride, lifts for balance in a wind-up */
 {const ba=mvn?-sw*.75:(stg?1.1:(wu?.7:(atk?-.5:.14+br*.05))),sx=-w2+3.4,sy=SHY+1.6;bone2(sx,sy,sx-Math.sin(ba)*11.5,sy+Math.cos(ba)*11.5,6.4,4,C(mix(st.b[0],'#000000',.15)),C(st.b[0]),ol);g.fillStyle=C(st.sk);g.strokeStyle=ol;g.lineWidth=1.1;circ(sx-Math.sin(ba)*11.5,sy+Math.cos(ba)*11.5,2.3);g.fill();g.stroke();g.lineWidth=1.3}
 /* torso: shoulders wider than the waist; the chest rises with each breath */
 {const ch=mvn?0:br*.5;g.fillStyle=fl?'#ffffff':lg(0,SHY-2,0,-12,st.b[1],st.b[0]);g.beginPath();g.moveTo(-w2,SHY);g.quadraticCurveTo(0,SHY-3.2-ch,w2,SHY);g.quadraticCurveTo(w2+1.4+ch*.4,-27,w2-2,-19.4);g.lineTo(w2-1.6,-14.6);g.lineTo(-w2+1.6,-14.6);g.lineTo(-w2+2,-19.4);g.quadraticCurveTo(-w2-1.2,-27,-w2,SHY);g.closePath();g.fill();g.stroke()}
 if(st.arm){g.fillStyle='rgba(255,255,255,.28)';rr(-w2+2.4,SHY+1.4,w2*2-4.8,5.6,2.6);g.fill();g.fillStyle=C('#c8ced8');for(const s of [-1,1]){g.beginPath();g.arc(s*(w2-1.4),SHY+.8,4.3,PI,TAU);g.closePath();g.fill();g.stroke()}}
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-w2+1.9,-18.4,w2*2-3.8,2.8);g.fillStyle=C('#caa24a');g.fillRect(-.4,-18.8,2.8,3.6);
 /* head: nods a beat behind the body and blinks */
 g.save();g.translate(0,SHY-1);g.rotate(-lean*.45+(wu?-.1:0)+(mvn?sw*.03:br*.02));g.translate(0,-(SHY-1)+(mvn?-Math.abs(cw)*.5:Math.sin(T*2.4+o.a-.9)*.5));
 g.fillStyle=C(mix(st.sk,'#000000',.18));rr(-1.4,hy+5,4.8,5,1.5);g.fill();g.stroke();
 if(st.gear!=='helm'){g.fillStyle=C(st.sk);circ(1,hy,7.2);g.fill();g.stroke()}
 g.save();g.translate(1,hy);g.scale(.85,.85);g.translate(-1,-hy);gear(st,hy,C,ol);g.restore();
 if(st.gear!=='helm'&&st.gear!=='skull'&&st.gear!=='mask'){const bl=((T*.31+o.a*.37)%1)<.045;
  if(bl){g.strokeStyle='#111111';g.lineWidth=1.1;g.beginPath();g.moveTo(3,hy-.6);g.lineTo(6.4,hy-.6);g.stroke();g.strokeStyle=ol;g.lineWidth=1.3}
  else{g.fillStyle=C(st.eye);g.beginPath();g.ellipse(4.6,hy-.8,1.8,2.1,0,0,TAU);g.fill();g.fillStyle='#111111';circ(5.2,hy-.8,.95);g.fill()}
  if(wu||atk){g.strokeStyle='#1a1024';g.lineWidth=1.1;g.beginPath();g.moveTo(2.6,hy-3.4);g.lineTo(6.6,hy-2.4);g.stroke();g.strokeStyle=ol;g.lineWidth=1.3}}
 if(o.mini)miniExtra(o,st,C,ol,tall,w2,SHY,hy,1);
 g.restore();
 /* enemy swings alternate between a downward and a rising cut */
 const ap=atk?1-clamp(o.af/.15,0,1):0,dn=(Math.floor(o.x/40+o.a)&1)===0,s0=dn?-1.3:1.2,s1=dn?.9:-1.1,sa2=lerp(s0,s1,ease(ap));
 const hx=wu?(big?2:5):(atk?12:8+(mvn?sw*1.6:0)),hy0=(wu?(big?-39:-31):(atk?-25:-24+(mvn?0:br*.6)))-tall;
 eweap(o,st,wu?(big?-2.6:(dn?-1.1:-.5)):(atk?sa2:.15+Math.sin(T*3+o.a)*.05),C,ol,tall,hx,hy0,w2-3.4,SHY+1.6);
 if(o.guard>0){const gb=Math.sin(T*3+o.a)*.6;g.fillStyle=lg(8,0,22,0,'#8fa6ff','#3a4ea8');g.strokeStyle='#dfe6ff';g.lineWidth=2;g.beginPath();g.moveTo(9,-38-tall+gb);g.lineTo(21,-38-tall+gb);g.lineTo(21,-24+gb);g.quadraticCurveTo(20,-14+gb,15,-11+gb);g.quadraticCurveTo(10,-14+gb,9,-24+gb);g.closePath();g.fill();g.stroke();g.fillStyle='#dfe6ff';circ(15,-27+gb,2.2);g.fill()}
 g.restore()}
/* where an enemy's swing arc is drawn, for the live trail in drawE */
function eSwing(o){
 const st=ES[o.t];if(!(o.af>0))return;
 if(o.t==='wraith'){g.globalAlpha*=clamp(o.af/.15,0,1);for(let i=0;i<3;i++)crescent(14,-6+i*7,26,-.9,.7,i===1?'#ffffff':'#b08aff',1,.2);return}
 if(!st)return;
 const tall=st.wide?4:0,ap=1-clamp(o.af/.15,0,1),dn=(Math.floor(o.x/40+o.a)&1)===0,s0=dn?-1.3:1.2,s1=dn?.9:-1.1,sa2=lerp(s0,s1,ease(ap));
 const hv=o.mini?o.tel==='r':(EN[o.t].dmg||0)>=16,R=clamp((o.reach||60)*.6,38,52),col=o.mini?MB[o.t].col:(hv?'#ff6a55':'#8fdcff'),a0=g.globalAlpha,k=clamp(o.af/.15,0,1);
 g.globalAlpha=a0*k*.35;crescent(10,-25-tall,R*1.15,s0,sa2,col,1,.2);g.globalAlpha=a0*k*.95;crescent(10,-25-tall,R,s0,sa2,col,1,.4);g.globalAlpha=a0*k*.6;crescent(10,-25-tall,R*.76,s0+(dn?.25:-.25),sa2,'#ffffff',1,.16);
 g.globalAlpha=a0;halo(10+Math.cos(sa2)*R,-25-tall+Math.sin(sa2)*R,13,col,k);
 /* sparks fly off the leading edge */
 g.globalAlpha=a0*k;g.strokeStyle='#ffffff';g.lineWidth=1.3;g.lineCap='round';g.beginPath();for(let i=0;i<4;i++){const an=sa2+(dn?1:-1)*(.12+i*.1),r0=R*(.72+hsh(i,o.a|0)*.3),l=5+hsh(i,7)*7;g.moveTo(10+Math.cos(an)*r0,-25-tall+Math.sin(an)*r0);g.lineTo(10+Math.cos(an)*(r0+l),-25-tall+Math.sin(an)*(r0+l))}g.stroke();g.globalAlpha=a0}

/* ---------- special enemies ---------- */
function dSlime(o){
 const fl=o.hf>0,q=o.on?1+Math.sin(T*6+o.a)*.05:1.18,c=['#58d68d','#5ab8e8','#e87ab0'][Math.floor(o.a)%3],wb=Math.sin(T*5+o.a)*1.6,wb2=Math.sin(T*5+o.a+1.7)*1.2;
 g.scale(1/q,q);g.fillStyle=fl?'#ffffff':lg(0,-24,0,0,mix(c,'#ffffff',.35),c,mix(c,'#000000',.3));g.strokeStyle='#143a26';g.lineWidth=1.4;
 g.beginPath();g.moveTo(-16,0);g.bezierCurveTo(-19-wb2*.4,-14,-10+wb,-24,wb*.6,-24);g.bezierCurveTo(10+wb,-24,19+wb2*.4,-14,16,0);g.closePath();g.fill();g.stroke();
 /* bubbles rise inside, a drip runs down the side */
 g.fillStyle='rgba(255,255,255,.32)';for(let i=0;i<3;i++){const u=(T*.45+i*.37+o.a)%1;circ(-8+i*7+Math.sin(T*2+i)*1.5,-3-u*15,(1.2+i*.4)*(1-u*.6));g.fill()}
 g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-6+wb*.3,-17,4,2.4,-.5,0,TAU);g.fill();
 const bl=((T*.4+o.a*.53)%1)<.06,pd=Math.sin(T*1.3+o.a)*.7;
 if(bl){g.lineWidth=1.3;g.beginPath();g.moveTo(1,-12);g.lineTo(7,-12);g.moveTo(-6,-12);g.lineTo(-.4,-12);g.stroke()}
 else{g.fillStyle='#ffffff';circ(4,-12,3.2);g.fill();circ(-3,-12,2.8);g.fill();g.fillStyle='#143a26';circ(5+pd,-12,1.5);g.fill();circ(-2.2+pd,-12,1.3);g.fill()}
 g.lineWidth=1.2;g.beginPath();g.arc(1.5,-7,3,.2,PI-.2);g.stroke();
 const du=(T*.7+o.a)%1;g.fillStyle=fl?'#ffffff':c;g.beginPath();g.ellipse(-15.6,-4+du*3.4,1.6,2.3*(1-du*.5),0,0,TAU);g.fill()}
function dBat(o){
 const f=Math.sin(o.a)*.7,fl=o.hf>0,bb=Math.cos(o.a)*1.2,et=Math.sin(o.a*.5)*.8;g.fillStyle=fl?'#ffffff':'#3a1650';g.strokeStyle='#12061a';g.lineWidth=1;
 for(const s of [-1,1]){g.save();g.scale(s,1);g.translate(0,bb);g.rotate(-f*.6);g.beginPath();g.moveTo(3,-1);g.quadraticCurveTo(12,-12,22,-6);g.lineTo(18,-1);g.lineTo(15,-4);g.lineTo(12,1);g.lineTo(9,-2);g.lineTo(5,3);g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(150,100,180,.7)';g.lineWidth=.7;g.beginPath();g.moveTo(4,-1);g.lineTo(18,-5);g.moveTo(4,-1);g.lineTo(12,-1);g.stroke();g.strokeStyle='#12061a';g.lineWidth=1;g.restore()}
 g.beginPath();g.ellipse(0,bb,6,5.5,0,0,TAU);g.fill();g.stroke();
 g.beginPath();g.moveTo(-4,-4+bb);g.lineTo(-5-et,-10+bb);g.lineTo(-1,-5+bb);g.closePath();g.fill();g.beginPath();g.moveTo(4,-4+bb);g.lineTo(5+et,-10+bb);g.lineTo(1,-5+bb);g.closePath();g.fill();
 g.beginPath();g.moveTo(-2,5+bb);g.lineTo(-2.6,7.6+bb);g.moveTo(2,5+bb);g.lineTo(2.6,7.6+bb);g.stroke();
 g.fillStyle='#ff4466';g.fillRect(-3,-2+bb,2,2);g.fillRect(1,-2+bb,2,2);g.fillStyle='#ffffff';g.fillRect(-1.7,2+bb,1,1.7);g.fillRect(.8,2+bb,1,1.7)}
function dWolf(o){
 const fl=o.hf>0,C=c=>fl?'#ffffff':c,run=mvd(o)>.3,ph=T*16+o.a,cr=o.s==='crouch'?4:0,lp=o.s==='leap',br=Math.sin(T*3+o.a),hb=run?Math.sin(ph*2)*1.2:br*.6;
 g.strokeStyle='#14121c';g.lineWidth=1.3;g.lineJoin='round';
 const tw=Math.sin(T*(run?14:6)+o.a)*(lp?1:3);
 g.fillStyle=C('#5a5e6e');g.beginPath();g.moveTo(-14,-20+cr);g.quadraticCurveTo(-24,-27+cr+tw*.6,-30,-19+cr+tw);g.quadraticCurveTo(-25,-15+cr+tw*.6,-13,-15+cr);g.closePath();g.fill();g.stroke();
 g.fillStyle=C('#c8ccd8');g.beginPath();g.moveTo(-30,-19+cr+tw);g.quadraticCurveTo(-27,-23+cr+tw,-25,-21.4+cr+tw*.8);g.quadraticCurveTo(-26,-17.6+cr+tw*.8,-30,-19+cr+tw);g.fill();
 for(let i=0;i<4;i++){const sw=lp?(i<2?-.9:.9):(run?Math.sin(ph+i*1.6)*.7:0);g.save();g.translate([-11,-6,7,12][i],-12+cr);g.rotate(sw);g.fillStyle=C(i%2?'#4a4e5c':'#6a6e7e');rr(-2.2,0,4.4,12-cr,2);g.fill();g.stroke();g.fillStyle=C('#3a3e4a');rr(-2.4,9.4-cr,5.8,2.8,1.3);g.fill();g.restore()}
 g.fillStyle=fl?'#ffffff':lg(0,-26,0,-8,'#8a8ea0','#5a5e6e');g.beginPath();g.ellipse(0,-17+cr,16,8+br*.5,0,0,TAU);g.fill();g.stroke();
 g.fillStyle=C('#6a6e7e');g.beginPath();for(let i=0;i<5;i++){const x=-10+i*5;g.moveTo(x-2.4,-23.4+cr);g.lineTo(x-.6,-27.6+cr-(run?Math.sin(ph+i)*.9:br*.4));g.lineTo(x+2,-23.6+cr)}g.fill();
 g.save();g.translate(15,-23+cr+hb);g.rotate(o.s==='crouch'?.25:(lp?-.2:(run?Math.sin(ph)*.05:0)));
 const ef=Math.sin(T*7+o.a)>.9?1:0,open=lp||o.s==='crouch';
 g.fillStyle=C('#7a7e90');g.beginPath();g.moveTo(-6,-5);g.lineTo(-4-ef,-12);g.lineTo(0,-6);g.lineTo(3+ef,-11);g.lineTo(5,-4);g.lineTo(14,0);g.lineTo(13,open?2.6:4);g.lineTo(2,open?4.6:6);g.lineTo(-6,3);g.closePath();g.fill();g.stroke();
 if(open){g.fillStyle=C('#5a5e6e');g.beginPath();g.moveTo(1.6,4.4);g.lineTo(12,7);g.lineTo(3,8.4);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffff';g.beginPath();g.moveTo(6,3.4);g.lineTo(7.4,6.2);g.lineTo(8.8,3.2);g.closePath();g.fill();g.beginPath();g.moveTo(9.6,3);g.lineTo(10.6,5.4);g.lineTo(11.8,2.8);g.closePath();g.fill()}
 g.fillStyle='#ffd24a';g.fillRect(3,-3,2.4,2);g.fillStyle='#111111';g.fillRect(12,0,2,2);
 g.restore()}
function dHarpy(o){
 const fl=o.hf>0,C=c=>fl?'#ffffff':c,fp=Math.sin(o.a)*.8,sw=o.s==='swoop',hw=Math.sin(T*9+o.a)*2;
 g.strokeStyle='#1a1024';g.lineWidth=1.3;g.lineJoin='round';if(!sw)g.translate(0,Math.cos(o.a)*1.4);
 const wing=(a,c)=>{g.save();g.translate(-2,-6);g.rotate(a);g.fillStyle=C(c);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-14,-22,-34,-14);g.lineTo(-27,-9);g.lineTo(-30,-3);g.lineTo(-21,-3);g.lineTo(-22,3);g.lineTo(-12,1);g.closePath();g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1;g.beginPath();g.moveTo(-3,-2);g.quadraticCurveTo(-14,-16,-28,-12);g.stroke();g.strokeStyle='#1a1024';g.lineWidth=1.3;g.restore()};
 g.fillStyle=C('#5a3a8a');for(let i=0;i<3;i++){g.save();g.translate(-4,10);g.rotate(.5+i*.32+Math.sin(T*6+o.a+i)*.13);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-3,7,-1,13);g.quadraticCurveTo(3,7,2,0);g.closePath();g.fill();g.stroke();g.restore()}
 wing(sw?.9:fp*.9+.2,'#5a3a8a');
 g.fillStyle=fl?'#ffffff':lg(0,-12,0,12,'#b08ae0','#6a4aa0');g.beginPath();g.ellipse(0,2,7,11,.25,0,TAU);g.fill();g.stroke();
 const tc=Math.sin(T*5+o.a)*1.3;g.strokeStyle=C('#e0b040');g.lineWidth=2;g.beginPath();g.moveTo(2,11);g.lineTo(sw?12:5+tc,sw?16:19);g.moveTo(-2,11);g.lineTo(sw?8:tc,sw?19:20);g.stroke();g.strokeStyle='#1a1024';g.lineWidth=1.3;
 g.fillStyle=C('#f0d0c0');circ(4,-11,6);g.fill();g.stroke();
 g.fillStyle=C('#e04a7a');g.beginPath();g.moveTo(-2,-13);g.quadraticCurveTo(-10-hw*.4,-20,-12-hw,-8+hw*.5);g.quadraticCurveTo(-6,-10,-1,-8);g.closePath();g.fill();g.beginPath();g.moveTo(2,-16);g.quadraticCurveTo(-4-hw*.3,-21,-7-hw*.6,-15);g.quadraticCurveTo(-2,-15,2,-13.6);g.closePath();g.fill();
 g.fillStyle='#e0b040';g.beginPath();g.moveTo(9,-11);g.lineTo(sw?15:14,-9);g.lineTo(9,sw?-6.6:-8);g.closePath();g.fill();
 if(((T*.35+o.a*.4)%1)<.05){g.strokeStyle='#111111';g.beginPath();g.moveTo(5,-12);g.lineTo(7.4,-12);g.stroke()}else{g.fillStyle='#111111';circ(6,-12,1.1);g.fill()}
 wing(sw?.5:fp*.9-.1,'#7a54b8')}
function dWraith(o){
 const fl=o.hf>0,C=c=>fl?'#ffffff':c,ph=o.phz;
 g.globalAlpha*=ph?.38:1;g.strokeStyle='#0a0614';g.lineWidth=1.3;g.lineJoin='round';
 g.fillStyle=C('#2a2048');g.beginPath();g.moveTo(-4,-22);g.quadraticCurveTo(-14,-30+Math.sin(T*5+o.a)*3,-21,-22+Math.sin(T*5+o.a+1)*4);g.quadraticCurveTo(-12,-21,-8,-15);g.closePath();g.fill();g.stroke();
 g.fillStyle=fl?'#ffffff':lg(0,-24,0,26,'#4a3a72','#141024');
 g.beginPath();g.moveTo(-2,-24);g.quadraticCurveTo(12,-23,12,-4);g.lineTo(13,16);
 for(let i=1;i<=6;i++)g.lineTo(13-i*4.33,(i%2?25:17)+Math.sin(T*6+i+o.a)*2.5);
 g.lineTo(-13,16);g.lineTo(-12,-4);g.quadraticCurveTo(-13,-22,-2,-24);g.closePath();g.fill();g.stroke();
 g.strokeStyle='rgba(160,140,220,.3)';g.lineWidth=1;g.beginPath();g.moveTo(-6,-2);g.quadraticCurveTo(-7,8,-5,15);g.moveTo(5,-1);g.quadraticCurveTo(7,8,6,15);g.stroke();g.strokeStyle='#0a0614';g.lineWidth=1.3;
 g.fillStyle='#05030a';g.beginPath();g.ellipse(3,-11,6.5,8,0,0,TAU);g.fill();
 const ec=ph?'#8ad8ff':'#ff4a6a',fk=.75+.25*Math.sin(T*13+o.a);halo(3.4,-12,8,ec,.7*fk);g.fillStyle=ec;circ(5.5,-12,1.6);g.fill();circ(1,-12,1.4);g.fill();
 /* bony hands drift beside the robe; one rises before a strike */
 for(const s of [-1,1]){const hx=s>0?15:-16,hy=3+Math.sin(T*3+o.a+s)*3-(o.s==='wind'&&s>0?12:0);g.strokeStyle=C('#c8c0e0');g.lineWidth=1.5;g.lineCap='round';g.beginPath();g.moveTo(hx-s*3,hy+1);g.lineTo(hx,hy);g.lineTo(hx+s*5,hy+1);g.moveTo(hx,hy);g.lineTo(hx+s*5.4,hy-2.6);g.moveTo(hx,hy);g.lineTo(hx+s*4.6,hy+3.8);g.stroke()}
 g.strokeStyle='#0a0614';g.lineWidth=1.3}
function dGolem(o){
 const fl=o.hf>0,C=c=>fl?'#ffffff':c,core=o.ph>1?'#ff8a3a':'#5ae8e0',ol='#14181c';
 g.lineWidth=1;g.strokeStyle=ol;g.lineJoin='round';
 if(o.roll){g.save();g.translate(0,-20);g.rotate(T*14);g.fillStyle=fl?'#ffffff':radg(-5,-5,2,22,'#a8aeb6','#5c626a');circ(0,0,20);g.fill();g.stroke();g.strokeStyle=C('#3a4046');g.beginPath();g.moveTo(-14,-6);g.lineTo(-2,2);g.lineTo(4,-10);g.moveTo(6,12);g.lineTo(12,2);g.stroke();halo(0,0,12,core,.8);g.fillStyle=core;circ(0,0,5);g.fill();g.restore();return}
 const wu=o.s==='wind'&&(o.mv===MV.smash||o.mv===MV.boulder),mvn=mvd(o)>.1,st=mvn?Math.sin(T*6+o.a):0,br=Math.sin(T*2+o.a);
 /* shards of rock orbit the body: the far half is drawn first */
 const shard=front=>{for(let i=0;i<3;i++){const an=T*1.2+i*2.09+o.a,sn=Math.sin(an);if((sn>0)!==front)continue;g.save();g.translate(Math.cos(an)*27,-30+sn*6+Math.sin(T*2+i)*2);g.rotate(T*2+i);g.fillStyle=C(front?'#a0a6ae':'#6c727a');g.beginPath();g.moveTo(-3.4,0);g.lineTo(0,-4);g.lineTo(3.6,-.6);g.lineTo(1,3.6);g.closePath();g.fill();g.stroke();g.restore()}};
 shard(false);
 g.fillStyle=C('#5c626a');rr(-13,-12-Math.max(0,st)*3,10,12+Math.max(0,st)*3,2);g.fill();g.stroke();rr(3,-12-Math.max(0,-st)*3,10,12+Math.max(0,-st)*3,2);g.fill();g.stroke();
 g.save();g.translate(0,br*.6-Math.abs(st)*1.2);
 g.fillStyle=fl?'#ffffff':lg(0,-42,0,-10,'#a8aeb6','#5c626a');g.beginPath();g.moveTo(-16,-12);g.lineTo(-18,-34);g.lineTo(-8,-42);g.lineTo(10,-42);g.lineTo(18,-32);g.lineTo(15,-12);g.closePath();g.fill();g.stroke();
 g.strokeStyle=C('#3a4046');g.beginPath();g.moveTo(-10,-36);g.lineTo(-4,-28);g.lineTo(-8,-20);g.moveTo(8,-38);g.lineTo(5,-30);g.stroke();
 const cr=4+Math.sin(T*5)*.8;halo(1,-26,cr*3.2,core,.75);g.fillStyle=core;circ(1,-26,cr);g.fill();g.fillStyle='rgba(255,255,255,.7)';circ(0,-27,cr*.36);g.fill();g.strokeStyle=ol;
 const hd=Math.sin(T*1.3+o.a)*1.4;g.fillStyle=C('#8a9098');rr(-6+hd,-52,13,11,2);g.fill();g.stroke();g.fillStyle=core;g.fillRect(1+hd,-48,2.5,2.5);g.fillRect(-3+hd,-48,2.5,2.5);
 const aa=wu?-2:Math.sin(T*2+o.a)*.14+st*.2;
 for(const s of [-1,1]){g.save();g.translate(s*17,-36);g.rotate(s>0?aa:-aa*.6);g.fillStyle=C(s>0?'#8a9098':'#6c727a');rr(-5,0,10,20,3);g.fill();g.stroke();circ(0,24,7.5);g.fill();g.stroke();g.strokeStyle=C('#3a4046');g.beginPath();g.moveTo(-3,22);g.lineTo(1,26);g.stroke();g.strokeStyle=ol;g.restore()}
 g.fillStyle=C('#5a8a4a');circ(-12,-38,3);g.fill();circ(12,-36,2.4);g.fill();g.strokeStyle=C('#5a8a4a');g.lineWidth=1.6;g.beginPath();g.moveTo(-13,-36);g.quadraticCurveTo(-16+br*1.5,-31,-14+br*2,-27);g.stroke();g.lineWidth=1;g.strokeStyle=ol;
 g.restore();shard(true)}
function eBody(o){switch(o.t){case'slime':dSlime(o);break;case'bat':dBat(o);break;case'wolf':dWolf(o);break;case'harpy':dHarpy(o);break;case'wraith':dWraith(o);break;case'golem':dGolem(o);break;case'totem':dTotem(o);break;default:human(o,ES[o.t])}}
/* each foe is painted into its own small picture 30 times a second, and at once when its state changes (its limbs move at that rate); every frame in between only copies it.
   The picture also gives the coloured outline that marks a wind-up, built from the figure's own silhouette instead of a blur. */
const EX=60,EY=92,EW=144,EH=124,TELC={r:'#ff3830',s:'#cd6eff',w:'#46cdff'};
function eSprite(o){
 const q=S*(o.sc||1);let sp=o.sv;
 if(!sp||sp.q!==q){const c=document.createElement('canvas');c.width=Math.round(EW*q);c.height=Math.round(EH*q);sp=o.sv={c,x:c.getContext('2d'),q,t:-9,k:'',h:null,hk:''}}
 const key=o.s+(o.hf>0?'h':'')+(o.af>0?'a':'')+(o.guard>0?'g':'')+(o.ph||0)+(o.phz?'p':'')+(o.roll?'r':'');
 if(T-sp.t>=1/30-.0004||T<sp.t||key!==sp.k){sp.t=T;sp.k=key;const x=sp.x,o0=g;x.setTransform(q,0,0,q,EX*q,EY*q);x.clearRect(-EX,-EY,EW,EH);x.globalAlpha=1;x.globalCompositeOperation='source-over';g=x;
  try{if(o.t==='tgob'){g.fillStyle='#b8863a';g.strokeStyle='#1a1024';g.lineWidth=1.3;circ(-13,-24+Math.sin(T*9+o.a)*1.2,10);g.fill();g.stroke();g.fillStyle='#ffd24a';circ(-9,-34,2.4);g.fill();circ(-15,-35,2);g.fill()}eBody(o)}finally{g=o0}}
 return sp}
function eOutline(sp,col){
 const key=col+sp.t;if(sp.hk===key)return sp.h;
 const w=sp.c.width,hh=sp.c.height;
 if(!sp.h){sp.h=document.createElement('canvas');sp.h.width=w;sp.h.height=hh;sp.hx=sp.h.getContext('2d');sp.m=document.createElement('canvas');sp.m.width=w;sp.m.height=hh;sp.mx=sp.m.getContext('2d')}
 const m=sp.mx,h=sp.hx;m.globalCompositeOperation='copy';m.drawImage(sp.c,0,0);m.globalCompositeOperation='source-in';m.fillStyle=col;m.fillRect(0,0,w,hh);
 h.clearRect(0,0,w,hh);for(const ra of [[5.4,.3],[2.7,.9]]){h.globalAlpha=ra[1];const d=ra[0]*S;for(let i=0;i<8;i++)h.drawImage(sp.m,Math.cos(i*PI/4)*d,Math.sin(i*PI/4)*d)}
 h.globalAlpha=1;sp.hk=key;return sp.h}
function drawE(o){
 if(o.inv||o.x<cam-90||o.x>cam+W+90)return;
 const sc=o.sc||1,fl=FLY[o.t],dn=o.s==='down',sy=dn?.3:(o.duck>0?.6:1),ga=g.globalAlpha;
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(o.x,fl?G+2:o.y+2,(fl?10:15)*sc,4,0,0,TAU);g.fill();
 const wsg=!o.dl&&!dn&&(o.s==='wind'||o.s==='crouch'||o.s==='throw'),tlg=o.mini?o.tel:(o.t!=='sniper'&&(EN[o.t].dmg||0)>=16?'r':'w'),gcol=TELC[tlg]||TELC.w;
 /* the sniper's aim: a thin line that follows you, then stops, flashes and thickens just before it looses */
 if(o.t==='sniper'&&o.s==='wind'&&!dn){const lk=o.tm<=SNL,bx=o.x+o.f*14,by=o.y-30,c=Math.cos(o.an),s=Math.sin(o.an);g.save();g.lineCap='round';
  g.strokeStyle=lk?(Math.sin(T*50)>0?'rgba(255,255,255,.95)':'rgba(255,210,74,.95)'):'rgba(255,80,60,'+(.25+.45*clamp(1-(o.tm-SNL)/(SNA-SNL),0,1)).toFixed(2)+')';g.lineWidth=lk?2.6:1.2;
  g.setLineDash(lk?[]:[10,6]);g.lineDashOffset=-T*60;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+c*1400,by+s*1400);g.stroke();g.setLineDash([]);g.restore()}
 const sp=eSprite(o),dw=sp.c.width/sp.q,dh=sp.c.height/sp.q,X=Math.round(o.x*S)/S,Y=Math.round(o.y*S)/S;
 /* fast movers leave afterimages; special wind-ups draw a rune circle, heavy ones crack the ground */
 if(!o.dl&&!dn&&o.hx&&o.hx.length>=8&&mvd(o)>5.5){for(const n of [0,4]){g.save();g.globalAlpha=ga*(n?.3:.14);g.translate(o.hx[n],o.hx[n+1]);g.scale(o.f*sc,sc*sy);g.drawImage(sp.c,-EX,-EY,dw,dh);g.restore()}g.globalAlpha=ga}
 if(wsg&&o.mini&&!fl){const gy=o.y+2;
  if(tlg==='s'){g.strokeStyle='rgba(205,110,255,.85)';g.lineWidth=2;g.setLineDash([7,5]);g.lineDashOffset=-T*40;g.beginPath();g.ellipse(o.x,gy,44*sc,9*sc,0,0,TAU);g.stroke();g.lineDashOffset=T*40;g.beginPath();g.ellipse(o.x,gy,30*sc,6*sc,0,0,TAU);g.stroke();g.setLineDash([]);g.lineDashOffset=0;pillar(o.x,gy,50*sc,70*sc,'#cd6eff',.35+.2*Math.sin(T*12))}
  else if(tlg==='r'){g.strokeStyle='rgba(255,90,60,'+(.5+.4*Math.sin(T*24)).toFixed(2)+')';g.lineWidth=2.4;g.lineCap='round';g.beginPath();for(let i=0;i<6;i++){const dx=(i-2.5)*16*sc,l=8+hsh(i,Math.floor(T*12))*12;g.moveTo(o.x+dx,gy);g.lineTo(o.x+dx*1.25,gy-l)}g.stroke()}}
 g.save();g.translate(X+(o.hf>0?(rnd()-.5)*3:0),Y);
 if(o.s==='roar'){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=MB[o.t].col;g.lineWidth=3;g.globalAlpha=.6;circ(0,-24*sc,(40+((T*90)%40))*sc*.6);g.stroke();circ(0,-24*sc,(40+((T*90+20)%40))*sc*.6);g.stroke();g.restore()}
 g.scale(o.f*sc,sc*sy);
 if(o.af>0)g.translate(7*clamp(o.af/.15,0,1),0);else if(wsg)g.translate(-3-Math.sin(T*40)*.8,0);   /* lunge into the blow; lean back and tremble while winding up */
 if(wsg){const pu=.6+.4*Math.sin(T*20);halo(0,fl?0:-22,46,gcol,.5*pu);g.globalAlpha=ga*(.5+.5*pu);g.drawImage(eOutline(sp,gcol),-EX,-EY,dw,dh);g.globalAlpha=ga}
 g.drawImage(sp.c,-EX,-EY,dw,dh);
 if(o.af>0&&!o.dl)eSwing(o);
 for(let i=0;i<(o.stuck||0);i++){g.save();g.translate(-3+i*7,fl?-2:-27);g.rotate(-.9+i*.5);g.fillStyle='#e8f0ff';g.fillRect(0,-1.2,9,2.4);g.fillStyle='#caa24a';g.fillRect(8,-3,2,6);g.fillStyle='#3a2414';g.fillRect(10,-1.5,6,3);g.restore()}
 g.restore();g.globalAlpha=ga;
 const top=o.y-(fl?26:(o.t==='slime'?30:o.t==='wolf'?36:o.t==='golem'?58:o.t==='totem'?74:(ES[o.t]&&ES[o.t].wide?62:58)))*sc*sy-6;
 if(!o.mini&&o.hp<o.mh&&!dn&&!o.dl){const bw=30*Math.max(1,sc);g.fillStyle='rgba(10,6,20,.7)';rr(o.x-bw/2-1,top-1,bw+2,6,3);g.fill();g.fillStyle='#ff4d6d';rr(o.x-bw/2,top,bw*clamp(o.hp/o.mh,0,1),4,2);g.fill();
  let ix=o.x+bw/2+5;if(o.bl>0){g.fillStyle='#e0304a';circ(ix,top+2,2.4);g.fill();ix+=6}if(o.bn>0){g.fillStyle='#ff9a3a';circ(ix,top+2,2.4);g.fill();ix+=6}if(o.ch>0){g.fillStyle='#8ad8ff';circ(ix,top+2,2.4);g.fill()}}
 g.textAlign='center';g.font='bold 24px '+FD;g.lineWidth=4;g.strokeStyle='#000000';
 const ws=o.s==='wind'||o.s==='crouch'||o.s==='throw';
 if(ws){const tl=o.mini?o.tel:'w',t=tl==='r'?'!!':tl==='s'?'✦':'!';
  if(wsg){const pu=.6+.4*Math.sin(T*20);g.strokeStyle='rgba(8,6,20,.55)';g.lineWidth=5;g.beginPath();g.ellipse(o.x,cy(o)-4,25*sc,31*sc,0,0,TAU);g.stroke();g.globalAlpha=ga*pu;g.strokeStyle=gcol;g.lineWidth=3;g.stroke();g.globalAlpha=ga;g.lineWidth=4;g.strokeStyle='#000000';halo(o.x,top-12,20,gcol,.8)}
  g.fillStyle=tl==='r'?'#ff3b3b':tl==='s'?'#c58bff':'#ffffff';g.strokeText(t,o.x,top-4);g.fillText(t,o.x,top-4)}
 else if(o.s==='stagger'){g.fillStyle='#ffd24a';g.strokeText('✦',o.x,top-4);g.fillText('✦',o.x,top-4)}
 runEnemyFx(o,top)}

/* ---------- Count Carmine: a floating duellist whose cape tails, legs, off hand, cravat, hair and head all move on their own ---------- */
function drawB(){
 const s=B.s;
 /* Circle of Blood: dashed red lines where the walls will rise, then two walls of blood up the whole hall */
 if(B.cg&&s!=='dying'&&!drawB.gh)for(const x of [B.cg.l,B.cg.r]){if(x<0||x>WW)continue;const c=B.cg,pu=.5+.5*Math.sin(T*20);
  if(c.w>0){const p=1-c.w/c.wm;g.strokeStyle=hexA(TELC.r,.45+.45*pu);g.lineWidth=3;g.setLineDash([10,8]);g.lineDashOffset=-T*40;g.beginPath();g.moveTo(x,G);g.lineTo(x,0);g.stroke();g.setLineDash([]);g.lineDashOffset=0;pillar(x,G+2,30,(G-20)*p,TELC.r,.35+.4*p)}
  else{g.fillStyle=hexA(BRED,.35);g.fillRect(x-7,0,14,G);pillar(x,G+2,34,G+10,BRED,.85);pillar(x,G+2,10,G+10,'#ffffff',.5);halo(x,G-30,40,BRED,.3+.7*pu)}}
 if(!drawB.gh&&(s==='strike'||s==='grab2'||s==='dive3'||s==='sm2'||s==='fl2')){drawB.gh=1;const x0=B.x,y0=B.y,dv=s==='dive3';
  for(let n=2;n>=1;n--){if(s==='sm2'){B.x=x0-(B.svx||0)*.03*n;B.y=y0-(B.svy||0)*.03*n}else{B.x=x0-(dv?0:B.f*n*30);B.y=y0-(dv?n*46:0)}g.globalAlpha=.3/n;drawB()}B.x=x0;B.y=y0;g.globalAlpha=1;drawB.gh=0}
 if(s==='tp'){for(let i=0;i<6;i++){g.save();g.translate(B.x+Math.cos(T*9+i*1.05)*34,B.y-16+Math.sin(T*11+i*1.3)*26);g.scale((i%2?1:-1)*1.1,1.1);dBat({a:T*40+i*2,hf:0});g.restore()}}
 if(s==='swarm2'){g.fillStyle='rgba(255,59,92,.4)';g.beginPath();g.ellipse(B.x,G+1,46,7,0,0,TAU);g.fill();
  for(let i=0;i<12;i++){g.save();g.translate(B.x-B.sd*i*7.4+Math.sin(T*30+i)*6,G-22-(i%4)*13+Math.cos(T*26+i*2)*7);g.scale(B.sd*1.35,1.35);dBat({a:T*40+i*2,hf:0});g.restore()}return}
 const fl=B.hf>0,C=c=>fl?'#ffffff':c,ol=fl?'#ffffff':'#12060c',w=s==='wind',st=s==='strike',fin=B.kind==='final'&&(w||st),vx=s==='vortex',gb=s==='grab1'||s==='grab2'||vx;
 const up=s==='cast'||s==='stars'||s==='cheq'||s==='rise'||s==='floor'||s==='geyser'||s==='tide'||vx||s==='swarm1'||s==='lance'||s==='mirror'||s==='nova1'||s==='nova2'||s==='brand'||s==='duel',cr=s==='sm1'||s==='sm3',air=s==='sm2'||s==='dive3',nova=s==='nova1'||s==='nova2';
 if(s==='dive2'){g.fillStyle='rgba(255,59,92,.42)';g.beginPath();g.ellipse(B.dx,G,br(110),10,0,0,TAU);g.fill()}   /* drawn as wide as the landing really hits */
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(B.x,Math.min(G,B.base+34)+2,20,5,0,0,TAU);g.fill();
 g.save();g.translate(B.x,B.y);
 if(B.ph===3||s==='dying'||gb||nova)halo(0,-10,nova?110:80,gb?'#be6eff':'#ff2846',nova?.55+.2*Math.sin(T*16):.4);
 /* in the Eclipse three bats circle him */
 if(B.ph===3&&!drawB.gh&&s!=='dying'&&s!=='tp')for(let i=0;i<3;i++){const an=T*2.4+i*2.09;g.save();g.translate(Math.cos(an)*36,-14+Math.sin(an)*12);g.scale(Math.sin(an)>0?-.8:.8,.8);dBat({a:T*30+i*2,hf:0});g.restore()}
 g.scale(B.f,1);
 if(cr){g.translate(0,34);g.scale(1.08,.84);g.translate(0,-34)}
 if(s==='sm2')g.rotate(clamp((B.svx||0)*B.f*.0007,-.45,.45));
 if(s==='tp')g.globalAlpha=.2+Math.abs(Math.sin(T*30))*.3;else if(s==='dying')g.globalAlpha=clamp(B.t/2.4,0,1);
 g.lineWidth=1.5;g.strokeStyle=ol;g.lineJoin='round';g.lineCap='round';
 const cw=Math.sin(T*5)*4,cw2=Math.sin(T*5+1.4)*4,lift=air?-22:(cr?6:0);
 /* cape: five tails that ripple one after another, and stream upwards in a fall */
 g.fillStyle=fl?'#ffffff':lg(-50,0,10,0,'#2a0612','#7a1030');
 g.beginPath();g.moveTo(-4,-34);g.quadraticCurveTo(-30,-30+lift*.4,-48,6+cw+lift);g.lineTo(-38,1+cw2*.5+lift*.9);g.lineTo(-31,18+cw*.6+lift*.9);g.lineTo(-22,7+cw2*.4+lift*.7);g.lineTo(-14,24+cw*.5+lift*.6);g.lineTo(-6,10+lift*.4);g.lineTo(6,24+cw2*.5+lift*.3);g.lineTo(10,-30);g.closePath();g.fill();g.stroke();
 g.fillStyle=C('#4a0a1c');g.beginPath();g.moveTo(-6,-30);g.quadraticCurveTo(-24,-22+lift*.3,-36,2+cw2*.5+lift*.8);g.lineTo(-22,7+cw2*.4+lift*.7);g.lineTo(-10,-8);g.closePath();g.fill();
 /* legs dangle and sway as he hovers, trail in a lunge, tuck for the smash */
 const ls=Math.sin(T*2.2)*.09+(st?-.5:0)+(air?.45:0);
 for(const q of [-1,1]){g.save();g.translate(q*3.8,6);g.rotate(ls*(q>0?1:.6)+q*.05+(cr?q*.35:0));g.fillStyle=C(q<0?'#16070c':'#22090f');rr(-3,0,6,cr?10:15,2.4);g.fill();g.stroke();g.translate(0,cr?9:14);g.rotate(cr?.5:.12);g.fillStyle=C('#0c0406');g.beginPath();g.moveTo(-3,-1);g.lineTo(3,-1);g.lineTo(4,5);g.quadraticCurveTo(9,6.4,10,10);g.lineTo(-3.4,10);g.closePath();g.fill();g.stroke();g.fillStyle=C('#caa24a');g.fillRect(-3.2,-1.4,6.6,1.8);g.restore()}
 /* off hand: rests at his side, lifts to cast */
 const oh=up?[-5+Math.sin(T*7)*1.5,-53]:(w?[-16,-14]:(air?[-15,-42]:[-13+Math.sin(T*2.5),-6+Math.sin(T*3)*1.2]));
 bone2(-8,-28,oh[0],oh[1],11,4.6,C('#5a0e22'),C('#7a1030'),ol);g.fillStyle=C('#f4f0f4');g.strokeStyle=ol;g.lineWidth=1.1;circ(oh[0],oh[1],2.8);g.fill();g.stroke();g.lineWidth=1.5;
 if(up)halo(oh[0],oh[1]-3,16+4*Math.sin(T*18),gb?'#c58bff':'#ff3b5c',.9);
 /* tailcoat with lapels, gold buttons, a sash and epaulettes */
 g.fillStyle=fl?'#ffffff':lg(0,-36,0,14,'#b01e44','#5a0e22');
 g.beginPath();g.moveTo(-11,-33);g.quadraticCurveTo(0,-37,11,-33);g.quadraticCurveTo(12.6,-18,8.4,-7);g.lineTo(12+cw2*.3,12);g.lineTo(3,8.6);g.lineTo(0,2.4);g.lineTo(-3,8.6);g.lineTo(-12-cw*.3,12);g.lineTo(-8.4,-7);g.quadraticCurveTo(-12.6,-18,-11,-33);g.closePath();g.fill();g.stroke();
 g.fillStyle=C('#2a0612');g.beginPath();g.moveTo(-6,-34.6);g.lineTo(0,-20);g.lineTo(-1.6,-34.8);g.closePath();g.fill();g.beginPath();g.moveTo(6,-34.6);g.lineTo(0,-20);g.lineTo(1.6,-34.8);g.closePath();g.fill();
 g.fillStyle=C('#caa24a');for(let i=0;i<3;i++){circ(0,-16+i*6.5,1.5);g.fill()}g.fillRect(-8.6,-8.6,17.2,2.2);
 for(const q of [-1,1]){g.beginPath();g.ellipse(q*9.6,-32.6,3.6,2,q*.3,0,TAU);g.fill();g.stroke()}
 {const cf=Math.sin(T*6)*1.2;g.fillStyle=C('#f4f0f4');g.beginPath();g.moveTo(-4,-35);g.lineTo(4,-35);g.lineTo(2.6+cf*.4,-27);g.lineTo(cf*.3,-24.4);g.lineTo(-2.6+cf*.4,-27);g.closePath();g.fill();g.stroke();g.fillStyle='#ff2d55';circ(0,-31.6,1.5);g.fill()}
 /* head: collar wings, pointed ear, swept hair with a loose strand, a burning eye, fangs and a smirk */
 g.save();g.translate(0,-36);g.rotate(w?-.12:(up?.1:(cr?.14:0)));g.translate(0,36+Math.sin(T*3-.8)*.8);
 g.fillStyle=C('#1a060c');g.beginPath();g.moveTo(-11,-33);g.lineTo(-19,-52);g.lineTo(-3,-36);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(11,-33);g.lineTo(18,-51);g.lineTo(3,-36);g.closePath();g.fill();g.stroke();
 g.fillStyle=C('#7a1030');g.beginPath();g.moveTo(-10,-34);g.lineTo(-16,-47);g.lineTo(-4.6,-36.4);g.closePath();g.fill();
 g.fillStyle=C('#f1e4ea');g.beginPath();g.moveTo(-7.4,-47);g.lineTo(-12.8,-51.4);g.lineTo(-8.6,-43.4);g.closePath();g.fill();g.stroke();g.beginPath();g.ellipse(0,-45,9.6,10.4,0,0,TAU);g.fill();g.stroke();
 g.fillStyle=C('#14060c');g.beginPath();g.arc(0,-46,10.2,PI*.96,PI*2.04);g.quadraticCurveTo(5,-51,1,-48.4);g.quadraticCurveTo(-5,-51,-10.2,-44.6);g.closePath();g.fill();
 {const hs=Math.sin(T*4.4)*1.6;g.strokeStyle=C('#14060c');g.lineWidth=1.6;g.beginPath();g.moveTo(3,-54.6);g.quadraticCurveTo(9+hs,-55,10.6+hs,-49);g.stroke();
  g.lineWidth=1.2;g.beginPath();g.moveTo(1.6,-47.6);g.lineTo(7.4,w||st||cr?-45.4:-46.8);g.stroke();g.strokeStyle=ol;g.lineWidth=1.5}
 halo(4.5,-44,8,'#ff2a4a',.9);g.fillStyle='#ff2a4a';g.beginPath();g.ellipse(4.5,-44,2,((T*.27)%1)<.04?.4:1.6,0,0,TAU);g.fill();
 g.fillStyle='#ffffff';g.beginPath();g.moveTo(2.4,-38.6);g.lineTo(3.3,-34.8);g.lineTo(4.2,-38.6);g.closePath();g.fill();g.beginPath();g.moveTo(5.9,-38.8);g.lineTo(6.8,-35.2);g.lineTo(7.7,-38.8);g.closePath();g.fill();
 g.strokeStyle='rgba(90,20,40,.9)';g.lineWidth=1;g.beginPath();g.moveTo(1.2,-39.4);g.quadraticCurveTo(5,-38,8.2,-40.2);g.stroke();g.strokeStyle=ol;g.lineWidth=1.5;
 g.restore();
 for(let i=0;i<(B.stuck||0);i++){g.save();g.translate(-4+i*8,-12);g.rotate(-.9+i*.5);g.fillStyle='#e8f0ff';g.fillRect(0,-1.2,9,2.4);g.fillStyle='#caa24a';g.fillRect(8,-3,2,6);g.fillStyle='#3a2414';g.fillRect(10,-1.5,6,3);g.restore()}
 /* rapier arm */
 {const ra=s==='fl1'?-1.45:w?-.7:(s==='sm1'?-2.2:(air?1.35:(up?-1.5:(s==='blades'?-2.2+1.6*clamp(1-B.t/.55,0,1):Math.sin(T*2)*.04)))),hx=w?5:(st?16:(air?9:10)),hy2=w?-21:(air?-11:-18);
  bone2(8.6,-28.6,hx,hy2,7.6,4.8,C('#7a1030'),C('#8a1838'),ol,1);
  g.save();g.translate(hx,hy2);g.rotate(ra);
  const rc=w?(fin?'#ffd24a':'#ffffff'):'#ff6680',L=st?84:60;
  g.globalAlpha*=.3;g.strokeStyle=rc;g.lineWidth=w?9:6;g.beginPath();g.moveTo(4,0);g.lineTo(L,0);g.stroke();g.globalAlpha/=.3;
  g.lineWidth=w?3.4:2.6;g.beginPath();g.moveTo(2,0);g.lineTo(L,0);g.stroke();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1;g.beginPath();g.moveTo(6,0);g.lineTo(L-4,0);g.stroke();
  if(w||air)halo(L,0,10+4*Math.sin(T*26),rc,.9);
  g.fillStyle=C('#caa24a');g.strokeStyle=ol;g.lineWidth=1;g.beginPath();g.arc(2,0,6,-PI/2,PI/2);g.closePath();g.fill();g.stroke();g.fillStyle='#ff2d55';circ(-1,0,1.8);g.fill();g.restore();
  g.fillStyle=C('#f4f0f4');g.strokeStyle=ol;g.lineWidth=1.1;circ(hx,hy2,2.8);g.fill();g.stroke()}
 if(s==='cast'){halo(30,-34,26,'#ff3b5c',.9);g.fillStyle='#ff3b5c';circ(30,-34,8+Math.sin(T*20)*3);g.fill();g.fillStyle='#ffd0d8';circ(28,-36,3);g.fill()}
 if(B.guard>0){g.fillStyle='rgba(255,45,85,.22)';g.strokeStyle='#ff4466';g.lineWidth=3;circ(0,-12,54);g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.5;g.beginPath();g.arc(0,-12,48,PI*1.1+T,PI*1.5+T);g.stroke();g.beginPath();g.arc(0,-12,48,PI*.1+T,PI*.5+T);g.stroke()}
 g.restore();
 if(drawB.gh)return;
 if(st||s==='grab2'){const c=s==='grab2'?'205,110,255':(fin?'255,210,74':'255,70,100'),y=B.y-18,x0=B.x-B.f*70,x1=B.x+B.f*(st?150:70);g.globalCompositeOperation='lighter';g.fillStyle=lg(x0,0,x1,0,'rgba('+c+',0)','rgba('+c+',.85)');g.beginPath();g.moveTo(x0,y-2);g.lineTo(B.x+B.f*40,y-9);g.lineTo(x1,y);g.lineTo(B.x+B.f*40,y+9);g.lineTo(x0,y+2);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(B.x,y-1.5);g.lineTo(x1,y);g.lineTo(B.x,y+1.5);g.closePath();g.fill();g.globalCompositeOperation='source-over'}
 /* the plunge of a jump smash trails a crimson streak */
 if(s==='sm2'&&(B.svy||0)>200){pillar(B.x,B.y-10,34,150,'#ff2d55',.7)}
 /* Flèche: the line of his lunge, dashed while it follows you, solid once it holds still */
 if(s==='fl1'){const hold=B.t<=.45,ux=B.ax-B.x,uy=B.ay-B.y,L=Math.hypot(ux,uy)||1,ex=B.x+ux/L*(L+220),ey=B.y-18+uy/L*(L+220);
  g.strokeStyle=hexA(TELC.w,hold?.75+.25*Math.sin(T*30):.35+.2*Math.sin(T*20));g.lineWidth=hold?4:2;if(!hold)g.setLineDash([10,9]);g.beginPath();g.moveTo(B.x,B.y-18);g.lineTo(ex,ey);g.stroke();g.setLineDash([]);if(hold)halo(ex,ey,18,TELC.w,.8)}
 /* Mirror Duel: the lanes his phantoms will run are marked on the floor */
 if(s==='mirror'){const a=.25+.2*Math.sin(T*22);g.fillStyle='rgba(255,45,85,'+a.toFixed(2)+')';g.fillRect(cam,G-58,W,54);g.fillStyle='rgba(255,255,255,'+(a*.9).toFixed(2)+')';for(let i=0;i<8;i++){const x=cam+((i*110+T*520)%(W+60))-30;g.beginPath();g.moveTo(x,G-40);g.lineTo(x+16,G-31);g.lineTo(x,G-22);g.closePath();g.fill()}}
 g.textAlign='center';g.font='bold 30px '+FD;g.lineWidth=4;g.strokeStyle='#000000';
 const rd=s==='cast'||s==='stars'||s==='cheq'||s==='rise'||s==='floor'||s==='wave'||s==='dive2'||s==='geyser'||s==='tide'||s==='sm1'||s==='lance'||s==='mirror'||s==='duel'||nova;
 if(vx)for(let i=0;i<5;i++){const u=(T*1.5+i/5)%1;g.strokeStyle='rgba(205,110,255,'+(.7*u).toFixed(2)+')';g.lineWidth=3;g.beginPath();g.ellipse(B.x,B.y-6,26+150*(1-u),10+52*(1-u),0,0,TAU);g.stroke()}
 const pm=s==='grab1'||vx||s==='brand',sw1=s==='swarm1';
 if(w||rd||pm||sw1||s==='blades'||s==='fl1'){const gc=pm?'#c56eff':(rd||fin||sw1?'#ff3830':'#46cdff'),pu=.6+.4*Math.sin(T*20);
  halo(B.x,B.y-10,76,gc,.6*pu);
  g.globalAlpha=.5+.4*Math.sin(T*20);g.strokeStyle=gc;g.lineWidth=2.6;g.beginPath();g.ellipse(B.x,B.y-8,30,46,0,0,TAU);g.stroke();g.globalAlpha=1;g.lineWidth=4;g.strokeStyle='#000000';
  g.fillStyle=pm?'#c58bff':(fin&&w?'#ffd24a':(rd||sw1?'#ff3b3b':'#ffffff'));const t=(fin&&w)||s==='floor'||s==='tide'||s==='sm1'||s==='duel'||nova?'!!':'!';g.strokeText(t,B.x,B.y-72);g.fillText(t,B.x,B.y-72)}
 if(s==='stagger'){g.fillStyle='#ffd24a';g.strokeText('✦ ✦ ✦',B.x,B.y-62);g.fillText('✦ ✦ ✦',B.x,B.y-62)}}
/* ================= run structure: routes, goals, hazards, boons, elites, platforms, tiers ================= */
const SPK=.35;
const GOALS={clear:'Defeat every foe',survive:'Survive 45 seconds of waves from both sides',totems:'Smash the ward totems in time, then the foes',chase:'Outrun the crumbling island',goblin:'Catch the treasure goblin before it escapes',climb:'Climb to the beacon at the top',rest:'Rest stop: a full heal and a merchant',mini:'Mini boss',boss:'Count Carmine waits here'};
const HAZ={storm:'lightning',snow:'ice',highsky:'wind',night:'dark'};
const HZN={lightning:'Lightning strikes the marked spots',ice:'Slippery ice',wind:'Wind gusts push your jumps',dark:'Darkness limits what you can see'};
const TNAMES={meadow:['Sunlit Meadow','Bouncing Hills','Clover Rise'],highsky:['Cloud Steps','Windy Spans','Gale Terrace'],sunset:['Golden Hour','Ashen Span','Ember Fields'],autumn:['Amber Woods','Rustleaf Hollow'],dusk:['Twilight Ridge','Graveyard Drift','Violet Reach'],storm:['Thunder Bridge','Rainy Reach','Tempest Shelf'],snow:['Frostbite Fields','Silent Snow','Glacier Step'],night:['Moon Crypt','Bone Garden','Eclipse Steps','Starfall Isle']};
const FREE_TH=Object.keys(TNAMES),MINIS=['warlord','archmage','golem','necro','duelist','champion'];
const MTH={warlord:'volcano',archmage:'arcane',golem:'quarry',necro:'grave',duelist:'moon',champion:'crimson'};
const MNM={warlord:"Warlord's Crater",archmage:'Arcane Observatory',golem:'Golem Quarry',necro:"Necromancer's Marsh",duelist:"Duelist's Bridge",champion:'Crimson Gate'};
/* boons stack up to 3 copies: the 1st gives the full effect, the 2nd and 3rd half of it each, so 3 copies = 2x (bm).
   d: what the 1st copy does; x: what the 2nd and the 3rd copy add. Boons that cannot be halved get a stronger version instead */
const BOONS={
 split:{n:'Splitting Shots',d:'Arrows, thrown knives and blood orbs gain one extra projectile.',x:['one more extra projectile, at half damage','that projectile deals full damage too'],max:3,c:'#9dff7a'},
 shock:{n:'Parry Shockwave',d:'Every parry sends a shockwave along the ground both ways.',x:['the shockwaves hit 50% harder','the shockwaves hit twice as hard'],max:3,c:'#8fdcff'},
 haste:{n:'Tailwind',d:'+12% move speed.',x:['+6% more (+18% in all)','+6% more (+24% in all)'],max:3,c:'#ffe45e'},
 might:{n:'Whetstone',d:'+15% damage.',x:['+7.5% more (+22.5% in all)','+7.5% more (+30% in all)'],max:3,c:'#ff5d7a'},
 vigor:{n:'Hearty Meal',d:'+25 max health, and heal 25 now.',x:['+12.5 max health (max health is rounded to a whole number), and heal 12.5 now','+12.5 max health, and heal 12.5 now (+50 in all)'],max:3,c:'#ff8a8a'},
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
const bdesc=k=>{const b=BOONS[k],n=bo(k);return b.d+' 2nd copy: '+b.x[0]+'. 3rd copy: '+b.x[1]+'.'+(n>=b.max?' <b>Fully stacked (x'+b.max+').</b>':n?' <b>Next copy (x'+(n+1)+'): '+b.x[n-1]+'.</b>':'')};
const ELT={shield:{n:'Shielded',c:'#6fb8ff'},split:{n:'Splitting',c:'#c58bff'},boom:{n:'Explosive',c:'#ff8a3a'},heal:{n:'Healer',c:'#7dff9b'},swift:{n:'Swift',c:'#ffe45e'}};
let CUR={s:0,goal:'clear',kind:'normal',th:'meadow',name:'Sunlit Meadow',haz:''},NEXT=null,BOFF=null,ROUTE={},GX0=0,camY=0,NTOT=0,HPMUL=1,DMUL=1,TIER=0,DIFF=0,newTier=0,hz={t:2,g:0,dir:1},gs={};
/* difficulty: 0 Easy, 1 Normal, 2 Hard, 3 God. DIFM multiplies the damage of every foe and DIFH its health, on top of Peril and the endless isles.
   On Normal and Hard foes have 40% less health than their damage multiplier (x2.4 and x6). God is the old Hard: x10 for both.
   Chosen per save on the title screen (SAVE.dsel); DIFF is the one in use, set whenever a run starts or continues */
const DIFM=[1,4,10,10],DIFH=[1,2.4,6,10],DROPM=[1,1,.6,.6],DIFN=['Easy','Normal','Hard','God'];
/* on Hard and God foes drop 40% less iron and wood: 5 pieces become 3, and a single piece falls 6 times in 10 */
const dropN=n=>{const q=n*DROPM[DIFF],f=Math.floor(q+1e-9);return f+(rnd()<q-f?1:0)};
const bo=k=>(P&&P.bo&&P.bo[k])|0,has=(o,k)=>!!(o.els&&o.els.includes(k)),warded=o=>NTOT>0&&o!==B&&o.t!=='totem'&&!o.mini;
const mkPlat=p=>({x:p.x,y:p.y,w:p.w,dead:0,warn:0,x0:p.x});
const onPlat=(o,p)=>!p.dead&&Math.abs(o.y-p.y)<2&&o.x>p.x-8&&o.x<p.x+p.w+8;
const poolFor=s=>POOL[Math.min(7,Math.floor(Math.min(s,21)/3))];
const depth=()=>Math.max(0,wv-1-NS);
function unlockRace(k){if(SAVE.races.includes(k)||!RC[k])return;SAVE.races.push(k);save();newRace=k;say('New race unlocked: '+RC[k].n+'. See the Race tab in the camp',4.5)}

/* ---------- route: two islands to choose from after each one ---------- */
function mkDef(s,slot,other){
 const k=s-NS,end=k>0,mini=end?(k%5===0?MINIS[Math.floor(rnd()*6)]:''):MINI[s];
 if(mini)return{s,kind:'mini',goal:'mini',mini,th:MTH[mini],name:MNM[mini],haz:''};
 let t=slot===0&&!end?STH[s]:FREE_TH[Math.floor(rnd()*FREE_TH.length)];
 if(!TNAMES[t])t='meadow';
 if(other&&other.th===t)t=FREE_TH[(FREE_TH.indexOf(t)+1+Math.floor(rnd()*(FREE_TH.length-1)))%FREE_TH.length];
 let kind='normal',goal='clear';
 if(s>=3){const x=rnd();if(x<.2)kind='elite';else if(x<.34&&slot===1&&other.kind!=='rest'&&CUR.kind!=='rest')kind='rest'}
 if(kind==='rest')goal='rest';
 else if(s>=2){const gl=kind==='elite'?['clear','clear','totems','survive']:['clear','survive','survive','survive','totems','totems','chase','chase','goblin','goblin'].concat(s>=4?['climb']:[]);   /* one plain 'clear' in ten (it was three in ten) */
  goal=gl[Math.floor(rnd()*gl.length)];if(other&&other.goal===goal){const g2=gl.filter(x=>x!==goal);goal=g2[Math.floor(rnd()*g2.length)]}}   /* the second route never repeats the first one's goal: it rolls again among the others (it used to become 'clear') */
 const nm=TNAMES[t];
 return{s,kind,goal,th:t,name:nm[Math.floor(rnd()*nm.length)],haz:goal==='rest'?'':(HAZ[t]||''),tall:goal==='climb',forge:goal==='rest'||(s>=1&&['clear','survive','totems','goblin'].includes(goal)&&rnd()<.6),chest:s===1||kind==='elite'||goal==='climb'||(kind==='normal'&&goal!=='goblin'&&rnd()<.3)}}
function routeOpts(s){
 if(ROUTE[s])return ROUTE[s];
 let o;
 if(s===NS)o=[{s,kind:'boss',goal:'boss',th:'castle',name:"Carmine's Castle",haz:''}];
 else if(s===0)o=[{s,kind:'normal',goal:'clear',th:'meadow',name:'Sunlit Meadow',haz:'',chest:false}];
 else{const a=mkDef(s,0,null);o=a.kind==='mini'?[a]:[a,mkDef(s,1,a)];
  if(o.length===2&&s>=2&&o[0].goal==='clear'&&o[1].goal==='clear'&&o[1].kind==='normal'){const gl=['survive','totems','chase','goblin'].concat(s>=4?['climb']:[]);o[1].goal=gl[Math.floor(rnd()*gl.length)];o[1].tall=o[1].goal==='climb';if(o[1].tall||o[1].goal==='chase')o[1].forge=false;if(o[1].tall)o[1].chest=true}}
 return ROUTE[s]=o}
function defList(def){
 const s=def.s,si=Math.min(s,21),g0=def.goal,pool=g0==='climb'?['bat','harpy','archer','spitter'].concat(si>=9?['wraith','shaman']:[]):poolFor(s);
 if(s===0)return['slime','slime','slime'];
 let n=Math.min(12,4+Math.floor(si*.45));
 if(g0==='chase'||g0==='goblin')n=Math.ceil(n*.6);else if(g0==='totems')n=Math.max(3,n-2);else if(g0==='survive')n=3;else if(g0==='climb')n=Math.min(8,3+Math.floor(si*.25));
 if(def.kind==='elite')n+=2;
 const l=[];for(let i=0;i<n;i++)l.push(pool[Math.floor(rnd()*pool.length)]);
 if(g0!=='climb'&&g0!=='survive')l[0]=pool[pool.length-1];
 /* at most one sniper on an island (two from isle 16): the others become archers */
 let sn=0;for(let i=0;i<l.length;i++)if(l[i]==='sniper'&&++sn>(si>=15?2:1))l[i]='archer';
 return l}
const eliteChance=()=>clamp((CUR.kind==='elite'?.55:.06+Math.min(CUR.s,21)*.008)+TIER*.1+(CUR.s>NS?.15:0),0,.85);
function elite(o,ch){
 if(o.mini||o.t==='totem'||o.t==='tgob'||o.t==='sniper'||o.boss||rnd()>=ch)return o;
 const ks=Object.keys(ELT);o.els=[ks[Math.floor(rnd()*ks.length)]];
 if(TIER>=2&&rnd()<.3){const k2=ks[Math.floor(rnd()*ks.length)];if(!o.els.includes(k2))o.els.push(k2)}
 o.hp=o.mh=Math.round(o.mh*1.25);if(has(o,'shield'))o.esh=o.esm=Math.round(o.mh*.45);return o}
function rollBoons(n){const ids=Object.keys(BOONS).filter(k=>bo(k)<BOONS[k].max),out=[];while(out.length<n&&ids.length)out.push(ids.splice(Math.floor(rnd()*ids.length),1)[0]);return out}
const chestItem=()=>Object.keys(SH).some(k=>SAVE.shs[k])?pickItem():'sh:std';
function mkShop(s){const ids=rollBoons(2),gear=pickItem(),c=5+Math.floor(Math.min(s,21)/4),l=[];
 const arm=Object.keys(AR).filter(k=>!SAVE.ar[k]),ak=arm[Math.floor(rnd()*arm.length)];
 if(ids[0])l.push({k:'boon',id:ids[0],cost:c});if(ak)l.push({k:'armor',id:ak,cost:AR[ak].c});if(gear)l.push({k:'gear',id:gear,cost:c+6});if(ids[1])l.push({k:'boon',id:ids[1],cost:c});return l}
function towerPlats(){
 const l=[],n=11;let x=140+rnd()*80;
 for(let i=0;i<n;i++){const last=i===n-1,w=last?240:112+rnd()*36;x=last?280:clamp(x+(i%2?1:-1)*(180+rnd()*120),40,WW-40-w);
  const p=mkPlat({x,y:G-80-i*78,w});
  if(i>0&&!last){const r=rnd();if(r<.22){p.mvx=1;p.amp=38+rnd()*28;p.spd=1+rnd()*.6;p.ph=rnd()*6}else if(r<.4)p.cr=1;else if(r<.52)p.bo=1}
  l.push(p)}
 return l}
function specialPlats(s){PL.forEach((p,i)=>{const r=rnd();if(r<.14){p.mvx=1;p.amp=34+rnd()*30;p.spd=.9+rnd()*.6;p.ph=rnd()*6}else if(r<.26)p.cr=1;else if(r<.36)p.bo=1})}
/* snipers stand on the highest ledges that stay put (not moving, crumbling or bouncy), one to a ledge, the one nearer the exit first;
   with no such ledge left, a special ledge is made a plain one for it. The crumbling-ledges event leaves those ledges alone */
function placeSnipers(){const ps=PL.filter(p=>!p.dead).sort((a,b)=>(a.mvx||a.cr||a.bo?1:0)-(b.mvx||b.cr||b.bo?1:0)||a.y-b.y||b.x-a.x);let i=0;
 for(const o of enemies)if(o.t==='sniper'){const p=ps[i++];if(p){p.mvx=0;p.cr=0;p.bo=0;o.x=o.ax=clamp(p.x+p.w/2,30,WW-30);o.y=p.y;o.vy=0;o.on=true;p.sn=1}else o.ax=o.x}}
function setupStage(s,def){
 wv=s+1;CUR=def||routeOpts(s)[0];NEXT=null;BOFF=null;cleared=false;exit=false;pending=false;B=null;clearAll();
 SS={kills:0,dealt:0,taken:0,time:0};hint={};GX0=0;camY=0;NTOT=0;hz={t:2.6,g:0,dir:1};gs={t:45,wave:2.5,delay:2.4,top:null};
 P.dg=2;P.dgt=0;P.shOut=null;P.swUsed=0;P.hlUsed=0;P.camp=0;P.lock=null;P.hurt=0;P.stun=0;P.ivx=0;P.lust=0;P.cbn=0;P.cbt=0;
 const k=Math.max(0,s-NS),g0=CUR.goal;HPMUL=(1+.15*TIER)*(1+.08*k)*DIFH[DIFF];DMUL=(1+.1*TIER)*(1+.05*k)*DIFM[DIFF];
 if(k>0){if(k>(SAVE.best|0)){SAVE.best=k;save()}if(k>=5)unlockRace('wolfkin')}
 th=TH[CUR.th]||TH.meadow;FG=null;
 if(g0==='boss'){WW=800;PL=BASE[0].map(mkPlat);const hp=Math.round(3100*HPMUL);B={x:620,y:G-34,base:G-34,hp,mh:hp,ph:1,s:'intro',t:1.8,f:-1,guard:0,sb:0,combo:0,kind:'',stuck:0,sc:1,last:''}}
 else if(g0==='mini'){WW=1000;PL=ARENA.map(mkPlat);enemies.push(mk(CUR.mini,WW-230,G,{tm:1.6}))}
 else if(g0==='climb'){WW=800;PL=towerPlats();const tp=PL[PL.length-1];gs.top={x:tp.x+tp.w/2,y:tp.y,x1:tp.x+tp.w};
  defList(CUR).forEach((t,i)=>{const p=PL[1+((i*2+1)%(PL.length-2))],o=EN[t].fly?mk(t,100+rnd()*600,p.y-90-rnd()*60):mk(t,p.x+p.w/2,p.y);elite(o,eliteChance());enemies.push(o)});
  chests.push({x:tp.x+70,y:tp.y,vy:0,open:0,item:chestItem()})}
 else{WW=(g0==='survive'||g0==='rest')?1000:1600;PL=(WW===1000?ARENA:LAY[(s*5)%LAY.length]).map(mkPlat);if(s>=3&&g0!=='rest')specialPlats(s);
  if(g0==='rest')CUR.shop=CUR.shop||mkShop(s);
  else{const l=defList(CUR);
   l.forEach((t,i)=>{const x=g0==='chase'?520+(WW-760)*(i+.5)/l.length:(g0==='survive'?(i%2?70:WW-70):430+rnd()*(WW-530)),o=mk(t,x,EN[t].fly?80+rnd()*90:G);elite(o,eliteChance());enemies.push(o)});
   if(g0==='totems')[.32,.56,.8].forEach((u,i)=>{const p=PL.find(q=>!q.mvx&&!q.cr&&!q.bo&&q.x+14<WW*u&&q.x+q.w-14>WW*u),o=mk('totem',WW*u,i%2&&p?p.y:G,{tm:99});o.hp=o.mh=Math.round((34+Math.min(s,21)*3)*HPMUL);enemies.push(o)});
   if(g0==='totems')gs.tw=gs.tw0=Math.round(10+12*HPMUL);   /* the totem race clock: 22 s on Easy, 39 on Normal, 82 on Hard, 130 on God, since totems get as much tougher as every foe */
   placeSnipers();
   if(g0==='goblin')enemies.push(mk('tgob',WW*.6,G,{esc:34}));
   if(CUR.chest)spawnChest()}}
 if(CUR.forge&&g0!=='boss'&&g0!=='mini'&&g0!=='climb'&&g0!=='chase')gs.fx=g0==='rest'?WW/2+200:WW-340;else CUR.forge=false;
 /* a timed mid-island event on 40% of the islands that have no hazard (never on a chase, climb, rest stop, mini boss or the castle). Rolled on arrival, so a continued island may roll again */
 gs.ev=null;if(s>=2&&!CUR.haz&&['clear','survive','totems','goblin'].includes(g0)&&rnd()<.4){const ks=['gust','bolts'].concat(PL.length>=2?['ledges']:[]);gs.ev={k:ks[Math.floor(rnd()*ks.length)],t:9,ph:0,on:0,dir:1,w:0,list:null}}
 lagHp=1;dirty=true;initAmb();startCut('arrive')}
function startEndless(){mode='play';fx=[];B=null;newRace='';newPerk='';newWeap=0;newTier=0;P.hp=P.mh;P.st=P.ms;setupStage(NS+1)}

/* ---------- goals ---------- */
function poofAll(){enemies.forEach(e=>{if(!e.dead){e.dead=1;spark(e.x,cy(e),'#ffffff',8);ghosts.push(Object.assign({},e,{dl:.45,stuck:0}))}});eshots=[];zones=[]}
function clearStage(){
 const g0=CUR.goal;cleared=true;exit=true;heal();
 if(g0!=='rest'){gainSP(2+Math.floor(Math.min(wv,40)/6)+(CUR.kind==='elite'?4:0)+(g0==='survive'||g0==='chase'||g0==='climb'?3:0),true);
  const ids=rollBoons(3);BOFF=ids.length?{ids,done:''}:null}
 if(!CUR.tall)rightStones();
 say(g0==='rest'?'Rest stop: you are healed. Talk to the merchant with E':(CUR.tall?'Summit reached and healed. Walk to the right end of the ledge':g0==='mini'?EN[CUR.mini].nm+' is defeated! A chest drops. Walk to the right edge':'Island cleared and healed. Walk to the right edge'),3.6);   /* on a mini boss island this replaces miniDown's line in the same frame, so it keeps the boss and the chest (kept short to fit the banner) */
 if(g0==='climb')unlockRace('sylph');
 if(CUR.forge&&g0!=='rest')after(3.8,()=>{if(mode==='play'&&!cut&&!menuOpen)say('There is a forge on this island: press E at the anvil',3.4)});
 saveRun()}
/* a wave from both edges at once: the first foe from the left edge, the second from the right, a third from either */
function edgeWave(n,c){const pool=poolFor(CUR.s).filter(t=>t!=='sniper');   /* snipers only start on their ledge */
 for(let i=0;i<n;i++){const t=pool[Math.floor(rnd()*pool.length)],o=mk(t,i===0?40:i===1?WW-40:(rnd()<.5?40:WW-40),EN[t].fly?90+rnd()*80:G,{tm:.6,spm:.4});elite(o,eliteChance());enemies.push(o);spark(o.x,cy(o),c||'#ffffff',10)}}
/* ward totems are a race: while any stands a clock runs (gs.tw). When it runs out the totems call reinforcements from both edges and it starts again.
   Breaking every totem before the first call gives 3 extra skill points */
function totemClock(dt){
 if(!(gs.tw0>0)||gs.twd)return;
 if(NTOT===0){gs.twd=1;if(!gs.late){gainSP(3,true);say('Wards broken in time! +3 skill points',2.8)}return}
 gs.tw-=dt;if(gs.tw>0)return;
 gs.tw=gs.tw0;gs.late=1;for(const e of enemies)if(e.t==='totem'&&!e.dead){ring(e.x,e.y-40,80,'#c58bff');spark(e.x,e.y-50,'#c58bff',12)}
 if(enemies.filter(e=>!e.dead&&e.t!=='totem').length<8)edgeWave(2+(CUR.s>10?1:0),'#c58bff');
 say('Too slow! The totems called reinforcements',2.6)}
function goalStep(dt){
 NTOT=0;for(const e of enemies)if(e.t==='totem'&&!e.dead)NTOT++;
 if(CUR.goal==='chase'&&GX0>0)for(const o of chests.concat(mats,drops,cleared?[P]:[]))if(o.y>H+40){o.x=Math.min(WW-150,GX0+170);o.y=G-150;o.vy=0;o.on=false}   /* a chest, iron, wood or a dagger that falls where the island crumbled (and you, once it is won) comes back on solid ground ahead of the edge */
 if(B||cleared)return;
 const g0=CUR.goal;let done=false;
 if(g0==='totems')totemClock(dt);
 if(g0==='rest')done=true;
 else if(g0==='survive'){gs.t-=dt;gs.wave-=dt;
  if(gs.wave<=0&&gs.t>3){gs.wave=5.5;if(enemies.filter(e=>!e.dead).length<7)edgeWave(2+(CUR.s>10?1:0))}
  if(gs.t<=0){done=true;poofAll()}}
 else if(g0==='chase'){
  if(gs.delay>0)gs.delay-=dt;else GX0=Math.min(WW-260,GX0+(100+Math.min(CUR.s,21)*1.6)*dt);
  if(GX0>0){if(rnd()<dt*26)debris(GX0+rnd()*10,G+rnd()*30,th.dirt[0],1);shake=Math.max(shake,1.2);
   PL.forEach(p=>{if(!p.dead&&p.x+p.w*.5<GX0)breakPlat(p,999)});
   enemies.forEach(e=>{if(!e.dead&&e.y>H+60)e.dead=1});
   if(P.y>H+40){P.hp-=22*P.red;ST.taken+=22*P.red;SS.taken+=22*P.red;hurtV=.4;if(P.hp<=0&&!lastStand()){P.hp=0;mode='lose';return}
    P.x=Math.min(WW-60,GX0+170);P.y=G-150;P.vy=0;P.hurt=1.4;P.ivx=0;spark(P.x,P.y,'#ffffff',16);say('You fell! Keep running',2)}}
  if(P.x>WW-150){done=true;poofAll()}}
 else if(g0==='climb')done=!!gs.top&&P.on&&Math.abs(P.y-gs.top.y)<3,done&&poofAll();
 else done=!enemies.some(e=>!e.dead);
 if(done)clearStage()}
function exitStep(){
 if(!exit||!P.on||pending)return;
 if(CUR.tall?(gs.top&&Math.abs(P.y-gs.top.y)<3&&P.x>gs.top.x1-34):P.x>WW-80){pending=true;openMenu('next')}}

/* ---------- hazards and platforms ---------- */
/* mid-island events (gs.ev). Each one warns first, and stops when the island is cleared.
   gust: every 10 s, after a warning, a 2.6 s gust pushes you sideways (90 a second on the ground, 150 in the air)
   bolts: every 11 s four lightning spots strike at once, one where you stand (the storm hazard's strikes, same damage on every difficulty)
   ledges: every 13 s the floating ledges glow red for 1.5 s, then crumble and come back 4 s later */
const EVN={gust:'storm gusts push you sideways every 10 seconds',bolts:'lightning strikes four spots at once every 11 seconds',ledges:'the ledges crumble every 13 seconds, then come back'};
function evStep(dt){
 const e=gs.ev;if(!e||B)return;
 if(cleared){e.on=0;e.ph=0;return}
 e.t-=dt;
 if(e.k==='gust'){
  if(e.ph===0&&e.t<=1.3){e.ph=1;e.dir=rnd()<.5?-1:1}
  if(e.ph===1&&e.t<=0){e.ph=2;e.on=2.6;hintOnce('ev','A gust! It pushes you sideways, on the ground too')}
  if(e.ph===2){e.on-=dt;if(e.on<=0){e.on=0;e.ph=0;e.t=10-2.6}}}   /* 10 s from one gust to the next, the gust itself included */
 else if(e.k==='bolts'){
  if(e.t<=0){e.t=11;const xs=[clamp(P.x,30,WW-30)];let n=0;while(xs.length<4&&n++<60){const x=60+rnd()*(WW-120);if(xs.every(q=>Math.abs(q-x)>110))xs.push(x)}
   for(const x of xs)zones.push({bolt:1,x,r:44,t:1.05,m:1.05,d:12/DIFM[DIFF]});hintOnce('ev','Lightning! Step out of the marked spots')}}
 else if(e.k==='ledges'){
  if(e.ph===0&&e.t<=0){e.ph=1;e.w=1.5;e.list=PL.filter(p=>!p.dead&&!p.sn);for(const p of e.list)p.warn=1.5;hintOnce('ev','The ledges are crumbling! They come back after a few seconds')}
  else if(e.ph===1){e.w-=dt;if(e.w<=0){for(const p of e.list)if(!p.dead){p.ct=0;breakPlat(p,4)}e.ph=0;e.t=13-1.5;e.list=null}}}}   /* 13 s from one crumble to the next, the 1.5 s glow included */
function hazStep(dt){
 const h=CUR.haz;if(!h||cleared)return;
 if(h==='lightning'){hz.t-=dt;if(hz.t<=0){hz.t=2.4+rnd()*1.8;zones.push({bolt:1,x:clamp(rnd()<.45?P.x:P.x+(rnd()-.5)*420,30,WW-30),r:44,t:1.05,m:1.05,d:12/DIFM[DIFF]})}}
 else if(h==='wind'){hz.t-=dt;if(hz.t<=0){if(hz.g>0){hz.g=0;hz.t=3.4+rnd()*2}else{hz.g=1;hz.dir=rnd()<.5?-1:1;hz.t=2.6;hintOnce('wind','A gust! It pushes you while you are in the air')}}}}
function platStep(dt){
 for(const p of PL){
  if(p.bt>0)p.bt-=dt;
  if(p.mvx&&!p.dead){p.tm=(p.tm||0)+dt;const nx=p.x0+Math.sin(p.tm*p.spd+p.ph)*p.amp,dx=nx-p.x;
   if(P.on&&onPlat(P,p))P.x+=dx;
   for(const o of enemies)if(o.on&&onPlat(o,p))o.x+=dx;
   for(const o of chests)if(onPlat(o,p))o.x+=dx;
   p.x=nx}
  /* in the Count's hall and on a mini boss island a platform gives way the moment you land on it and comes back 4 s later, until the island is won */
  if(!cleared&&(CUR.goal==='boss'||CUR.goal==='mini')&&P.on&&onPlat(P,p)){breakPlat(p,4);spark(P.x,P.y,th.dirt[1],6)}
  if(p.cr&&!p.dead){if(!p.ct&&P.on&&onPlat(P,p))p.ct=.8;if(p.ct>0){p.ct-=dt;if(p.ct<=0){p.ct=0;breakPlat(p,4.5)}}}}}
/* runs right after the player lands each frame: bounce pads, wind, gliding, boon timers */
function runAfterLand(dt){
 if(P.on){const p=PL.find(q=>q.bo&&onPlat(P,q));if(p){P.vy=-860;P.on=false;P.jc=1;P.jt=0;p.bt=.3;ring(P.x,p.y,40,'#7dffd8');for(let i=0;i<8;i++)fx.push({x:P.x,y:p.y,vx:(rnd()-.5)*200,vy:-rnd()*120,l:.3,c:'#7dffd8',s:4,rd:1})}}
 if(CUR.haz==='wind'&&hz.g>0&&!P.on&&!cleared)P.x=clamp(P.x+hz.dir*150*dt,30,WW-30);
 if(gs.ev&&gs.ev.on>0&&!cleared)P.x=clamp(P.x+gs.ev.dir*(P.on?90:150)*dt,30,WW-30);   /* the gust event pushes on the ground too */
 if(P.glide&&!P.on&&K.w&&P.vy>110)P.vy=110;
 if(P.lust>0)P.lust-=dt;
 if(P.cbt>0){P.cbt-=dt;if(P.cbt<=0)P.cbn=0}}
function takeBoon(id){if(!BOONS[id]||bo(id)>=BOONS[id].max)return false;const m0=bm(id);P.bo[id]=bo(id)+1;stats();if(id==='vigor')P.hp=Math.min(P.mh,P.hp+25*(bm(id)-m0));return true}   /* Hearty Meal heals what it adds: 25, then 12.5, then 12.5 */
function pickBoon(id){if(!BOFF||BOFF.done||!BOFF.ids.includes(id))return;if(takeBoon(id)){BOFF.done=id;saveRun()}}
function pickRoute(i){if(!pending||(BOFF&&!BOFF.done))return;const o=routeOpts(wv);NEXT=o[i]||o[0];closeMenu()}
function buy(i){const it=CUR.shop&&CUR.shop[i];if(!it||it.sold||P.sp<it.cost)return;
 if(it.k==='boon'){if(!takeBoon(it.id))return}
 else if(it.k==='armor'){if(!AR[it.id]||SAVE.ar[it.id])return;SAVE.ar[it.id]=1;if(!SAVE.aw.includes(it.id))SAVE.aw.push(it.id);save();stats()}
 else{const g1=it.id;if(g1.startsWith('sh:')){const k=g1.slice(3);if(SAVE.shs[k])return;SAVE.shs[k]=1;if(!SAVE.she)SAVE.she=k}else if(PK[g1]){if(SAVE.perks.includes(g1))return;SAVE.perks.push(g1);SAVE.pl[g1]=SAVE.pl[g1]||1}else{if(SAVE.relics.includes(g1))return;SAVE.relics.push(g1)}save()}
 P.sp-=it.cost;it.sold=1;saveRun()}
const gearName=id=>id.startsWith('sh:')?SH[id.slice(3)].n:(PK[id]||RL[id]).n,gearDesc=id=>id.startsWith('sh:')?SH[id.slice(3)].d:(PK[id]||RL[id]).d;

/* ---------- drawing ---------- */
function dTotem(o){
 const fl=o.hf>0,C=c=>fl?'#ffffff':c,gc='#c58bff',fp=Math.sin(T*2.4+o.a)*2.4,pu=.6+.4*Math.sin(T*5+o.a);g.strokeStyle='#1a1024';g.lineWidth=1.4;g.lineJoin='round';
 /* the wings beat slowly, the eyes and runes pulse, a crystal turns above with two motes circling it */
 g.fillStyle=C('#8a5a30');g.beginPath();g.moveTo(-9,-44);g.lineTo(-21,-53-fp);g.lineTo(-9,-35);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(9,-44);g.lineTo(21,-53-fp);g.lineTo(9,-35);g.closePath();g.fill();g.stroke();
 g.fillStyle=fl?'#ffffff':lg(-9,0,9,0,'#6a4a2c','#9a6e40','#4e3420');rr(-9,-48,18,48,4);g.fill();g.stroke();
 g.fillStyle=C('#3a2616');g.fillRect(-9,-32,18,3);g.fillRect(-9,-15,18,3);
 halo(0,-40,12,gc,.5*pu);g.fillStyle=gc;g.globalAlpha*=.55+.45*pu;circ(-3.6,-40,2.3);g.fill();circ(3.6,-40,2.3);g.fill();g.fillRect(-4,-25,8,3);g.fillRect(-1.5,-11,3,6);g.globalAlpha/=.55+.45*pu;
 const fy0=-64+Math.sin(T*3+o.a)*2,tw=Math.cos(T*2.2+o.a);halo(0,fy0,20,gc,.5+.3*pu);g.fillStyle=gc;g.beginPath();g.moveTo(0,fy0-8);g.lineTo(5*Math.abs(tw)+1,fy0);g.lineTo(0,fy0+8);g.lineTo(-5*Math.abs(tw)-1,fy0);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(0,fy0-6);g.lineTo(1.6,fy0);g.lineTo(0,fy0+3);g.closePath();g.fill();
 g.fillStyle='#f0e0ff';for(let i=0;i<2;i++){const an=T*3+i*PI+o.a;circ(Math.cos(an)*11,fy0+Math.sin(an)*4,1.4);g.fill()}}
function runEnemyFx(o,top){
 if(o.dl||o.dead)return;
 if(warded(o)){g.strokeStyle='rgba(197,139,255,'+(.5+.25*Math.sin(T*6+o.a)).toFixed(2)+')';g.lineWidth=2;g.setLineDash([5,4]);circ(o.x,cy(o),25*(o.sc||1));g.stroke();g.setLineDash([])}
 if(o.t==='tgob'){g.font='bold 10px '+FB;g.textAlign='center';g.fillStyle='#ffd24a';g.strokeStyle='#000000';g.lineWidth=2.5;const t='escapes in '+Math.max(0,Math.ceil(o.esc))+'s';g.strokeText(t,o.x,top-4);g.fillText(t,o.x,top-4)}
 if(o.loot>0){const y=top-10+Math.sin(T*6+o.a)*2;g.save();g.translate(o.x,y);g.scale(1.5,1.5);g.rotate(-.45+Math.sin(T*4)*.15);g.strokeStyle='#1a1024';g.lineWidth=1.2;   /* the stolen dagger, held up */
  g.fillStyle='#e8eef8';g.beginPath();g.moveTo(0,-14);g.lineTo(2.7,-3);g.lineTo(-2.7,-3);g.closePath();g.fill();g.stroke();g.fillStyle='#ffffff';g.fillRect(-.4,-11,.8,7);
  g.fillStyle='#c58bff';g.fillRect(-5,-3.2,10,2.6);g.strokeRect(-5,-3.2,10,2.6);g.fillStyle='#5a3a6a';g.fillRect(-1.4,-.6,2.8,6);g.strokeRect(-1.4,-.6,2.8,6);g.restore();
  g.font='bold 10px '+FB;g.textAlign='center';g.fillStyle='#ff8a8a';g.strokeStyle='#000000';g.lineWidth=2.5;g.strokeText('thief!',o.x,top-38);g.fillText('thief!',o.x,top-38)}
 if(!o.els)return;
 const c=ELT[o.els[0]].c,sc=o.sc||1;
 g.strokeStyle=c;g.lineWidth=2;g.globalAlpha=.6+.3*Math.sin(T*5+o.a);g.beginPath();g.ellipse(o.x,(FLY[o.t]?G:o.y)+2,20*sc,5,0,0,TAU);g.stroke();g.globalAlpha=1;
 if(o.esh>0){g.fillStyle='rgba(111,184,255,.16)';g.strokeStyle='rgba(111,184,255,'+(.4+.5*o.esh/o.esm).toFixed(2)+')';g.lineWidth=2.5;circ(o.x,cy(o),27*sc);g.fill();g.stroke()}
 if(has(o,'heal')){g.fillStyle='rgba(125,255,155,.07)';circ(o.x,cy(o),150);g.fill();for(let i=0;i<3;i++){const u=(T*.8+o.a+i/3)%1;g.strokeStyle='rgba(125,255,155,'+(.6*(1-u)).toFixed(2)+')';g.lineWidth=2;circ(o.x,cy(o),150*u);g.stroke()}}
 if(has(o,'boom'))halo(o.x,cy(o),26,'#ff8a3a',.5+.3*Math.sin(T*9));
 if(has(o,'swift')&&Math.abs(o.x-(o.px===undefined?o.x:o.px))>.4*DT*60){g.strokeStyle='rgba(255,228,94,.6)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<3;i++){g.moveTo(o.x-o.f*14,cy(o)-8+i*8);g.lineTo(o.x-o.f*30,cy(o)-8+i*8)}g.stroke()}
 g.font='bold 9px '+FB;g.textAlign='center';g.fillStyle=c;g.strokeStyle='#000000';g.lineWidth=2.5;const t=o.els.map(k=>ELT[k].n).join(' + ');g.strokeText(t,o.x,top-3);g.fillText(t,o.x,top-3)}
function platDeco(p){
 if(p.dead)return;const mx=p.x+p.w/2;
 if(p.mvx){g.fillStyle='rgba(140,225,255,'+(.75+.25*Math.sin(T*4)).toFixed(2)+')';g.strokeStyle='rgba(10,40,70,.8)';g.lineWidth=1.2;g.lineJoin='round';for(const s of [-1,1]){g.beginPath();g.moveTo(mx+s*(p.w/2+5),p.y+3);g.lineTo(mx+s*(p.w/2+17),p.y+11);g.lineTo(mx+s*(p.w/2+5),p.y+19);g.closePath();g.fill();g.stroke()}}
 if(p.cr){g.strokeStyle='rgba(20,10,6,.75)';g.lineWidth=1.6;g.beginPath();for(let i=0;i<3;i++){const x=p.x+p.w*(.22+i*.28);g.moveTo(x,p.y+1);g.lineTo(x-5,p.y+10);g.lineTo(x+3,p.y+18);g.lineTo(x-2,p.y+26)}g.stroke();
  if(p.ct>0){g.fillStyle='rgba(255,200,80,'+(.3+.3*Math.sin(T*40)).toFixed(2)+')';rr(p.x-4,p.y-3,p.w+8,8,4);g.fill()}}
 if(p.bo){const q=p.bt>0?1-p.bt/.3:1,hh=8*(.5+.5*q);g.fillStyle=lg(0,p.y-hh,0,p.y+3,'#b8fff0','#2ac8a8');g.strokeStyle='#0c4a40';g.lineWidth=1.4;rr(p.x+6,p.y-hh,p.w-12,hh+3,5);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.6)';rr(p.x+12,p.y-hh+1.5,p.w-24,2.4,1.2);g.fill()}}
function runProps(){
 if(CUR.goal==='rest'){const x=WW/2;
  g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+40,G+2,58,6,0,0,TAU);g.fill();
  g.strokeStyle='#2a1608';g.lineWidth=1.4;g.lineJoin='round';
  g.fillStyle=lg(0,G-46,0,G-12,'#b8763a','#7a4a22');rr(x+2,G-46,78,34,4);g.fill();g.stroke();
  g.fillStyle='#3a2414';for(const wx of [x+18,x+64]){circ(wx,G-9,9);g.fill();g.stroke()}g.fillStyle='#caa24a';for(const wx of [x+18,x+64]){circ(wx,G-9,2.5);g.fill()}
  for(let i=0;i<6;i++){g.fillStyle=i%2?'#f4efe6':'#d1103a';g.beginPath();g.moveTo(x-4+i*15,G-76);g.lineTo(x+11+i*15,G-76);g.lineTo(x+9+i*15,G-60);g.lineTo(x-2+i*15,G-60);g.closePath();g.fill()}
  g.strokeStyle='#5a3a1e';g.lineWidth=3;g.beginPath();g.moveTo(x,G-60);g.lineTo(x,G-46);g.moveTo(x+82,G-60);g.lineTo(x+82,G-46);g.stroke();
  g.fillStyle='#ffd24a';circ(x+24,G-52,4);g.fill();g.fillStyle='#8fdcff';circ(x+42,G-52,4);g.fill();g.fillStyle='#ff5d7a';circ(x+60,G-52,4);g.fill();
  g.save();g.translate(x-26,G);human({hf:0,x:x-26,px:x-26,a:1,s:'idle',af:0,guard:0},{b:['#3a2a5a','#7a5ab0'],sk:'#e8c8a8',gear:'hood',wp:'none',eye:'#ffffff',robe:1});g.restore();
  const fx0=x-120,f=Math.sin(T*11)*3;g.fillStyle='#5a3a1e';g.fillRect(fx0-14,G-6,28,5);halo(fx0,G-18,60,'#ffa046',.55+.1*Math.sin(T*13));
  g.fillStyle='#ff8a3a';g.beginPath();g.moveTo(fx0-10,G-5);g.quadraticCurveTo(fx0-11,G-22,fx0+f*.5,G-36-f);g.quadraticCurveTo(fx0+11,G-22,fx0+10,G-5);g.closePath();g.fill();g.fillStyle='#fff3c0';g.beginPath();g.moveTo(fx0-4,G-5);g.quadraticCurveTo(fx0-4,G-14,fx0+f*.3,G-21);g.quadraticCurveTo(fx0+4,G-14,fx0+4,G-5);g.closePath();g.fill();
  if(mode==='play'&&!cut&&Math.abs(P.x-x)<50&&P.y>=G-5)prompt(x-26,G-64,'E  trade')}
 if(gs.top){const b=gs.top,bx=b.x+40,f=Math.sin(T*10)*3;
  g.fillStyle='#4a4050';g.fillRect(bx-3,b.y-40,6,40);g.beginPath();g.moveTo(bx-14,b.y-50);g.lineTo(bx+14,b.y-50);g.lineTo(bx+8,b.y-38);g.lineTo(bx-8,b.y-38);g.closePath();g.fill();
  g.globalCompositeOperation='lighter';g.fillStyle=lg(0,b.y-340,0,b.y-50,'rgba(255,220,120,0)','rgba(255,220,120,.28)');g.fillRect(bx-12,b.y-340,24,290);g.fillStyle=radg(bx,b.y-58,2,54,'rgba(255,200,90,.55)','rgba(255,200,90,0)');g.fillRect(bx-54,b.y-112,108,108);g.globalCompositeOperation='source-over';
  g.fillStyle='#ffd24a';g.beginPath();g.moveTo(bx-9,b.y-50);g.quadraticCurveTo(bx-10,b.y-64,bx+f*.5,b.y-78-f);g.quadraticCurveTo(bx+10,b.y-64,bx+9,b.y-50);g.closePath();g.fill();
}}
function crumbleEdge(){
 g.fillStyle=th.dirt[1];g.beginPath();g.moveTo(GX0-2,G-6);for(let i=0;i<8;i++)g.lineTo(GX0+(i%2?12:1)+hsh(i,Math.floor(T*7))*7,G-6+i*13);g.lineTo(GX0-2,G+100);g.closePath();g.fill();
 g.fillStyle='rgba(255,60,40,.5)';g.fillRect(GX0-3,G-6,3,100)}
function drawBoltZone(z){
 if(z.done){return}
 const p=1-Math.max(0,z.t)/(z.m||1);
 g.fillStyle='rgba(255,236,120,'+(.1+.16*p).toFixed(2)+')';g.fillRect(z.x-z.r,-900,z.r*2,G+900);
 g.fillStyle='rgba(255,230,90,'+(.2+.35*p).toFixed(2)+')';g.beginPath();g.ellipse(z.x,G+1,z.r,10,0,0,TAU);g.fill();g.strokeStyle='rgba(255,255,255,'+(.5+.5*Math.sin(T*24)).toFixed(2)+')';g.lineWidth=2.5;g.stroke();g.lineWidth=1.4;g.setLineDash([5,6]);g.lineDashOffset=-T*30;g.beginPath();g.ellipse(z.x,G+1,z.r*.62,6.2,0,0,TAU);g.stroke();g.setLineDash([]);g.lineDashOffset=0;g.strokeStyle='rgba(255,236,120,.9)';g.lineWidth=2;g.beginPath();for(let i=0;i<10;i++){const an=i*PI/5+T*1.4,x=z.x+Math.cos(an)*z.r,y=G+1+Math.sin(an)*10;g.moveTo(x,y);g.lineTo(x,y-5-9*p)}g.stroke();
 g.fillStyle='rgba(255,255,255,'+(.5*p).toFixed(2)+')';g.beginPath();g.ellipse(z.x,G+1,z.r*p,10*p,0,0,TAU);g.fill()}
/* the darkness hazard: a cached soft-edged hole around you, and plain dark rectangles for the rest of the screen */
let DRK=null;
function darkHole(x,y){
 if(!DRK||DRK.s!==S){const p=mkCv(600,600);onto(p[1],()=>{g.fillStyle=radg(300,300,90,300,'rgba(4,2,14,0)','rgba(4,2,14,.84)');g.fillRect(0,0,600,600)});DRK={s:S,c:p[0]}}
 x=Math.round(x*S)/S;y=Math.round(y*S)/S;g.drawImage(DRK.c,x-300,y-300,600,600);g.fillStyle='rgba(4,2,14,.84)';
 if(x>300)g.fillRect(0,0,x-300,H);if(x+300<W)g.fillRect(x+300,0,W-x-300,H);
 const xa=Math.max(0,x-300),xb=Math.min(W,x+300);if(y>300)g.fillRect(xa,0,xb-xa,y-300);if(y+300<H)g.fillRect(xa,y+300,xb-xa,H-y-300)}
function runFront(){
 if(mode!=='play')return;
 if(CUR.haz==='dark')darkHole(P.x-cam,P.y-28-camY);
 if(CUR.haz==='wind'&&hz.g>0&&!cleared){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.6;g.beginPath();
  for(let i=0;i<18;i++){const y=28+hsh(i,3)*330,x=((hsh(i,7)*W+T*hz.dir*640)%W+W)%W;g.moveTo(x,y);g.lineTo(x+hz.dir*48,y)}g.stroke();
  g.font='bold 13px '+FB;g.textAlign='center';g.fillStyle='#ffffff';g.strokeStyle='#000000';g.lineWidth=3;const t=hz.dir>0?'GUST  > > >':'< < <  GUST';g.strokeText(t,W/2,112);g.fillText(t,W/2,112)}
 /* the gust event: an amber warning first, then the wind hazard's streaks */
 {const ge=gs.ev&&gs.ev.k==='gust'&&!cleared?gs.ev:null;
  if(ge&&(ge.ph===1||ge.on>0)){const d=ge.dir,on=ge.on>0;
   if(on){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.6;g.beginPath();for(let i=0;i<18;i++){const y=28+hsh(i,3)*330,x=((hsh(i,7)*W+T*d*640)%W+W)%W;g.moveTo(x,y);g.lineTo(x+d*48,y)}g.stroke()}
   g.font='bold 13px '+FB;g.textAlign='center';g.fillStyle=on?'#ffffff':'#ffd24a';g.strokeStyle='#000000';g.lineWidth=3;const t=on?(d>0?'GUST  > > >':'< < <  GUST'):(d>0?'GUST COMING  > > >':'< < <  GUST COMING');g.strokeText(t,W/2,112);g.fillText(t,W/2,112)}}
 if(CUR.goal==='chase'&&!cleared&&GX0-cam>-60){const x=Math.max(0,GX0-cam);g.fillStyle=lg(x,0,x+80,0,'rgba(255,40,40,.4)','rgba(255,40,40,0)');g.fillRect(x,0,80,H)}
 /* survive: red arrows at both edges just before a wave (kept on screen when an edge is out of view) */
 if(CUR.goal==='survive'&&!cleared&&gs.wave<1.3&&gs.t>3&&enemies.filter(e=>!e.dead).length<7){const a=(.5+.45*Math.sin(T*14)).toFixed(2),y=G-camY-64;
  g.font='bold 24px '+FB;g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,'+a+')';g.fillStyle='rgba(255,72,72,'+a+')';
  for(const [x,s] of [[clamp(40-cam,24,W-24),'>>'],[clamp(WW-40-cam,24,W-24),'<<']]){g.strokeText(s,x,y);g.fillText(s,x,y)}}}
function goalLine(){
 const g0=CUR.goal,left=enemies.filter(e=>!e.dead&&e.t!=='totem').length;
 if(exit)return chests.some(c=>!c.open)?'A chest is still closed. Then head for the exit':(CUR.tall?'Walk to the right end of the summit ledge':(g0==='rest'?'E by the merchant to trade. Exit: right edge':'Island cleared: walk to the right edge'));
 if(g0==='survive')return'Survive: '+Math.max(0,Math.ceil(gs.t))+' seconds left';
 if(g0==='totems')return NTOT?'Ward totems left: '+NTOT+'  (foes immune)'+(gs.tw>0?'  ·  help in '+Math.ceil(gs.tw)+' s':''):'Wards down! Foes left: '+left;
 if(g0==='chase')return'Run! Reach the far right edge';
 if(g0==='goblin'){const gb=enemies.find(e=>e.t==='tgob'&&!e.dead);return gb?'Catch the goblin: '+Math.ceil(gb.esc)+' s    Foes: '+(left-1):'Foes left: '+left}
 if(g0==='climb')return'Climb to the beacon at the top';
 return'Foes left: '+left+'    Tab opens the camp'}
/* ================= saving: run checkpoints, sync between devices, save codes ================= */
/* RUN is the saved run (null = none); RT is when it last changed, so the newest one wins between devices */
let RUN=null,RT=0,CKA=null,svT=0,svAsk=0,lastRunJson='',lastMode='title',heldTip=0;
const CL={state:'wait',ref:null,busy:false,again:false,last:0,tm:0};
const NAMES=new Set([].concat(...Object.values(TNAMES),Object.values(MNM),["Carmine's Castle"]));
const okItem=id=>typeof id==='string'&&(!!PK[id]||!!RL[id]||(id.startsWith('sh:')&&!!SH[id.slice(3)]));
function okRun(r){return!!r&&typeof r==='object'&&r.v===1&&Number.isFinite(r.s)&&r.s>=0&&r.s<500&&!!r.cur&&typeof r.cur==='object'&&!!GOALS[r.cur.goal]&&!!TH[r.cur.th]&&(r.cur.goal!=='mini'||!!MB[r.cur.mini])&&!!r.p&&typeof r.p==='object'&&!!r.p.sk&&typeof r.p.sk==='object'}
function readRun(n){RUN=null;RT=0;CKA=null;lastRunJson='';try{const r=JSON.parse(localStorage.getItem(rKey(n)));if(r&&typeof r==='object'){RT=+r.rt||0;RUN=okRun(r.run)?r.run:null}}catch(e){}}
readRun(SLOT);
const stable=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.keys(x).sort().reduce((o,q)=>{o[q]=x[q];return o},{}):x);
const clone=v=>JSON.parse(JSON.stringify(v));

/* ---------- the run checkpoint ---------- */
function runSnap(st){return{v:1,t:Date.now(),s:wv-1,st,tier:TIER,cur:clone(CUR),p:{hp:Math.round(P.hp),sp:P.sp,spf:P.spf||0,w:P.w,sk:Object.assign({},P.sk),bo:Object.assign({},P.bo),en:Object.assign({},P.en||{})},ST:Object.assign({},ST),co:0,fu:gs&&gs.fu?1:0}}
function writeRun(){if(SLEEP)return;try{localStorage.setItem(rKey(SLOT),JSON.stringify({rt:RT,run:RUN}))}catch(e){}cloudPush()}
/* an island in progress is saved as it was when you arrived; a cleared island is saved as it is now */
function saveRun(manual){
 if(mode!=='play'||cut)return false;
 let r;
 if(cleared&&!B&&CUR.goal!=='boss'){r=runSnap('b');r.bf=BOFF?{ids:BOFF.ids.slice(),done:BOFF.done||''}:null;r.ch=chests.filter(c=>!c.open).map(c=>({x:Math.round(c.x),y:Math.round(c.y),item:c.item||''}));r.mt=mats.filter(m=>m.y<H).slice(0,40).map(m=>({k:m.k,x:Math.round(m.x)}))}   /* iron and wood not picked up yet */
 else if(CKA)r=CKA;else return false;
 const j=stable(Object.assign({},r,{t:0}));
 if(j!==lastRunJson||!RUN){lastRunJson=j;r.t=Date.now();RUN=clone(r);RT=r.t;writeRun();svT=2.2}else if(manual)svT=2.2;
 return true}
/* the game also saves by itself once a minute while you play */
let autoT=0;
function autoStep(dt){if(mode!=='play'||menuOpen||cut||FG)return;autoT+=dt;if(autoT>=60){autoT=0;saveRaw();saveRun(true)}}
function arrived(){CKA=runSnap('a');CKA.co=gs.nol?1:0;saveRun();touchSlot()}
function runOver(won){CKA=null;lastRunJson='';if(won){RUN=runSnap('w');RUN.s=NS;RT=RUN.t}else{RUN=null;RT=Date.now()}writeRun();touchSlot()}
function cleanDef(r){
 const c=r.cur,goal=c.goal,mini=goal==='mini'?c.mini:'';
 const kind=goal==='boss'?'boss':goal==='mini'?'mini':goal==='rest'?'rest':(c.kind==='elite'?'elite':'normal'),th=goal==='boss'?'castle':goal==='mini'?MTH[mini]:c.th;
 const d={s:Math.floor(r.s),kind,goal,th,name:NAMES.has(c.name)?c.name:(goal==='boss'?"Carmine's Castle":goal==='mini'?MNM[mini]:(TNAMES[th]||TNAMES.meadow)[0]),haz:goal!=='rest'&&HZN[c.haz]?c.haz:'',tall:goal==='climb',chest:!!c.chest,forge:!!c.forge};
 if(mini)d.mini=mini;
 if(Array.isArray(c.shop))d.shop=c.shop.slice(0,4).filter(it=>it&&(it.k==='boon'?!!BOONS[it.id]:it.k==='armor'?!!AR[it.id]:it.k==='gear'&&okItem(it.id))).map(it=>({k:it.k,id:it.id,cost:clamp(it.cost|0,1,99),sold:it.sold?1:0}));
 return d}
const runWhere=r=>r.st==='w'?'Endless mode, first isle':(r.s>NS?'Endless isle '+(r.s-NS):'Isle '+(r.s+1)+' of '+(NS+1))+', '+cleanDef(r).name;
function resumeRun(){
 const r=RUN;if(!okRun(r)){RUN=null;return startPlay()}
 init();mode='play';CKA=null;TIER=clamp(r.tier|0,0,SAVE.tier|0);
 for(const k in P.sk)P.sk[k]=clamp(r.p.sk[k]|0,0,10);
 P.bo={};for(const k in BOONS){const v=clamp((r.p.bo&&r.p.bo[k])|0,0,BOONS[k].max);if(v)P.bo[k]=v}
 P.en={};if(r.p.en&&typeof r.p.en==='object')for(let k=0;k<WP.length;k++){const v=clamp(r.p.en[k]|0,0,30);if(v)P.en[k]=v}
 P.sp=clamp(Math.floor(+r.p.sp||0),0,99999);P.spf=clamp(+r.p.spf||0,0,1);P.w=clamp(r.p.w|0,0,WP.length-1);if(!carried().includes(P.w))P.w=carried()[0];
 if(r.ST)for(const k in ST)if(Number.isFinite(+r.ST[k]))ST[k]=Math.max(0,+r.ST[k]);
 stats();P.hp=P.mh;P.st=P.ms;
 if(r.st==='w'){wv=NS+1;return startEndless()}
 const d=cleanDef(r);setupStage(d.s,d);gs.fu=r.fu?1:0;
 P.hp=clamp(+r.p.hp||P.mh,1,P.mh);
 if(r.st==='b'&&d.goal!=='rest'&&d.goal!=='boss'){
  /* this island was already cleared: no foes, the exit is open and the boon offer is as you left it */
  cut=null;stones=[];enemies=[];eshots=[];zones=[];B=null;cleared=true;exit=true;fade=1;
  chests=(Array.isArray(r.ch)?r.ch:[]).slice(0,4).filter(c=>c&&Number.isFinite(c.x)&&Number.isFinite(c.y)).map(c=>({x:clamp(c.x,40,WW-40),y:Math.min(c.y,G),vy:0,open:0,item:okItem(c.item)?c.item:''}));
  mats=(Array.isArray(r.mt)?r.mt:[]).slice(0,40).filter(m=>m&&(m.k==='iron'||m.k==='wood')&&Number.isFinite(m.x)).map(m=>({k:m.k,x:clamp(m.x,24,WW-24),y:G,vy:0,on:false,a:0}));
  const bf=r.bf;BOFF=null;
  if(bf&&Array.isArray(bf.ids)){const ids=bf.ids.filter(k=>BOONS[k]&&(k===bf.done||bo(k)<BOONS[k].max)).slice(0,3);/* a run saved before boons stopped at 3 copies may offer a boon that is now full */if(ids.length)BOFF={ids,done:ids.includes(bf.done)?bf.done:''}}
  if(d.tall&&gs.top){P.x=gs.top.x;P.y=gs.top.y}else{P.x=Math.max(70,WW-260);P.y=G;rightStones()}
  P.vy=0;P.on=true;P.f=1;cam=clamp(P.x-W/2,0,Math.max(0,WW-W));say('Run loaded. This island is already cleared',3);saveRun()}
 else if(r.co){chests.forEach(c=>{c.item=''});gs.nol=1}}

/* ---------- merging two saves: unlocks and upgrades are never lost, the newest loadout and run win ---------- */
function mergeSave(b){
 const a=SAVE,U=(x,y)=>Array.from(new Set((x||[]).concat((Array.isArray(y)?y:[]).filter(v=>typeof v==='string'))));
 oldGear(b);if(b.ar&&typeof b.ar==='object')for(const k in b.ar)if(AR[k]&&b.ar[k])a.ar[k]=1;
 if(b.al&&typeof b.al==='object')for(const k in AR)a.al[k]=Math.max(a.al[k]|0,clamp(b.al[k]|0,0,ARUP));cleanArmLv();a.tl=clamp(Math.max(a.tl|0,b.tl|0),1,5);
 a.perks=U(a.perks,b.perks).filter(k=>PK[k]);a.relics=U(a.relics,b.relics).filter(k=>RL[k]);a.races=U(a.races,b.races).filter(k=>RC[k]&&k!=='human');
 if(b.pl&&typeof b.pl==='object')for(const k in b.pl)if(PK[k])a.pl[k]=clamp(Math.max(a.pl[k]|0,b.pl[k]|0),1,5);
 if(b.shs&&typeof b.shs==='object')for(const k in b.shs)if(SH[k])a.shs[k]=clamp(Math.max(a.shs[k]|0,b.shs[k]|0),0,5);
 a.perks.forEach(k=>{if(!a.pl[k])a.pl[k]=1});
 a.tier=clamp(Math.max(a.tier|0,b.tier|0),0,5);a.best=Math.max(a.best|0,b.best|0);
 if(b.wf&&typeof b.wf==='object')for(const k of [1,2,3,4,5])if(b.wf[k])a.wf[k]=1;a.gk=Math.max(a.gk|0,b.gk|0);if(a.gk>=50&&!a.races.includes('goblin'))a.races.push('goblin');
 if((+b.t||0)>(+a.t||0)){
  if(Array.isArray(b.aw))a.aw=b.aw.filter((k,i,l)=>AR[k]&&a.ar[k]&&l.indexOf(k)===i);
  if(Array.isArray(b.wl))a.wl=b.wl.slice(0,2);if(b.mat&&typeof b.mat==='object')a.mat={iron:b.mat.iron|0,wood:b.mat.wood|0};
  if(Array.isArray(b.eq))a.eq=b.eq.filter(k=>a.relics.includes(k)).slice(0,relCap());
  if(Array.isArray(b.pe))a.pe=b.pe.filter(k=>a.perks.includes(k)).slice(0,2);
  if(typeof b.she==='string'&&(b.she===''||a.shs[b.she]>0))a.she=b.she;
  if(b.race==='human'||a.races.includes(b.race))a.race=b.race;
  a.tsel=clamp(b.tsel|0,0,a.tier);if(typeof b.dsel==='number')a.dsel=clamp(b.dsel|0,0,DMAX);a.t=+b.t}
 a.aw=a.aw.filter(k=>a.ar[k]);a.eq=a.eq.filter(k=>a.relics.includes(k)).slice(0,relCap());a.pe=a.pe.filter(k=>a.perks.includes(k)).slice(0,2);
 cleanForge();a.tsel=clamp(a.tsel|0,0,a.tier);a.dsel=clamp(a.dsel|0,0,DMAX)}
function adoptRun(run,rt){RUN=okRun(run)?run:null;RT=rt;if(mode!=='play')CKA=null;lastRunJson='';if(!SLEEP)try{localStorage.setItem(rKey(SLOT),JSON.stringify({rt:RT,run:RUN}))}catch(e){}}
function mergeDoc(d){
 if(!d||typeof d!=='object')return false;
 if(d.save&&typeof d.save==='object')mergeSave(d.save);
 const rt=+d.rt||0;
 if(rt>RT){if(mode==='play'&&!CL.file)RT=Date.now();else adoptRun(d.run,rt)}
 saveRaw();
 if(!carried().includes(P.w)&&!P.act&&!P.sk0)P.w=carried()[0];
 if(mode==='play')stats();else{P.pk=SAVE.pe.slice();P.eq=SAVE.eq.slice();P.pls=SAVE.pl;TIER=clamp(SAVE.tsel|0,0,SAVE.tier|0);DIFF=clamp(SAVE.dsel|0,0,DMAX);stats();P.hp=P.mh;P.st=P.ms}
 return true}
const localDoc=()=>({v:1,save:clone(SAVE),run:RUN?clone(RUN):null,rt:RT});

/* ---------- cloud: one private document per signed-in person, kept by the page's own data store ---------- */
const withTO=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej({code:'timeout'}),ms))]);
const slotPath=n=>'data/users/'+CL.uid+'/'+(n===1?'save':'save'+n);
async function cloudSync(){
 if(!CL.ref||SLEEP)return;if(CL.busy){CL.again=true;return}
 if(CL.hold){cloudPush();return}   /* a save file is being deleted: sync once that is done */
 if(CL.merged!==SLOT)CL.merged=0;
 CL.busy=true;CL.state='sync';if(menuOpen)render();
 const ref=CL.ref,slot=SLOT,del=(SLOTS.s[slot]||{}).del,pn=CL.pn|0,was0=CL.file?fLast(SLOT):'',same=()=>ref===CL.ref&&slot===SLOT&&(!CL.file||(SLOTS.s[slot]||{}).del===del);
 try{
  const snap=await withTO(ref.get(),12000),remote=snap&&snap.exists?clone(snap.data()):null;
  if(same()&&!SLEEP){
   const mine0=localDoc(),edit=CL.file&&remote?+snap.edit||0:0,fresh=edit>fEdit(slot),gone=CL.file?+snap.del||0:0,
    was=(snap&&snap.gfp)||was0,took=fresh&&!!was&&fHash(mine0)===was&&mode!=='play';let noted=false;
   if(gone&&(!remote||docT(remote)===0)&&docT(mine0)>0&&docT(mine0)<gone&&mode!=='play'){
    /* deleted in another browser while this one had it open: this browser's older copy goes too */
    try{localStorage.removeItem(sKey(slot));localStorage.removeItem(rKey(slot))}catch(e){}
    SLOTS.s[slot]={n:'',t:gone,del:gone,fd:1};saveSlots();fSeen(slot,null);loadSlot(slot);CL.note={n:slot,k:'gone'};noted=true}
   else if(took){takeFile(remote);CL.note={n:slot,k:'took'}}
   else if(remote)mergeDoc(remote);
   CL.merged=slot;
   const doc=localDoc(),put=took||!remote||stable({v:1,save:remote.save||{},run:remote.run||null,rt:+remote.rt||0})!==stable(doc);
   if(put)await withTO(ref.set(doc),12000);
   if(same()){if(fresh&&!took&&put)CL.note={n:slot,k:'kept'};
    if(!noted&&CL.note&&CL.note.n===slot&&CL.note.k==='gone'&&docT(doc)>0)CL.note=null;   /* new progress in that slot since */CL.state='ok';CL.last=Date.now();if(!CL.file||(CL.pn|0)===pn)CL.dirty=false;if(CL.file){fSeen(slot,doc);if(edit)fEditSet(slot,edit)}}}
 }catch(e){const c=e&&e.code;if(c==='not_granted'||c==='revoked'||c==='capability_disabled'||c==='capability_removed'||c==='invalid_argument'){CL.state='off';CL.ref=null;CL.db=null}else CL.state=CL.file&&c==='unreadable'?'bad':'err'}
 CL.busy=false;if(CL.again||!same()){CL.again=false;cloudPush()}
 if(menuOpen)render()}
function cloudPush(){if(!CL.ref||SLEEP)return;CL.dirty=true;CL.pn=(CL.pn|0)+1;clearTimeout(CL.tm);CL.tm=setTimeout(cloudSync,1200)}
/* the list of slots (names, locks, deletions) is one small document of its own: for each slot the newest entry wins */
function mergeSlots(d){
 if(!d||typeof d!=='object'||!d.s||typeof d.s!=='object')return false;let ch=false;
 for(let n=1;n<=4;n++){const r=d.s[n],l=SLOTS.s[n];if(r&&typeof r==='object'&&(+r.t||0)>((l&&+l.t)||0)){SLOTS.s[n]=r;ch=true}}
 if(ch){try{localStorage.setItem('cc_slots',JSON.stringify(SLOTS))}catch(e){}applyDeleted()}return ch}
async function metaSync(){
 if(!CL.db||CL.mbusy||SLEEP)return;CL.mbusy=true;
 try{const ref=CL.db.doc('data/users/'+CL.uid+'/slots'),snap=await withTO(ref.get(),12000),remote=snap&&snap.exists?clone(snap.data()):null;
  if(remote)mergeSlots(remote);
  const doc={v:1,s:clone(SLOTS.s)};if(!remote||stable(remote.s||{})!==stable(doc.s))await withTO(ref.set(doc),12000)}catch(e){}
 CL.mbusy=false;TSIG=''}
function metaPush(){if(!CL.db)return;clearTimeout(CL.mt);CL.mt=setTimeout(metaSync,900)}
async function cloudInit(){
 try{const c=window.claude;if(!c||typeof c.use!=='function'){await fileInit();if(menuOpen)render();return}
  const got=await Promise.all([c.use('db'),c.use('user')]),db=got[0],user=got[1],uid=db&&user?await user.id():null;
  if(!uid){CL.state='off';if(menuOpen)render();return}
  CL.db=db;CL.uid=uid;await metaSync();if(!CL.db)return;
  CL.ref=db.doc(slotPath(SLOT));await cloudSync()
 }catch(e){CL.state='off';CL.ref=null}
 if(menuOpen)render()}
if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(!CL.ref)return;if(document.hidden){clearTimeout(CL.tm);cloudSync()}else if(mode!=='play')cloudPush()});

/* ---------- the save file: when the game is served by its own helper (server.py) on this computer, each save is also kept as a JSON file.
   The helper is dressed up as the data store above, so the same merge rules apply. Slot names and passwords stay in the browser ---------- */
const onThisMac=()=>sameMac;
async function fileReq(method,n,body){
 const h={'X-CC-Game':'2'},m=SLOTS.s[n];if(body)h['Content-Type']='application/json';
 if(method==='DELETE'&&m&&+m.del)h['X-CC-Del']=String(+m.del);if(body)h['X-CC-Fp']=fHash(body);   /* when the slot was deleted, which may be long before the helper hears of it */
 const r=await fetch('/__save/'+n,{method,cache:'no-store',keepalive:method!=='GET',headers:h,body:body?JSON.stringify(body):undefined});
 if(!r.ok){const e=new Error('save file '+r.status);if(r.status===409)e.code='unreadable';if(r.status===410)e.code='deleted';throw e}
 return r.json()}
/* the newest moment a save speaks for: its unlocks (save.t) or its run (rt) */
const docT=d=>Math.max((d&&d.save&&+d.save.t)||0,(d&&+d.rt)||0);
/* a copy older than the slot's deletion is not brought back, until the game has seen that file really deleted (fd):
   a file that appears after that was put back by a person, or is a new game in that slot */
const fileDead=(n,d)=>{const m=SLOTS.s[n];return!!(m&&m.del&&!m.fd&&docT(d)<m.del)};
function fileGone(n){fSeen(n,null);const m=SLOTS.s[n];if(m&&m.del&&!m.fd&&!SLEEP){m.fd=1;try{localStorage.setItem('cc_slots',JSON.stringify(SLOTS))}catch(e){}}}
const fileDB={doc(path){const n=['save','save2','save3','save4'].indexOf(path.split('/').pop())+1;   /* 0: the slot list, which has no file */
 return{
  async get(){if(!n)return{exists:false};const j=await fileReq('GET',n);
   /* a file of a deletion that never reached the helper: the helper moves it into old/ first, then the slot counts as empty */
   if(j.exists&&fileDead(n,j.data)){await fileReq('DELETE',n);fileGone(n);return{exists:false,del:+j.del||0}}
   return{exists:!!j.exists,edit:+j.edit||0,del:+j.del||0,gfp:String(j.gfp||''),data:()=>j.data}},
  async set(d){if(n){await fileReq('PUT',n,d);fSeen(n,d)}},
  async delete(){if(n){await fileReq('DELETE',n);fileGone(n)}}}}};
/* what this browser last knew to be in each file (a short fingerprint), to tell a file changed by hand from one this game wrote */
const fHash=d=>{const s=stable({v:1,save:(d&&d.save)||{},run:(d&&d.run)||null,rt:(d&&+d.rt)||0});let h=0x811c9dc5;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16)+'.'+s.length};
function fLast(n){try{const m=JSON.parse(localStorage.getItem('cc_fsync'));return(m&&m[n])||''}catch(e){return''}}
function fSeen(n,d){if(SLEEP)return;let m=null;try{m=JSON.parse(localStorage.getItem('cc_fsync'))}catch(e){}if(!m||typeof m!=='object')m={};if(d)m[n]=fHash(d);else{delete m[n];delete m['e'+n]}try{localStorage.setItem('cc_fsync',JSON.stringify(m))}catch(e){}}
function fEdit(n){try{const m=JSON.parse(localStorage.getItem('cc_fsync'));return(m&&+m['e'+n])||0}catch(e){return 0}}
function fEditSet(n,t){if(SLEEP)return;let m=null;try{m=JSON.parse(localStorage.getItem('cc_fsync'))}catch(e){}if(!m||typeof m!=='object')m={};m['e'+n]=Math.max(+m['e'+n]||0,+t||0);try{localStorage.setItem('cc_fsync',JSON.stringify(m))}catch(e){}}
/* the helper saw a hand edit this browser has not dealt with yet, and this browser has not changed the slot since: take the file */
const fileEdited=(n,edit,mine,gfp)=>{const was=gfp||fLast(n);return edit>fEdit(n)&&!!was&&!!mine&&fHash(mine)===was};
/* use a changed file as it is (no merge: a merge can only add, so it would undo an edit that takes something away) */
function takeFile(d){
 try{localStorage.setItem(sKey(SLOT),JSON.stringify(d.save||{}));localStorage.setItem(rKey(SLOT),JSON.stringify({rt:+d.rt||0,run:d.run||null}))}catch(e){}
 loadSlot(SLOT);touchSlot()}
/* a slot as this browser holds it, or null */
function localSlotDoc(n){
 if(n===SLOT)return localDoc();
 let s=null,q=null;try{s=JSON.parse(localStorage.getItem(sKey(n)))}catch(e){}try{q=JSON.parse(localStorage.getItem(rKey(n)))}catch(e){}
 const run=q&&typeof q==='object'&&okRun(q.run)?q.run:null;
 if((!s||typeof s!=='object')&&!run)return null;
 return{v:1,save:s&&typeof s==='object'?s:SAVE0(),run,rt:(q&&+q.rt)||0}}
async function fileInit(){
 if(!onThisMac()){CL.state='off';return}
 /* the state stays 'wait' until the helper has answered or not */
 let info=null;try{const r=await withTO(fetch('/__save/info',{cache:'no-store'}),5000);info=r.ok?await r.json():null}catch(e){}
 if(!info||info.app!=='count-carmine'){CL.state='off';CL.local=true;return}
 CL.file=String(info.folder||'')||'the saves folder';CL.state='sync';CL.db=fileDB;CL.uid='local';
 /* the slots that are not open (the open one is merged just below):
    - a save deleted while the helper was away loses its file now;
    - a save this browser holds is written to its file if the file is missing or older (saves from before 1.3.0 get their file here);
    - a browser that has lost its data gets them back from the files, so the save menu shows them */
 for(let n=1;n<=4;n++){
  try{if(SLEEP)continue;
   const j=await fileReq('GET',n);let d=j.exists&&j.data&&typeof j.data==='object'&&j.data.save?j.data:null;
   let mine=localSlotDoc(n);
   /* deleted by another browser on this computer (the helper remembers when): this browser's older copy is dropped, not written back */
   const gone=+j.del||0;
   if(gone&&mine&&docT(mine)>0&&docT(mine)<gone&&mode!=='play'&&!(d&&fHash(d)===fHash(mine))){
    try{localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}
    const m=SLOTS.s[n];if(!(d&&docT(d)>0&&docT(d)<gone)&&(!m||(+m.t||0)<gone))SLOTS.s[n]={n:'',t:gone,del:gone,fd:1};else if(m)delete m.sum;saveSlots();fSeen(n,null);
    if(n===SLOT)loadSlot(n);mine=null}
   if(n===SLOT)continue;   /* the open slot is merged below */
   if(d&&fileDead(n,d)){await fileDB.doc(slotPath(n)).delete();d=null}
   const edit=+j.edit||0;
   if(d&&fileEdited(n,edit,mine,String(j.gfp||''))){
    /* changed by hand: this browser takes the file as it is, and writes it back so the helper knows the game has seen it */
    localStorage.setItem(sKey(n),JSON.stringify(d.save));localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run||null}));const m=SLOTS.s[n];if(m)delete m.sum;await fileDB.doc(slotPath(n)).set(d);fEditSet(n,edit)}
   else if(mine){if(docT(mine)>docT(d)&&!(d&&edit>fEdit(n)))await fileDB.doc(slotPath(n)).set(mine);else if(d&&fHash(d)===fHash(mine)){fSeen(n,d);fEditSet(n,edit)}}   /* a hand edit this browser has also changed is merged when the slot is opened */
   else if(d){localStorage.setItem(sKey(n),JSON.stringify(d.save));if(d.run)localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run}));fSeen(n,d)}}catch(e){}}
 TSIG='';CL.ref=fileDB.doc(slotPath(SLOT));await cloudSync()}
/* a game page from before 1.3.1 still open in another tab cannot sleep, and the helper refuses its writes, so it saves only to the browser:
   take that progress in, so this tab never writes an older copy over it, and pass it on to the file (1.3.1 tabs that sleep never write) */
if(sameMac&&typeof addEventListener==='function')addEventListener('storage',e=>{
 if(SLEEP||!e.newValue||(e.key!==sKey(SLOT)&&e.key!==rKey(SLOT)))return;
 let v=null;try{v=JSON.parse(e.newValue)}catch(x){}if(!v||typeof v!=='object')return;
 if(e.key===sKey(SLOT))mergeDoc({save:v});else if(+v.rt>RT)mergeDoc({rt:+v.rt,run:v.run});
 cloudPush()});
/* closing the tab: send what has not reached the file yet, without waiting to read the file first */
if(typeof addEventListener==='function')addEventListener('pagehide',()=>{if(CL.file&&CL.dirty&&CL.ref&&!SLEEP&&!CL.hold&&CL.state!=='bad'&&CL.merged===SLOT){try{const p=CL.ref.set(localDoc());if(p&&p.catch)p.catch(()=>{})}catch(e){}}});

/* ---------- save slots: names, password locks, opening, deleting ---------- */
let LOCKED=false,TSIG='';
const slotOf=n=>SLOTS.s[n]||(SLOTS.s[n]={n:'',t:0});
const slotName=n=>(SLOTS.s[n]&&typeof SLOTS.s[n].n==='string'&&SLOTS.s[n].n)||'Save '+n;
const slotLocked=n=>!!(SLOTS.s[n]&&SLOTS.s[n].ph);
function saveSlots(){if(SLEEP)return;SLOTS.cur=SLOT;try{localStorage.setItem('cc_slots',JSON.stringify(SLOTS))}catch(e){}TSIG='';metaPush()}
/* the lock is a plain game lock, not real security: the password itself is never stored, only a scrambled fingerprint of it */
function pwHash(pw,salt){
 let h1=0xdeadbeef^salt.length,h2=0x41c6ce57;const s=salt+'|'+pw;
 for(let r=0;r<400;r++){for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909)}
 return(h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0')}
const pwOk=(n,pw)=>!slotLocked(n)||pwHash(String(pw||''),String(SLOTS.s[n].salt||''))===SLOTS.s[n].ph;
function setPw(n,oldPw,newPw){
 if(!pwOk(n,oldPw))return false;const m=slotOf(n);newPw=String(newPw||'');
 if(newPw){m.salt=Math.random().toString(36).slice(2,10);m.ph=pwHash(newPw,m.salt)}else{delete m.ph;delete m.salt}
 m.ask=1;m.t=Date.now();saveSlots();return true}
function renameSlot(n,pw,name){if(!pwOk(n,pw))return false;const m=slotOf(n);m.n=String(name||'').replace(/[<>&"']/g,'').replace(/\s+/g,' ').trim().slice(0,18).trim();m.t=Date.now();saveSlots();return true}
/* one line about a slot for the save menu, read from this device's storage; a slot that only exists in the cloud shows the line it was last saved with */
function slotSum(n){
 let s=null,r=null;
 if(n===SLOT){s=SAVE;r=RUN}else{try{s=JSON.parse(localStorage.getItem(sKey(n)))}catch(e){}try{const q=JSON.parse(localStorage.getItem(rKey(n)));r=q&&okRun(q.run)?q.run:null}catch(e){}}
 const m=SLOTS.s[n]||{};
 if(!s||typeof s!=='object')return{empty:!m.sum,text:m.sum||'Empty'};
 const cnt=k=>Array.isArray(s[k])?s[k].length:0,obj=k=>s[k]&&typeof s[k]==='object'?Object.keys(s[k]).filter(q=>s[k][q]).length:0,items=cnt('perks')+cnt('relics')+obj('shs')+obj('ar')+obj('wf')+1,used=(+s.t||0)>0||!!r||items>1;
 if(!used)return{empty:!m.sum,text:m.sum||'Empty'};
 const t=[items+(items===1?' piece':' pieces')+' of equipment',(s.tier|0)?'Peril '+(s.tier|0)+' unlocked':'',cnt('races')?cnt('races')+(cnt('races')===1?' race':' races'):'',(s.best|0)?'endless isle '+(s.best|0):'',r?'run: '+runWhere(r):'no run in progress'].filter(Boolean).join(' · ');
 return{empty:false,text:t}}
function touchSlot(){const m=slotOf(SLOT),t=slotSum(SLOT).text;if(m.sum!==t){m.sum=t;m.t=Date.now();saveSlots()}}
/* a slot deleted on another device is wiped here too, unless it was played again after the deletion */
function applyDeleted(){
 for(let n=1;n<=4;n++){const m=SLOTS.s[n];if(!m||!m.del)continue;let t=0;if(n===SLOT)t=+SAVE.t||0;else try{const s=JSON.parse(localStorage.getItem(sKey(n)));t=(s&&+s.t)||0}catch(e){}
  if(t<m.del&&(n!==SLOT||mode!=='play')){let had=false;try{had=!!localStorage.getItem(sKey(n))||!!localStorage.getItem(rKey(n));localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}if(n===SLOT&&had)loadSlot(n)}}}
function loadSlot(n){SLOT=n;readSave(n);cleanSave();readRun(n);init();mode='title';preview();TSIG=''}
/* open a slot (its password, if it has one, must be right). Only from the title screen */
function openSlot(n,pw){
 if(mode==='play'||n<1||n>4||!pwOk(n,pw))return false;
 if(n!==SLOT){if(CL.ref&&CL.dirty&&CL.state!=='bad'&&(!CL.file||CL.merged===SLOT)){try{const p=CL.ref.set(localDoc());if(p&&p.catch)p.catch(()=>{})}catch(e){}}clearTimeout(CL.tm);touchSlot();loadSlot(n);CL.merged=0;if(CL.db){CL.ref=CL.db.doc(slotPath(n));CL.dirty=false;cloudSync()}}
 LOCKED=false;saveSlots();return true}
function deleteSlot(n,pw){
 if(mode==='play'||n<1||n>4||!pwOk(n,pw))return false;
 const keep=CL.file?localSlotDoc(n):null,open=n===SLOT;if(CL.note&&CL.note.n===n)CL.note=null;
 try{localStorage.removeItem(sKey(n));localStorage.removeItem(rKey(n))}catch(e){}
 const now=Date.now();SLOTS.s[n]={n:'',t:now,del:now};
 if(CL.file){
  /* the save is written to its file first, so the helper can move it into the "old" folder; the open slot's new empty file follows */
  const ref=fileDB.doc(slotPath(n));CL.hold=(CL.hold|0)+1;
  (keep&&docT(keep)>0?ref.set(keep):Promise.resolve()).catch(()=>{}).then(()=>ref.delete()).catch(()=>{}).then(()=>{CL.hold--;if(open&&n===SLOT)cloudPush()})}
 else if(CL.db){try{const p=CL.db.doc(slotPath(n)).delete();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
 if(open){clearTimeout(CL.tm);CL.dirty=false;loadSlot(n);LOCKED=false}
 saveSlots();return true}
LOCKED=slotLocked(SLOT);SLOTSOK=true;

/* ---------- save codes: the same save as text, to carry by hand ---------- */
function makeCode(){try{return'CC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(localDoc()))))}catch(e){return''}}
function loadCode(s){
 try{s=String(s||'').replace(/\s+/g,'');if(!s.startsWith('CC1:'))return false;
  const d=JSON.parse(decodeURIComponent(escape(atob(s.slice(4)))));if(!d||typeof d!=='object'||d.v!==1)return false;
  const run=d.run;d.rt=0;mergeDoc(d);
  if(mode!=='play'&&okRun(run))adoptRun(run,Date.now());
  save();return true}catch(e){return false}}
const ago=t=>{const s=Math.max(0,(Date.now()-(+t||0))/1000);return s<90?'just now':s<5400?Math.round(s/60)+' minutes ago':s<129600?Math.round(s/3600)+' hours ago':Math.round(s/86400)+' days ago'};
const clock=t=>{const d=new Date(t);return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')};
function svMsg(t){$('sv-msg').textContent=t}
function renderSave(){
 const play=mode==='play',r=RUN;
 $('sv-run').textContent=(r?'Saved run: '+runWhere(r)+(r.st==='b'?' (cleared)':r.st==='a'?' (from its start)':'')+', saved '+ago(r.t)+'. ':'No saved run. ')+(play?'The game saves by itself every minute, and whenever you reach an island, clear it, open a chest or take a boon. If you leave in the middle of a fight, you come back at the start of that island.':'A saved run is kept until you finish it, lose it or start a new one.');
 $('sv-btn').innerHTML=play?'<button data-sv="now">Save now</button><button data-sv="quit">Save and go to the main menu</button>':(r?'<button data-sv="cont" class="on">Continue the saved run</button>':'')+'<button data-sv="new">'+(r&&svAsk?'Yes, drop the saved run and start again':'Start a new run')+'</button>';
 const fm=CL.file||CL.local||CL.state==='wait'&&onThisMac();
 $('sv-h').textContent=fm?'Save file':'Sync between your devices';$('sv-sync').textContent=fm?'Save to the file now':'Sync now';$('sv-sync').hidden=!!CL.local;
 $('sv-cl').textContent=CL.local?'No save file here. If an older game window is still open, close it. Then double-click start-game.command, and your progress is also kept in a JSON file. The save code below works everywhere.':fm?{wait:'Looking for the save file…',sync:'Writing the save file…',ok:'Saved at '+clock(CL.last)+' to '+CL.file+'/save'+SLOT+'.json.',err:'The save file could not be written just now. Your progress is still saved in this browser. If the window that started the game was closed, or Claude started the game and that chat has ended, double-click start-game.command again.',bad:'save'+SLOT+'.json in '+CL.file+' cannot be read: it may have been changed by hand. The game will not write over it. Fix it, or move it out of that folder, then press "Save to the file now". Your progress is still saved in this browser.',off:'The save file is not available just now.'}[CL.state]+(CL.state!=='ok'||!CL.note||CL.note.n!==SLOT?'':{took:' The file had been changed outside the game, so the game now uses it as it is.',kept:' The file had been changed outside the game while this save was in use, so the game combined it with its own progress (that way things can be added, not taken away). The changed file is kept in the "old" folder.',gone:' This save was deleted in another browser, so it is empty here too.'}[CL.note.k])+(CL.state==='bad'||!CL.file?'':' The game keeps this file up to date by itself and reads it back if the browser loses its data. Save names and passwords are not in it.'):{wait:'Connecting to your Claude account…',sync:'Syncing…',ok:'Synced with your Claude account at '+clock(CL.last)+'.',err:'The sync service could not be reached just now. Your progress is still saved on this device. Try again in a moment.',off:'Sync is not available in this view. It needs the game opened inside Claude while you are signed in. The save code below works everywhere.'}[CL.state]+' Unlocks, upgrades, races, Peril levels and your saved run follow your Claude account: open the game on another device with the same account and it loads them. Nothing unlocked is ever removed by a sync.';
 const lk=slotLocked(SLOT);
 $('sl-i').textContent='You are playing "'+slotName(SLOT)+'" (save '+SLOT+' of 4). '+(lk?'It has a password, which is asked for to open, change or delete this save.':'It has no password. Set one and it will be asked for to open, change or delete this save.')+' Use a password you do not use anywhere else: this is a simple game lock, not real security, and a forgotten password cannot be recovered. Other saves are opened from the main menu.';
 $('sl-old').hidden=!lk;$('sl-off').hidden=!lk;
 $('sv-sync').disabled=!CL.ref||CL.busy}
function slMsg(t){$('sl-msg').textContent=t}
/* ================= forging: materials dropped by foes, the forge, and the hammering minigame ================= */
let FG=null,mats=[];
const canForge=w=>!!FORGE[w]&&!forged(w)&&SAVE.mat.iron>=FORGE[w].iron&&SAVE.mat.wood>=FORGE[w].wood;
const costText=w=>{const c=FORGE[w];return[c.iron?c.iron+' iron':'',c.wood?c.wood+' wood':''].filter(Boolean).join(' and ')};
function dropMat(k,x,y,n){n=dropN(n);for(let i=0;i<n;i++)mats.push({k,x:clamp(x+(i-(n-1)/2)*18,24,WW-24),y:y-10,vy:-250-rnd()*90,on:false,a:rnd()*6})}
/* knights drop iron (1 in 2; the Fortune perk raises that to always at level 5, plus up to a 30% chance of one more), goblins always drop wood, mini bosses drop 5 iron and 7 wood */
function lootFrom(o){
 if(o.boss||o.child)return;
 const fl=P.pk.includes('lucky')?clamp(P.pls.lucky|0,1,5):0,extra=rnd()<.06*fl?1:0;
 if(o.mini){dropMat('iron',o.x,cy(o)-12,5);dropMat('wood',o.x,cy(o)+8,7);return}   /* every mini boss drops 5 iron and 7 wood */
 if(o.t==='knight'){const n=(rnd()<.5+.1*fl?1:0)+extra;if(n)dropMat('iron',o.x,cy(o),n)}
 else if(o.t==='goblin'||o.t==='tgob'){dropMat('wood',o.x,cy(o),1+extra);SAVE.gk=(SAVE.gk|0)+1;save();
  if(SAVE.gk>=50)unlockRace('goblin');else if(SAVE.gk%10===0&&!SAVE.races.includes('goblin'))pops.push({x:P.x,y:P.y-88,t:SAVE.gk+' of 50 goblins',l:1.4,c:'#8fce6a'})}}
function matStep(dt){
 let got=false;
 mats=mats.filter(m=>{land(m,dt);m.a+=dt*3;
  if(cleared&&m.on){const dx=P.x-m.x;m.x+=sgn(dx)*Math.min(Math.abs(dx),340*dt)}   /* once the island is cleared, what is left slides over to you */
  if(Math.abs(P.x-m.x)<30&&Math.abs((P.y-22)-(m.y-8))<48){SAVE.mat[m.k]=clamp((SAVE.mat[m.k]|0)+1,0,9999);got=true;
   pops.push({x:P.x+(rnd()-.5)*16,y:P.y-70,t:'+1 '+(m.k==='iron'?'Iron':'Wood'),l:1,c:m.k==='iron'?'#dfe6f2':'#e0a868'});spark(m.x,m.y-8,m.k==='iron'?'#dfe6f2':'#e0a868',6);return false}
  return m.y<H+300});
 if(got){save();if(cleared)saveRun()}}   /* a cleared island's checkpoint lists what still lies there, so it must forget what was just picked up */
/* sailing on from a cleared island: whatever iron and wood has not reached you yet is yours too */
function matTake(){if(!mats.length)return;for(const m of mats)if(m.y<H)SAVE.mat[m.k]=clamp((SAVE.mat[m.k]|0)+1,0,9999);mats=[];save()}
function matIcon(k,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.lineWidth=1.3;g.strokeStyle='#14101c';
 if(k==='iron'){g.fillStyle=lg(0,-10,0,0,'#f2f6fc','#7c8698');g.beginPath();g.moveTo(-9,0);g.lineTo(-6,-9);g.lineTo(6,-9);g.lineTo(9,0);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(-4.5,-7.5,6,1.8)}
 else{g.fillStyle=lg(0,-9,0,0,'#c98a4a','#7a4a22');rr(-10,-8,20,8,3.5);g.fill();g.stroke();g.fillStyle='#e8c08a';g.beginPath();g.ellipse(8,-4,2.6,3.6,0,0,TAU);g.fill();g.stroke();g.strokeStyle='rgba(60,30,10,.6)';g.lineWidth=1;g.beginPath();g.moveTo(-7,-5.5);g.lineTo(3,-5.5);g.moveTo(-5,-2.5);g.lineTo(4,-2.5);g.stroke()}
 g.restore()}
function drawMats(){mats.forEach(m=>{const by=m.on?Math.sin(m.a)*2.2:0;
  halo(m.x,m.y-8,18,m.k==='iron'?'#c8dcff':'#ffbe6e',.55);
  matIcon(m.k,m.x,m.y-2+by,1)})}

/* ---------- the forge and its minigame: hammer with Space until the bar is full ---------- */
/* enh: instead of making a weapon, enhance one you carry for +10% damage until the run ends. Each forge does this once.
   Four different jobs, each with its own station and animation:
   forge  - heat the steel in the furnace with the bellows, then hammer it on the anvil while it takes the weapon's shape, then quench it
   carve  - the bow: carve the stave, bend it over steam, string it
   temper - enhancing a blade: grind its edge on a turning whetstone
   string - enhancing the bow: wax the string and oil the limbs */
const canEnh=w=>!!CUR.forge&&!gs.fu&&carried().includes(w);
const FTTL={forge:'Forging the ',carve:'Carving the ',temper:'Sharpening the ',string:'Restringing the '};
function forgeHint(f){const k=f.kind;return k==='forge'?(f.hot?'Hammer it! Tap Space':'Pump the bellows! Tap Space'):k==='carve'?(f.p<.6?'Carve! Tap Space':f.p<.85?'Bend it! Tap Space':'String it! Tap Space'):k==='temper'?'Grind the edge! Tap Space':'Wax the string! Tap Space'}
function startForge(w,enh){
 if(!CUR.forge||FG||(enh?!canEnh(w):!canForge(w)))return;
 const kind=enh?(w===3?'string':'temper'):(w===3?'carve':'forge');
 FG={w,p:0,t:0,sw:0,n:0,done:0,enh:enh?1:0,kind,hot:0,wa:0,cv:null,hv:null};P.x=gs.fx-46;P.y=G;P.f=1;P.vy=0;P.on=true;P.act='';P.sk0='';P.hk=0;P.blk=0;P.dash=0;P.mv=false;P.ivx=0;for(const k in D)D[k]=0;
 say({forge:'Heat the steel first: pump the bellows! Tap Space as fast as you can',carve:'Carve the bow from the wood! Tap Space as fast as you can',temper:'Grind a keener edge on the whetstone! Tap Space as fast as you can',string:'Wax the string and oil the limbs! Tap Space as fast as you can'}[kind],3.4)}
const steamPuff=(x,y,n)=>{for(let i=0;i<n;i++)fx.push({x:x+(rnd()-.5)*36,y:y-rnd()*8,vx:(rnd()-.5)*46,vy:-50-rnd()*90,l:.8+rnd()*.7,c:'rgba(232,238,246,.5)',s:8+rnd()*11,rd:1,nog:1})};
function forgeStep(dt){
 const f=FG,k=f.kind,x=gs.fx;f.t+=dt;if(f.sw>0)f.sw-=dt;f.wa+=dt*(k==='temper'?5+22*f.p+30*Math.max(0,f.sw)/.18:0);
 /* you step to the furnace to heat the steel, to the anvil to hammer it, and close to the bench to wax a bow */
 {const tx=k==='forge'&&!f.hot&&!(f.done>0)?x+14:(k==='string'?x-30:x-46),d=tx-P.x;P.mv=Math.abs(d)>2;if(P.mv){P.x+=sgn(d)*Math.min(Math.abs(d),170*dt);P.wt+=dt*14;P.f=d>0?1:-1}else{P.x=tx;P.f=1}}
 if(f.done>0){f.done-=dt;if(rnd()<dt*30)fx.push({x:x+(rnd()-.5)*70,y:G-60-rnd()*50,vx:(rnd()-.5)*80,vy:-60-rnd()*80,l:.7,c:f.enh?['#8fdcff','#ffffff','#c8f0ff'][Math.floor(rnd()*3)]:(k==='carve'?['#9dff7a','#ffffff','#ffe9a0'][Math.floor(rnd()*3)]:['#ffd24a','#ffffff','#ff9a3a'][Math.floor(rnd()*3)]),s:4,rd:1,gl:1,nog:1});if(f.done<=0)FG=null;return}
 if(tap('tab')){FG=null;say('You put your tools down. Nothing was used up',2.6);return}
 let hit=tap('w');if(tap('e'))hit=true;if(tap('enter'))hit=true;
 if(hit){f.p=Math.min(1,f.p+.06);f.sw=.18;f.n++;
  if(k==='carve'){/* each stroke of the knife sends shavings flying; over the steam the stave bends; then the string goes on */
   shake=Math.max(shake,1.5);
   if(f.p<.6)for(let i=0;i<5;i++)fx.push({x:x-8+rnd()*26,y:G-34,vx:60+rnd()*200,vy:-90-rnd()*150,l:.5+rnd()*.4,c:['#f0d6a8','#d9a066','#b8843a'][Math.floor(rnd()*3)],s:3+rnd()*3,hh:1.6+rnd()});
   else if(f.p<.85)steamPuff(x-2,G-34,3);
   else rings.push({x:x-2,y:G-44,l:.18,m:.18,R:22,c:'#f0f0f0'})}
  else if(k==='forge'&&!f.hot){/* a pump of the bellows: the fire roars and embers fly from the chimney */
   shake=Math.max(shake,1.5+3*f.p);
   for(let i=0;i<6;i++)fx.push({x:x+67+(rnd()-.5)*10,y:G-100,vx:(rnd()-.5)*90,vy:-140-rnd()*200,l:.5+rnd()*.5,c:rnd()<.5?'#ffd24a':'#ff8a2a',s:2.5+rnd()*2,rd:1,gl:1,nog:1});
   for(let i=0;i<5;i++)fx.push({x:x+56,y:G-16,vx:-40-rnd()*150,vy:-60-rnd()*120,l:.3+rnd()*.3,c:'#ffb040',s:2.5,rd:1,gl:1});
   if(f.p>=.3){f.hot=1;flash=Math.max(flash,.22);ring(x+67,G-18,70,'#ffe9a0');say('White hot! Now hammer it into shape',2.6)}}
  else if(k==='forge'){/* a hammer blow: sparks burst from the glowing steel */
   shake=Math.max(shake,3+4*f.p);hst=Math.max(hst,.015);
   for(let i=0;i<8+Math.floor(8*f.p);i++)fx.push({x:x+(rnd()-.5)*12,y:G-29,vx:(rnd()-.5)*340,vy:-120-rnd()*270,l:.35+rnd()*.3,c:rnd()<.5?'#ffd24a':(rnd()<.5?'#ffffff':'#ff8a2a'),s:3,rd:1,gl:1});
   rings.push({x,y:G-28,l:.2,m:.2,R:26+18*f.p,c:'#ffd24a'});impact(x-2+(rnd()-.5)*26,G-32,'#ffd9a0',0,undefined,.55)}
  else if(k==='temper'){/* the blade bites the turning stone: a stream of sparks */
   shake=Math.max(shake,1.2+2*f.p);
   for(let i=0;i<11+Math.floor(8*f.p);i++)fx.push({x:x-2+rnd()*4,y:G-33,vx:130+rnd()*330,vy:-170+rnd()*190,l:.25+rnd()*.35,c:['#ffffff','#ffe9a0','#8fdcff','#ffd24a'][Math.floor(rnd()*4)],s:2+rnd()*2,rd:1,gl:1});
   if(f.n%4===0)steamPuff(x-2,G-8,1)}
  else{/* a stroke of wax: the string hums and flecks of wax fall */
   for(let i=0;i<5;i++)fx.push({x:x-7+(rnd()-.5)*4,y:G-62+(rnd()-.5)*44,vx:(rnd()-.5)*50,vy:10+rnd()*40,l:.5+rnd()*.4,c:rnd()<.6?'#ffe9a0':'#fff8d8',s:2+rnd()*1.5,rd:1,gl:1,nog:1});
   rings.push({x:x-7,y:G-62,l:.16,m:.16,R:12+10*f.p,c:'#9dff7a'})}}
 else f.p=Math.max(f.hot?.3:0,f.p-.12*dt);
 if(f.p>=1&&f.enh){P.en[f.w]=(P.en[f.w]|0)+1;gs.fu=1;stats();f.done=2.4;flash=.35;shake=k==='string'?5:10;ring(x,G-44,130,k==='string'?'#9dff7a':'#8fdcff');ring(x,G-44,80,'#ffffff');
  say((k==='string'?'Waxed and strung tight: the ':'Honed: the ')+WP[f.w].n+' deals +'+P.en[f.w]*10+'% damage until this run ends. Glow stage '+enhSt(P.en[f.w])+' of 5',4);saveRun()}
 else if(f.p>=1){const c=FORGE[f.w];SAVE.mat.iron-=c.iron;SAVE.mat.wood-=c.wood;SAVE.wf[f.w]=1;const l=carried();if(l.length<2){l.push(f.w);SAVE.wl=l}save();
  f.done=k==='carve'?2.6:3.3;flash=k==='carve'?.25:.5;shake=k==='carve'?5:14;ring(x,G-40,130,k==='carve'?'#9dff7a':'#ffd24a');ring(x,G-40,80,'#ffffff');
  if(k==='forge')steamPuff(x-2,G-30,16);   /* quenched: a cloud of steam */
  say((k==='carve'?'Carved and strung: the ':'Forged and quenched: the ')+WP[f.w].n+'!'+(carried().includes(f.w)?' It is your second weapon (key 2)':' Carry it from the Inventory in the camp'),4)}}
/* how hot steel looks: dull grey, cherry red, orange, straw yellow, white */
function heatCol(h){h=clamp(h,0,1);return h<.33?mix('#5a5f6a','#c8281a',h/.33):h<.66?mix('#c8281a','#ff8a2a',(h-.33)/.33):mix('#ff8a2a','#fff6d0',(h-.66)/.34)}
/* the weapon being made, drawn small into its own picture so it can be shown glowing hot */
function forgePic(f){
 if(f.cv&&f.cs===S)return;const mk=()=>{const c=document.createElement('canvas');c.width=Math.ceil(100*S);c.height=Math.ceil(56*S);return c};
 f.cv=mk();f.hv=mk();f.cs=S;const o0=g;g=f.cv.getContext('2d');try{g.setTransform(S,0,0,S,34*S,28*S);g.scale(.62,.62);weapon2(f.w===3?0:-24,0,0,f.w,0,2)}finally{g=o0}}
function drawForgeProp(){
 if(!CUR.forge||gs.fx===undefined)return;
 const x=gs.fx,f=FG,k=f?f.kind:'',q=f?clamp(f.sw/.18,0,1):0,blow=k==='forge'&&!f.hot&&!(f.done>0)?q:0,fl=(.75+.25*Math.sin(T*13)+(f?.2:0))*(1+.55*blow),ink='#14101c';
 g.lineJoin='round';g.strokeStyle=ink;g.lineWidth=1.4;
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+40,G+2,82,6,0,0,TAU);g.fill();
 /* bellows beside the furnace: it squeezes with every pump */
 {const sq=1-.55*blow;g.fillStyle='#7a4a22';g.beginPath();g.moveTo(x+99,G-12);g.lineTo(x+124,G-12-11*sq);g.lineTo(x+124,G-12+9*sq);g.closePath();g.fill();g.stroke();g.fillStyle='#c98a4a';g.beginPath();g.moveTo(x+101,G-12);g.lineTo(x+122,G-12-8*sq);g.lineTo(x+122,G-12-3*sq);g.closePath();g.fill();g.fillStyle='#3a2414';g.fillRect(x+124,G-13.5,9,3);g.strokeRect(x+124,G-13.5,9,3)}
 /* furnace */
 g.fillStyle=lg(0,G-70,0,G,'#8c8794','#4a4654');g.beginPath();g.moveTo(x+36,G);g.lineTo(x+36,G-52);g.lineTo(x+48,G-66);g.lineTo(x+86,G-66);g.lineTo(x+98,G-52);g.lineTo(x+98,G);g.closePath();g.fill();g.stroke();
 g.fillStyle='#5a5664';g.fillRect(x+58,G-96,18,30);g.strokeRect(x+58,G-96,18,30);g.fillStyle='#3a3644';g.fillRect(x+55,G-100,24,6);g.strokeRect(x+55,G-100,24,6);
 g.strokeStyle='rgba(20,16,28,.45)';g.lineWidth=1;g.beginPath();g.moveTo(x+38,G-30);g.lineTo(x+96,G-30);g.moveTo(x+40,G-50);g.lineTo(x+94,G-50);g.moveTo(x+56,G-66);g.lineTo(x+56,G-50);g.moveTo(x+78,G-50);g.lineTo(x+78,G-30);g.stroke();g.strokeStyle=ink;g.lineWidth=1.4;
 g.fillStyle='#1a0c08';g.beginPath();g.moveTo(x+50,G-4);g.lineTo(x+50,G-26);g.quadraticCurveTo(x+67,G-44,x+84,G-26);g.lineTo(x+84,G-4);g.closePath();g.fill();g.stroke();
 g.fillStyle=blow>.3?'#ffb040':'#ff8a2a';g.beginPath();g.moveTo(x+54,G-5);g.quadraticCurveTo(x+56,G-22*fl,x+62,G-12);g.quadraticCurveTo(x+67,G-36*Math.min(fl,1.12),x+72,G-12);g.quadraticCurveTo(x+78,G-24*fl,x+80,G-5);g.closePath();g.fill();
 g.fillStyle='#ffe9a0';g.beginPath();g.moveTo(x+60,G-5);g.quadraticCurveTo(x+67,G-22*Math.min(fl,1.3),x+74,G-5);g.closePath();g.fill();
 halo(x+67,G-18,70+30*blow,'#ff8c32',Math.min(1,.5*fl));
 if(blow>0){g.fillStyle='#ffb040';g.beginPath();g.moveTo(x+62,G-100);g.quadraticCurveTo(x+60,G-112-10*blow,x+67,G-118-16*blow);g.quadraticCurveTo(x+74,G-112-10*blow,x+72,G-100);g.closePath();g.fill();halo(x+67,G-106,22,'#ffb040',.7*blow)}
 for(let i=0;i<3;i++){const u=((T*.35+i/3)%1);g.fillStyle='rgba(200,200,210,'+(.35*(1-u)).toFixed(2)+')';circ(x+67+Math.sin(T+i*2)*6*u,G-104-u*46,5+u*9);g.fill()}
 const done=f&&f.done>0,p=f?f.p:0;
 if(k==='carve'||k==='string'){/* workbench; shavings pile up under it while a bow is carved */
  g.fillStyle='#8a5a2c';g.beginPath();g.moveTo(x-24,G);g.lineTo(x-19,G-24);g.lineTo(x-14,G-24);g.lineTo(x-16,G);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(x+12,G);g.lineTo(x+10,G-24);g.lineTo(x+15,G-24);g.lineTo(x+20,G);g.closePath();g.fill();g.stroke();
  g.fillStyle=lg(0,G-30,0,G-23,'#c98a4a','#8a5a2c');rr(x-28,G-30,54,7,2);g.fill();g.stroke();
  if(k==='carve'){const pile=done?1:Math.min(1,p/.6);g.fillStyle='#e8c890';for(let i=0;i<Math.floor(3+pile*11);i++){g.beginPath();g.ellipse(x+18+hsh(i,3)*40,G-2-hsh(i,5)*5*pile,3+hsh(i,7)*3,1.4,hsh(i,9)*3,0,TAU);g.fill()}
   if(!done&&p>=.6&&p<.85){/* a kettle steams under the stave while it is bent */g.fillStyle='#4a4654';rr(x-10,G-22,16,10,3);g.fill();g.stroke();for(let i=0;i<3;i++){const u=(T*.9+i/3)%1;g.fillStyle='rgba(232,238,246,'+(.4*(1-u)).toFixed(2)+')';circ(x-2+Math.sin(T*3+i)*4,G-26-u*18,3+u*5);g.fill()}}}
  else{/* a vise holds the bow upright; a pot of wax stands by */g.fillStyle='#5a5664';rr(x-8,G-37,12,8,2);g.fill();g.stroke();g.fillStyle='#3a3644';g.fillRect(x-10,G-39,16,3);g.fillStyle='#caa24a';rr(x+10,G-37,9,7,2);g.fill();g.stroke();g.fillStyle='#ffe9a0';g.fillRect(x+11.4,G-36.4,6.2,2)}}
 else if(k==='temper'){/* whetstone wheel on a wooden frame over a water trough */
  g.fillStyle='#5a3a1e';g.beginPath();g.moveTo(x-22,G);g.lineTo(x-7,G-19);g.lineTo(x-3,G-17);g.lineTo(x-15,G);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(x+18,G);g.lineTo(x+3,G-19);g.lineTo(x-1,G-17);g.lineTo(x+11,G);g.closePath();g.fill();g.stroke();
  g.fillStyle=lg(0,G-8,0,G,'#6a7080','#3a4050');rr(x-20,G-8,36,8,2);g.fill();g.stroke();g.fillStyle='rgba(120,190,255,.7)';g.fillRect(x-18,G-7,32,2.4);
  g.save();g.translate(x-2,G-18);g.rotate(f.wa);g.fillStyle=lg(-14,-14,14,14,'#c8ccd4','#8a8e98','#6a6e78');circ(0,0,14);g.fill();g.stroke();g.strokeStyle='rgba(40,44,54,.5)';g.lineWidth=1;circ(0,0,9.5);g.stroke();g.beginPath();for(let i=0;i<6;i++){const a=i*PI/3;g.moveTo(Math.cos(a)*10.5,Math.sin(a)*10.5);g.lineTo(Math.cos(a)*13.4,Math.sin(a)*13.4)}g.stroke();g.fillStyle='#3a2414';circ(0,0,3);g.fill();g.fillStyle='#caa24a';circ(0,0,1.2);g.fill();g.restore();g.strokeStyle=ink;g.lineWidth=1.4;
  if(!done)halo(x-2,G-32,10+16*q,'#ffe9a0',.35+.6*q)}
 else{/* anvil */
  g.fillStyle=lg(0,G-28,0,G,'#6a7080','#2c3040');g.beginPath();g.moveTo(x-22,G-26);g.lineTo(x+18,G-26);g.lineTo(x+18,G-19);g.lineTo(x+7,G-16);g.lineTo(x+7,G-8);g.lineTo(x+14,G);g.lineTo(x-14,G);g.lineTo(x-7,G-8);g.lineTo(x-7,G-16);g.lineTo(x-16,G-17);g.lineTo(x-30,G-22);g.closePath();g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-20,G-25.4,36,1.6)}
 if(f){const w=f.w,dn=k==='carve'?2.6:(f.enh?2.4:3.3),cool=k==='forge'?.9:0,lift=done?clamp((dn-cool-f.done)/(dn-cool),0,1)*46:0;
  if(k==='forge'){forgePic(f);
   if(!f.hot&&!done){/* the bar lies in the fire and changes colour as it heats */
    const h=p/.3,c=heatCol(.12+.88*h);halo(x+66,G-18,10+18*h,'#ffb040',.3+.6*h);g.fillStyle=c;rr(x+56,G-21,22,5.4,2);g.fill();g.strokeStyle=ink;g.lineWidth=1;g.stroke();g.lineWidth=1.4}
   else{/* on the anvil the glowing lump is drawn out, blow by blow, into the weapon; then it is quenched and cools to steel */
    const r=done?1:clamp((p-.3)/.7,0,1),hc=done?heatCol(.85*clamp((f.done-(dn-cool))/cool,0,1)):heatCol(.74+.26*q-.2*r),hx=f.hv.getContext('2d');
    hx.globalCompositeOperation='copy';hx.drawImage(f.cv,0,0);hx.globalCompositeOperation='source-in';hx.fillStyle=hc;hx.fillRect(0,0,f.hv.width,f.hv.height);
    const coolK=done?clamp((dn-f.done)/cool,0,1):0;
    g.save();g.translate(x-2,G-30-lift);if(done&&lift>0){halo(0,-6,70,'#ffdc78',.75);g.rotate(-.5*Math.min(1,lift/12)+Math.sin(T*3)*.06)}
    if(!done||coolK<1)halo(0,0,18+26*(done?1-coolK:.6+.4*q),'#ff8a2a',(done?1-coolK:.5+.4*q));
    if(r<1){const bl=lerp(26,54,r),bh=lerp(8.5,3.4,r);g.globalAlpha=1-r;g.fillStyle=hc;rr(-bl/2,-bh/2,bl,bh,2.4);g.fill();g.strokeStyle='rgba(120,30,10,.7)';g.lineWidth=1;g.stroke();g.globalAlpha=1}
    const sc=done?lerp(1,1/.62,Math.min(1,lift/14)):1;g.scale(lerp(.5,1,r)*sc,lerp(1.7,1,r)*sc);
    g.globalAlpha=r*(1-coolK);g.drawImage(f.hv,-34,-28,f.hv.width/S,f.hv.height/S);g.globalAlpha=r*(done?coolK:0);if(done)g.drawImage(f.cv,-34,-28,f.cv.width/S,f.cv.height/S);
    g.restore();g.globalAlpha=1}}
  else if(k==='carve'){
   if(!done){/* the stave is whittled thin, bent into a curve, then strung */
    const thin=clamp(p/.6,0,1),bend=clamp((p-.6)/.25,0,1),str=clamp((p-.85)/.15,0,1);g.lineCap='round';
    g.strokeStyle=ink;g.lineWidth=7-3*thin;g.beginPath();g.moveTo(x-30,G-33);g.quadraticCurveTo(x-2,G-33-28*bend,x+26,G-33);g.stroke();g.strokeStyle=mix('#f0d6a8','#a8682c',thin);g.lineWidth=5-2.8*thin;g.stroke();
    if(str>0){g.strokeStyle='rgba(245,245,245,'+str.toFixed(2)+')';g.lineWidth=1;g.beginPath();g.moveTo(x-30,G-33);g.lineTo(x+26,G-33);g.stroke();g.fillStyle='#caa24a';g.globalAlpha=str;g.fillRect(x-32,G-35,3,4);g.fillRect(x+25,G-35,3,4);g.globalAlpha=1}g.lineCap='butt'}
   else{g.save();g.translate(x-2,G-30-lift);halo(0,-6,70,'#b8ff9a',.7);g.rotate(-.5+Math.sin(T*3)*.06);weapon2(0,0,0,3,0,2);g.restore()}}
  else if(k==='string'){/* the bow stands in the vise: its string hums at each stroke and the limbs take on a sheen */
   g.save();g.translate(x-2,G-66-lift);if(done){halo(0,0,70,'#b8ff9a',.7);g.rotate(Math.sin(T*3)*.06)}g.scale(.92,.92);
   weapon2(0,0,0,3,done?0:-Math.abs(Math.sin(T*70))*5*q,2);
   g.strokeStyle='rgba(255,244,190,'+(.85*(done?1:p)).toFixed(2)+')';g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(-4,-29);g.bezierCurveTo(13.4,-21,13.4,21,-4,29);g.stroke();
   {const u=(T*.8)%1;g.fillStyle='rgba(255,255,255,'+(.9*(done?1:p)*(1-u)).toFixed(2)+')';const t=u,bx=(1-t)*(1-t)*(1-t)*-4+3*(1-t)*(1-t)*t*13.4+3*(1-t)*t*t*13.4+t*t*t*-4,by=(1-t)*(1-t)*(1-t)*-29+3*(1-t)*(1-t)*t*-21+3*(1-t)*t*t*21+t*t*t*29;circ(bx,by,1.8);g.fill()}
   g.restore();g.lineCap='butt'}
  else if(done){/* a honed blade rises from the stone, a cold light running along it */
   g.save();g.translate(x-2,G-34-lift);halo(0,-6,70,'#8fdcff',.75);g.rotate(-.5+Math.sin(T*3)*.06);weapon2(-24,0,0,w,0,2);
   {const L=w===1?80:w===4?26:w===5?60:w===2?58:52,u=(T*1.1)%1;halo(-24+L*u,0,12,'#ffffff',.9*(1-u))}g.restore()}
  if(!done){const bw=120,bx=x-bw/2,by=G-132;g.fillStyle='rgba(8,4,16,.8)';rr(bx-3,by-3,bw+6,16,8);g.fill();g.fillStyle=k==='temper'?lg(bx,0,bx+bw,0,'#5aa8e8','#e8f6ff'):(k==='string'||k==='carve'?lg(bx,0,bx+bw,0,'#6ac84a','#e0ffc0'):lg(bx,0,bx+bw,0,'#ff8a2a','#ffe9a0'));rr(bx,by,Math.max(10,bw*p),10,5);g.fill();g.strokeStyle='#ffd24a';g.lineWidth=1.2;rr(bx-3,by-3,bw+6,16,8);g.stroke();
   if(k==='forge'){g.fillStyle='rgba(255,255,255,.8)';g.fillRect(bx+bw*.3-.6,by-2,1.2,14)}
   g.font='bold 12px '+FB;g.textAlign='center';g.strokeStyle='#000000';g.lineWidth=3;g.fillStyle='#ffffff';const t=FTTL[k]+WP[w].n;g.strokeText(t,x,by-10);g.fillText(t,x,by-10);
   if(Math.sin(T*10)>-.3){const t2=forgeHint(f);g.fillStyle='#ffd24a';g.strokeText(t2,x,by+30);g.fillText(t2,x,by+30)}
   g.font='10px '+FB;g.fillStyle='#e8e0f4';g.strokeText('Tab stops',x,by+44);g.fillText('Tab stops',x,by+44)}}
 else if(mode==='play'&&!cut&&cleared&&Math.abs(P.x-x)<56&&P.y>=G-5)prompt(x,G-82,'E  forge')}
function renderForge(){
 $('fgm').textContent='You have '+SAVE.mat.iron+' iron and '+SAVE.mat.wood+' wood. Knights drop iron and goblins drop wood: walk over it to pick it up. A weapon you forge is yours for good, in every run. You carry two weapons at a time and choose them in the Inventory.';
 $('fge').textContent=gs.fu?'This forge has done its work for this run. Find another one to enhance again.':'Each forge can hone one of the weapons you carry: +10% damage with it until this run ends. It costs nothing, and it adds up from forge to forge. The weapon glows brighter each time, in five stages.';
 $('fgel').innerHTML=carried().map(w=>{const lv=(P.en&&P.en[w])|0;return card(icon('weapon',w),'Enhance · '+(lv?'+'+lv*10+'% so far this run · glow stage '+enhSt(lv)+' of 5':'not enhanced yet'),WP[w].n,(w===3?'Wax its string and oil its limbs at the bench':'Grind its edge on the whetstone')+': +10% damage with this weapon for the rest of the run.','<button data-enh="'+w+'"'+(canEnh(w)?'':' disabled')+'>'+(gs.fu?'This forge is spent':'Enhance (+10% damage)')+'</button>',lv?'eq':'')}).join('');
 $('fgl').innerHTML=[1,2,3,4].map(w=>{const done=forged(w),can=canForge(w);return card(icon('weapon',w),done?'Weapon · forged':'Weapon · needs '+costText(w),WP[w].n,WP[w].info,'<button data-forge="'+w+'"'+(can?'':' disabled')+'>'+(done?'Already forged':can?'Forge it':'Not enough materials')+'</button>',done?'eq':'')}).join('')}
/* ================= attack visuals: area attacks in the attacker's colour, shockwaves, projectiles ================= */
let blasts=[];
const ZRED='#ff3b3b';
const ECOL={shaman:'#ff7a3a',spitter:'#a8ff4a',bomber:'#ff7a3c',archer:'#ffe9a0',sniper:'#ffd24a',skeleton:'#ece6d8',wraith:'#b08aff',harpy:'#e04a7a',brute:'#ff6a55',knight:'#8fdcff'};
/* the colour of a foe's magic: mini bosses and casters have their own, the Count's is crimson */
const foeCol=o=>o&&o===B?'#ff2d55':(o&&o.mini&&MB[o.t]?MB[o.t].col:(o&&ECOL[o.t])||ZRED);
/* an explosion with a shockwave: a flash, a column of fire, a ring that races along the ground, a dome, rays, sparks, rubble and smoke */
function blast(x,r,c,y,nc){
 c=c||ZRED;y=y===undefined?G:y;
 if(r>300){for(let i=0;i<9;i++)blasts.push({x:cam+W*(i+.5)/9+(rnd()-.5)*40,y,r:74,c,l:.6,m:.6,dl:rnd()*.14});
  if(fx.length<600)for(let i=0;i<48;i++)fx.push({x:cam+rnd()*W,y:y-6,vx:(rnd()-.5)*200,vy:-200-rnd()*320,l:.5+rnd()*.4,c:rnd()<.25?'#ffffff':c,s:3+rnd()*3,rd:1,gl:1});
  return}
 blasts.push({x,y,r,c,l:.55,m:.55,dl:0});
 if(fx.length<600){const n=Math.round(clamp(r/4,14,40));
  for(let i=0;i<n;i++){const a=PI+rnd()*PI,v=120+rnd()*r*3.2;fx.push({x:x+(rnd()-.5)*r*1.1,y:y-4,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.9-60,l:.35+rnd()*.4,c:rnd()<.3?'#ffffff':c,s:2.5+rnd()*3.5,rd:1,gl:1})}
  debris(x,y,th.dirt[0],Math.round(n*.3));for(let i=Math.round(n*.3);i>0;i--)debris(x+(rnd()-.5)*r*1.3,y,th.dirt[0],1);
  for(let i=0;i<8;i++)fx.push({x:x+(rnd()-.5)*r*.9,y:y-8,vx:(rnd()-.5)*50,vy:-30-rnd()*50,l:.7+rnd()*.5,c:'rgba(30,24,40,.34)',s:10+rnd()*10,rd:1,nog:1})}
 if(y>=G-1&&!nc)cracks.push({x,y,l:2.5,big:r>=100?1:0})}
function drawBlasts(){
 g.globalCompositeOperation='lighter';g.lineCap='round';
 for(const b of blasts){if(b.dl>0)continue;const u=1-b.l/b.m,e=1-(1-u)*(1-u),a=1-u,r=b.r;
  halo(b.x,b.y-4,r*(.9+.5*e),b.c,a*.9);
  pillar(b.x,b.y+2,r*(.9-.5*u),(70+r*.9)*(.5+.5*e),b.c,a);pillar(b.x,b.y+2,r*.34*(1-u),(60+r*.8)*(.5+.5*e),'#ffffff',a*.8);
  g.globalAlpha=a*.7;g.strokeStyle=b.c;g.lineWidth=4*(1-u)+1;g.beginPath();g.ellipse(b.x,b.y,r*(.12+.6*e),r*(.12+.6*e)*.2,0,0,TAU);g.stroke();g.globalAlpha=a;g.strokeStyle=b.c;g.lineWidth=7*(1-u)+1.5;g.beginPath();g.ellipse(b.x,b.y,r*(.25+.95*e),r*(.25+.95*e)*.2,0,0,TAU);g.stroke();
  g.strokeStyle='#ffffff';g.lineWidth=2.5*(1-u)+.6;g.beginPath();g.ellipse(b.x,b.y,r*(.2+.85*e),r*(.2+.85*e)*.2,0,0,TAU);g.stroke();
  g.globalAlpha=a*.8;g.strokeStyle=b.c;g.lineWidth=4*(1-u)+1;g.beginPath();g.ellipse(b.x,b.y,r*(.3+.8*e),r*(.3+.8*e)*.62,0,PI,TAU);g.stroke();g.lineWidth=2.5*(1-u)+.8;g.beginPath();g.ellipse(b.x,b.y,r*(.2+.5*e),r*(.2+.5*e)*.62,0,PI,TAU);g.stroke();
  g.lineWidth=2;g.strokeStyle='#ffffff';g.globalAlpha=a*.9;g.beginPath();for(let i=0;i<15;i++){const an=PI+(i+.5)/15*PI+(hsh(i,r)-.5)*.2,r0=r*(.25+.5*e),r1=r0+r*.3*(1-u*.5)+hsh(i,3)*12;g.moveTo(b.x+Math.cos(an)*r0,b.y+Math.sin(an)*r0*.75);g.lineTo(b.x+Math.cos(an)*r1,b.y+Math.sin(an)*r1*.75)}g.stroke()}
 g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* the warning for an area attack: a circle in the attacker's colour that fills up, a rune ring that turns, light that gathers */
function drawZone(z){
 if(z.bolt)return drawBoltZone(z);
 const c=z.c||ZRED,k=rgbOf(c).join(',');
 if(z.tide){const p=z.done?0:1-Math.max(0,z.t)/(z.m||1);g.fillStyle='rgba('+k+','+(z.done?Math.max(0,z.fl*2):.13+.27*p).toFixed(2)+')';g.fillRect(cam-20,120,W+40,G-156);if(!z.done){g.strokeStyle='rgba('+k+','+(.5+.5*Math.sin(T*18)).toFixed(2)+')';g.lineWidth=3;g.strokeRect(cam-20,120,W+40,G-156)}return}
 if(z.air){   /* a whole circle hanging in the air, drawn at exactly the size that hits; it fills up as its time runs out */
  if(z.done){const u=clamp(z.fl/.3,0,1);halo(z.x,z.y,z.r*1.5,c,u);g.fillStyle='rgba('+k+','+(.5*u).toFixed(2)+')';circ(z.x,z.y,z.r);g.fill();g.strokeStyle='rgba(255,255,255,'+u.toFixed(2)+')';g.lineWidth=2+5*u;circ(z.x,z.y,z.r*(1.2-.2*u));g.stroke();return}
  const p=1-Math.max(0,z.t)/(z.m||1),pu=.5+.5*Math.sin(T*18);
  halo(z.x,z.y,z.r*(.6+.6*p),c,.2+.35*p);
  g.fillStyle='rgba('+k+','+(.16+.2*p).toFixed(2)+')';circ(z.x,z.y,z.r);g.fill();g.strokeStyle='rgba('+k+','+(.55+.45*pu).toFixed(2)+')';g.lineWidth=3;g.stroke();
  g.fillStyle='rgba('+k+','+(.42*p).toFixed(2)+')';circ(z.x,z.y,z.r*p);g.fill();
  g.strokeStyle='rgba(255,255,255,'+(.35+.4*p).toFixed(2)+')';g.lineWidth=1.4;g.setLineDash([6,7]);g.lineDashOffset=-T*30;circ(z.x,z.y,z.r*.72);g.stroke();g.lineDashOffset=T*30;circ(z.x,z.y,z.r*.42);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
  g.strokeStyle='rgba('+k+',.9)';g.lineWidth=2;g.beginPath();for(let i=0;i<12;i++){const an=i*PI/6+T*1.4,r1=z.r+5+9*p;g.moveTo(z.x+Math.cos(an)*z.r,z.y+Math.sin(an)*z.r);g.lineTo(z.x+Math.cos(an)*r1,z.y+Math.sin(an)*r1)}g.stroke();
  /* arrowheads under it point up: this one is for the air */
  g.fillStyle='rgba('+k+','+(.5+.4*pu).toFixed(2)+')';for(const dx of [-.5,0,.5]){const ax=z.x+dx*z.r,ay=z.y+z.r+14-4*pu;g.beginPath();g.moveTo(ax,ay-7);g.lineTo(ax+6,ay+3);g.lineTo(ax-6,ay+3);g.closePath();g.fill()}
  return}
 if(z.done)return;
 const rx=Math.min(z.r,WW),p=1-Math.max(0,z.t)/(z.m||1),pu=.5+.5*Math.sin(T*18);
 if(rx>=300){g.fillStyle='rgba('+k+','+(.26+.34*p).toFixed(2)+')';g.fillRect(cam-20,G-6-10*p,W+40,18+10*p);
  g.strokeStyle='rgba('+k+','+(.5+.5*pu).toFixed(2)+')';g.lineWidth=3;g.beginPath();g.moveTo(cam-20,G-6-10*p);g.lineTo(cam+W+20,G-6-10*p);g.stroke();
  for(let i=0;i<18;i++){const x=cam+((i*47+T*40)%(W+40))-20;pillar(x,G+2,26,(20+50*p)*(.6+.4*Math.sin(T*9+i)),c,.5+.4*p)}
  return}
 g.fillStyle='rgba('+k+','+(.26+.3*p).toFixed(2)+')';g.beginPath();g.ellipse(z.x,G+1,rx,12,0,0,TAU);g.fill();
 g.strokeStyle='rgba('+k+','+(.55+.45*pu).toFixed(2)+')';g.lineWidth=3;g.stroke();
 g.fillStyle='rgba('+k+','+(.5*p).toFixed(2)+')';g.beginPath();g.ellipse(z.x,G+1,rx*p,12*p,0,0,TAU);g.fill();
 g.strokeStyle='rgba(255,255,255,'+(.35+.4*p).toFixed(2)+')';g.lineWidth=1.4;g.setLineDash([6,7]);g.lineDashOffset=-T*30;g.beginPath();g.ellipse(z.x,G+1,rx*.72,8.6,0,0,TAU);g.stroke();g.lineDashOffset=T*30;g.beginPath();g.ellipse(z.x,G+1,rx*.42,5,0,0,TAU);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
 g.strokeStyle='rgba('+k+',.9)';g.lineWidth=2;g.beginPath();for(let i=0;i<14;i++){const an=i*PI/7+T*1.4,x=z.x+Math.cos(an)*rx,y=G+1+Math.sin(an)*12;g.moveTo(x,y);g.lineTo(x,y-5-9*p)}g.stroke();
 pillar(z.x,G+2,rx*1.5,26+60*p,c,.3+.4*p)}
/* enemy projectiles: each kind has its own body, light and trail */
function drawShot(a){
 if(a.kind==='snipe'){g.save();g.translate(a.x,a.y);g.rotate(Math.atan2(a.vy,a.vx));halo(4,0,16,'#ffd24a',.9);g.fillStyle=lg(-90,0,-12,0,'rgba(255,210,74,0)','rgba(255,230,150,.8)');g.fillRect(-90,-2,78,4);
  g.fillStyle='#3a1420';g.fillRect(-14,-1.4,26,2.8);g.fillStyle='#ffffff';g.beginPath();g.moveTo(11,-4.5);g.lineTo(21,0);g.lineTo(11,4.5);g.closePath();g.fill();g.fillStyle='#ffd24a';g.fillRect(-16,-3,5,6);g.restore();return}   /* the sniper's arrow: long, gold and glowing */
 if(a.sz&&a.sz!==1&&!a.szd){a.szd=1;g.save();g.translate(a.x,a.y);g.scale(a.sz,a.sz);g.translate(-a.x,-a.y);drawShot(a);g.restore();a.szd=0;return}   /* a bigger shot of a later phase */
 const c=a.c||'#ff3b5c';if(MSK[a.kind])return MSK[a.kind].dr(a,c);
 if(a.kind==='drop'){g.strokeStyle=hexA(c,.3);g.lineWidth=2;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x,G);g.stroke();const k=clamp((a.y+100)/(G+100),0,1);g.fillStyle=hexA(c,.42);g.beginPath();g.ellipse(a.x,G+1,(a.zr||70)*k,8,0,0,TAU);g.fill();g.strokeStyle=hexA(c,.8);g.lineWidth=2;g.stroke();g.lineWidth=1.2;g.beginPath();g.ellipse(a.x,G+1,(a.zr||70)*.6*k,4.8,0,0,TAU);g.stroke();
  pillar(a.x,a.y-6,10,-70,c,.7);halo(a.x,a.y,16,c,.9);g.fillStyle=c;g.beginPath();g.moveTo(a.x,a.y-16);g.quadraticCurveTo(a.x+6,a.y+2,a.x,a.y+11);g.quadraticCurveTo(a.x-6,a.y+2,a.x,a.y-16);g.fill();g.fillStyle='#ffffff';g.beginPath();g.ellipse(a.x,a.y+4,1.8,4,0,0,TAU);g.fill()}
 else if(a.kind==='cres'){const an=Math.atan2(a.vy,a.vx)+(a.back?PI:0),d=a.back?-1:1,ga=g.globalAlpha;halo(a.x,a.y,26,'#ff3b5c',.8);
  for(let n=4;n>=0;n--){g.globalAlpha=ga*(n>2?.12:n?.25:1);crescent(a.x-a.vx*.022*n-Math.cos(an)*14*d,a.y-a.vy*.022*n,n?20:24,an-1.25,an+1.25,n?'#ff3b5c':'#ff5d7a',1,n?.28:.5)}g.globalAlpha=ga}
 else if(a.kind==='orb'){const r=8+Math.sin(T*20+a.x*.1)*2;halo(a.x,a.y,r*3,'#ff3b5c',.9);g.fillStyle='#ff3b5c';circ(a.x,a.y,r);g.fill();g.fillStyle='#ffd0d8';circ(a.x-2,a.y-2,3);g.fill();
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.2;g.beginPath();g.arc(a.x,a.y,r+3,T*9,T*9+1.6);g.stroke();g.beginPath();g.arc(a.x,a.y,r+3,T*9+PI,T*9+PI+1.6);g.stroke()}
 else if(a.kind==='bolt'){const cc=a.c||'#b08aff';halo(a.x,a.y,18,cc,.9);g.globalAlpha=.4;g.fillStyle=cc;circ(a.x-a.vx*.03,a.y-a.vy*.03,4.8);g.fill();circ(a.x-a.vx*.06,a.y-a.vy*.06,3.4);g.fill();circ(a.x-a.vx*.09,a.y-a.vy*.09,2.2);g.fill();g.globalAlpha=1;
  g.fillStyle=cc;circ(a.x,a.y,6);g.fill();g.fillStyle='#ffffff';circ(a.x,a.y,2.6);g.fill();g.strokeStyle='#ffffff';g.lineWidth=1;g.beginPath();for(let i=0;i<4;i++){const an=T*14+i*PI/2;g.moveTo(a.x+Math.cos(an)*7,a.y+Math.sin(an)*7);g.lineTo(a.x+Math.cos(an)*10.5,a.y+Math.sin(an)*10.5)}g.stroke()}
 else if(a.kind==='acid'){const wb=Math.sin(T*18+a.x*.1);halo(a.x,a.y,15,'#8cff5a',.8);g.fillStyle='#8cff5a';g.beginPath();g.ellipse(a.x,a.y,6+wb,6-wb,0,0,TAU);g.fill();g.fillStyle='#e0ffc0';circ(a.x-2,a.y-2,2);g.fill();g.fillStyle='rgba(140,255,90,.6)';circ(a.x-a.vx*.04,a.y-a.vy*.04+3,2.6);g.fill();circ(a.x-a.vx*.08,a.y-a.vy*.08+6,1.7);g.fill()}
 else if(a.kind==='wave'){const d=sgn(a.vx),cc=a.c||'#ff3b3b',fl=Math.sin(T*24+a.x*.05)*3;halo(a.x,G-14,34,cc,.7);g.fillStyle=lg(0,G-44,0,G,mix(cc,'#ffffff',.45),cc);g.beginPath();g.moveTo(a.x-20*d,G);g.quadraticCurveTo(a.x-6*d,G-46-fl,a.x+14*d,G-30);g.quadraticCurveTo(a.x+6*d,G-14,a.x+22*d,G);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(a.x-8*d,G);g.quadraticCurveTo(a.x-1*d,G-26-fl*.6,a.x+9*d,G-18);g.quadraticCurveTo(a.x+4*d,G-8,a.x+12*d,G);g.closePath();g.fill();
  g.globalAlpha=.4;g.fillStyle=cc;g.beginPath();g.moveTo(a.x-44*d,G);g.quadraticCurveTo(a.x-30*d,G-22,a.x-16*d,G-14);g.lineTo(a.x-12*d,G);g.closePath();g.fill();g.globalAlpha=1}
 else if(a.kind==='boulder'){g.strokeStyle='rgba(200,190,170,.35)';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x-a.vx*.07,a.y-a.vy*.07);g.stroke();g.save();g.translate(a.x,a.y);g.rotate(a.rot||0);g.fillStyle=lg(-10,-10,10,10,'#b0b6be','#5c626a');g.strokeStyle='#14181c';g.lineWidth=1.3;g.beginPath();g.moveTo(-13,-3);g.lineTo(-6,-13);g.lineTo(7,-12);g.lineTo(14,-1);g.lineTo(8,12);g.lineTo(-7,12);g.closePath();g.fill();g.stroke();g.strokeStyle='rgba(20,24,28,.5)';g.beginPath();g.moveTo(-5,-9);g.lineTo(1,-1);g.lineTo(-3,7);g.stroke();g.restore()}
 else if(a.kind==='bone'){g.strokeStyle='rgba(236,230,216,.3)';g.lineWidth=2;g.beginPath();g.arc(a.x,a.y,9,(a.rot||0)-1.4,(a.rot||0));g.stroke();g.save();g.translate(a.x,a.y);g.rotate(a.rot||0);g.fillStyle='#ece6d8';g.fillRect(-8,-1.6,16,3.2);g.beginPath();el(-8,-2,2.6,2.6);el(-8,2,2.6,2.6);el(8,-2,2.6,2.6);el(8,2,2.6,2.6);g.fill();g.restore()}
 else if(a.kind==='knife'){g.save();g.translate(a.x,a.y);g.rotate(Math.atan2(a.vy,a.vx));g.fillStyle=lg(-46,0,-8,0,'rgba(244,248,255,0)','rgba(244,248,255,.6)');g.fillRect(-46,-1.4,38,2.8);g.fillStyle='#f4f8ff';g.beginPath();g.moveTo(-8,-2.6);g.lineTo(11,0);g.lineTo(-8,2.6);g.closePath();g.fill();g.restore();halo(a.x,a.y,7,'#ffffff',.6)}
 else if(a.kind==='lance'){const hold=a.dl>0,an=hold?a.aim||0:Math.atan2(a.vy,a.vx);
  if(hold){g.strokeStyle='rgba(255,45,85,'+(.25+.25*Math.sin(T*26)).toFixed(2)+')';g.lineWidth=1.5;g.setLineDash([8,8]);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x+Math.cos(an)*520,a.y+Math.sin(an)*520);g.stroke();g.setLineDash([])}
  halo(a.x,a.y,hold?16+4*Math.sin(T*20):22,'#ff2d55',.9);g.save();g.translate(a.x,a.y);g.rotate(an);
  if(!hold){g.fillStyle=lg(-90,0,-20,0,'rgba(255,45,85,0)','rgba(255,45,85,.7)');g.fillRect(-90,-2.4,70,4.8)}
  g.fillStyle='#ff2d55';g.beginPath();g.moveTo(-24,-3.4);g.lineTo(14,-2.4);g.lineTo(26,0);g.lineTo(14,2.4);g.lineTo(-24,3.4);g.lineTo(-18,0);g.closePath();g.fill();g.fillStyle='#ffd0d8';g.beginPath();g.moveTo(-14,-1);g.lineTo(18,0);g.lineTo(-14,1);g.closePath();g.fill();g.restore()}
 else if(a.kind==='brand'){   /* a turning purple star on the floor and the outline of the pillar it will become; once it holds still the pillar fills up towards the eruption */
  const st=a.fol<=0,p=st?1-Math.max(0,a.fix)/a.fm:0,pu=.5+.5*Math.sin(T*(st?30:14)),r=a.r,c=TELC.s;
  g.fillStyle=hexA(c,st?.1+.2*p:.06);g.fillRect(a.x-r,0,r*2,G);
  g.strokeStyle=hexA(c,.35+.45*pu);g.lineWidth=st?3:1.6;g.setLineDash([9,8]);g.lineDashOffset=-T*40;g.beginPath();g.moveTo(a.x-r,G);g.lineTo(a.x-r,0);g.moveTo(a.x+r,G);g.lineTo(a.x+r,0);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
  if(st)pillar(a.x,G+2,r*2*p,G*p,c,.6);
  g.fillStyle=hexA(c,.3+.3*p);g.beginPath();g.ellipse(a.x,G+1,r,11,0,0,TAU);g.fill();g.strokeStyle=c;g.lineWidth=2.4;g.stroke();
  g.strokeStyle='#ffffff';g.lineWidth=1.3;g.beginPath();for(let i=0;i<5;i++){const a0=T*(st?5:2)+i*TAU/5,a1=a0+TAU*2/5;g.moveTo(a.x+Math.cos(a0)*r*.8,G+1+Math.sin(a0)*8.8);g.lineTo(a.x+Math.cos(a1)*r*.8,G+1+Math.sin(a1)*8.8)}g.stroke();
  halo(a.x,G-6,r*(1.1+p),c,.4+.4*pu)}
 else if(a.kind==='clone'){const d=sgn(a.vx);g.save();g.translate(a.x,a.y+4);g.scale(d,1);g.globalAlpha=.3;g.fillStyle='#ff2d55';g.beginPath();g.moveTo(-70,-8);g.lineTo(-10,-16);g.lineTo(-10,16);g.lineTo(-70,6);g.closePath();g.fill();
  g.globalAlpha=.78;g.fillStyle='#3a0612';g.beginPath();g.moveTo(-6,-22);g.quadraticCurveTo(-34,-16,-44,14+Math.sin(T*20)*3);g.lineTo(-26,10);g.lineTo(-14,20);g.lineTo(6,16);g.lineTo(8,-20);g.closePath();g.fill();
  g.fillStyle='#8a1030';rr(-8,-22,16,36,6);g.fill();g.fillStyle='#f1e4ea';circ(1,-30,7.4);g.fill();g.fillStyle='#14060c';g.beginPath();g.arc(1,-31,7.8,PI,TAU);g.fill();
  g.globalAlpha=1;g.strokeStyle='#ffffff';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(8,-8);g.lineTo(58,-8);g.stroke();halo(58,-8,10,'#ffffff',.9);halo(4,-30,6,'#ff2a4a',.9);g.restore()}
 else{g.save();g.translate(a.x,a.y);g.rotate(Math.atan2(a.vy||0,a.vx));g.fillStyle=lg(-56,0,-12,0,'rgba(255,255,255,0)','rgba(255,255,255,.55)');g.fillRect(-56,-1.3,44,2.6);g.fillStyle='#d9b27a';g.fillRect(-12,-1,22,2);g.fillStyle='#ffffff';g.beginPath();g.moveTo(10,-3.5);g.lineTo(17,0);g.lineTo(10,3.5);g.closePath();g.fill();g.fillStyle='#d64a4a';g.fillRect(-13,-2.5,5,5);g.restore()}}
/* your own projectiles: arrows, thrown daggers and knives, and with Carmine's rapier the returning crescents and blood orbs */
function drawKnife(k){
 if(k.cres){const an=Math.atan2(k.vy||0,k.vx)+(k.back?PI:0),d=k.back?-1:1,ga=g.globalAlpha;halo(k.x,k.y,24,'#ff5d7a',.8);for(let n=4;n>=0;n--){g.globalAlpha=ga*(n>2?.12:n?.25:1);crescent(k.x-k.vx*.02*n-Math.cos(an)*13*d,k.y,19,an-1.25,an+1.25,n?'#ff3b5c':'#ff7a92',1,.5)}g.globalAlpha=ga;return}
 if(k.orb){halo(k.x,k.y,17,'#ff3b5c',.9);g.globalAlpha=.4;g.fillStyle='#ff3b5c';circ(k.x-k.vx*.03,k.y-(k.vy||0)*.03,4.4);g.fill();circ(k.x-k.vx*.06,k.y-(k.vy||0)*.06,3);g.fill();g.globalAlpha=1;g.fillStyle='#ff3b5c';circ(k.x,k.y,5.6);g.fill();g.fillStyle='#ffd0d8';circ(k.x-1.4,k.y-1.4,2.2);g.fill();return}
 g.save();g.translate(k.x,k.y);
 if(k.ar){g.rotate(Math.atan2(k.vy||0,k.vx));g.fillStyle=lg(-74,0,-14,0,hexA(k.c,0),hexA(k.c,.75));g.beginPath();g.moveTo(-74,0);g.lineTo(-14,-2.6);g.lineTo(-14,2.6);g.closePath();g.fill();halo(8,0,k.pierce?18:11,k.c,.75);if(k.pierce){g.fillStyle=lg(-130,0,-14,0,hexA(k.c,0),hexA(k.c,.55));g.fillRect(-130,-4,116,8);g.strokeStyle='#ffffff';g.lineWidth=1.2;for(let i=0;i<3;i++){g.globalAlpha=.7-.2*i;g.beginPath();g.ellipse(-22-i*22,0,2.4+i,6+i*3.4,0,0,TAU);g.stroke()}g.globalAlpha=1}g.fillStyle=k.c;g.fillRect(-16,-1.2,30,2.4);g.fillStyle='#ffffff';g.beginPath();g.moveTo(14,-4);g.lineTo(22,0);g.lineTo(14,4);g.closePath();g.fill()}
 else if(k.dag){g.rotate(Math.atan2(k.vy||0,k.vx));halo(4,0,11,'#c58bff',.7);g.fillStyle='#e8f0ff';g.beginPath();g.moveTo(-4,-2.6);g.lineTo(14,0);g.lineTo(-4,2.6);g.closePath();g.fill();g.fillStyle='#caa24a';g.fillRect(-6,-4.5,2.4,9);g.fillStyle='#3a2414';g.fillRect(-13,-1.6,7,3.2)}
 else{const va=Math.atan2(k.vy||0,k.vx);g.save();g.rotate(va);g.fillStyle=lg(-44,0,-4,0,'rgba(232,240,255,0)','rgba(232,240,255,.6)');g.beginPath();g.moveTo(-44,0);g.lineTo(-4,-2.4);g.lineTo(-4,2.4);g.closePath();g.fill();g.restore();halo(0,0,8,'#dfe8ff',.6);g.rotate(k.a);g.fillStyle='#e8f0ff';g.beginPath();g.moveTo(-9,0);g.lineTo(0,-4);g.lineTo(9,0);g.lineTo(0,4);g.closePath();g.fill();g.fillStyle='#8e9ab0';g.fillRect(-2,-1,4,2);g.fillStyle='#ffffff';star4(6,0,3,k.a)}
 g.restore()}
/* where a blow lands: a long cut of light across the hit, a star, a shock ring and shards thrown outwards */
function drawBursts(){
 g.globalCompositeOperation='lighter';g.lineCap='round';
 for(const b of bursts){const u=1-b.l/b.m,R=(b.big?40:23)*(b.s||1)*(.45+u*.95),a=Math.max(0,1-u*u);
  halo(b.x,b.y,R*1.5,b.c,a*.8);
  g.save();g.translate(b.x,b.y);g.rotate(b.a);g.globalAlpha=a;g.fillStyle=b.c;
  g.beginPath();g.moveTo(-R*1.9,0);g.lineTo(0,-R*.13);g.lineTo(R*1.9,0);g.lineTo(0,R*.13);g.closePath();g.fill();
  g.beginPath();g.moveTo(0,-R);g.lineTo(R*.1,0);g.lineTo(0,R);g.lineTo(-R*.1,0);g.closePath();g.fill();
  g.rotate(PI/4);g.beginPath();g.moveTo(-R*.72,0);g.lineTo(0,-R*.07);g.lineTo(R*.72,0);g.lineTo(0,R*.07);g.closePath();g.fill();g.beginPath();g.moveTo(0,-R*.72);g.lineTo(R*.07,0);g.lineTo(0,R*.72);g.lineTo(-R*.07,0);g.closePath();g.fill();
  g.rotate(-PI/4);g.fillStyle='#ffffff';g.beginPath();g.moveTo(-R*1.5,0);g.lineTo(0,-R*.05);g.lineTo(R*1.5,0);g.lineTo(0,R*.05);g.closePath();g.fill();g.beginPath();g.arc(0,0,R*.32*(1-u),0,TAU);g.fill();
  g.strokeStyle=b.c;g.lineWidth=3*(1-u)+.6;g.beginPath();g.arc(0,0,R*(.5+.9*u),0,TAU);g.stroke();
  g.strokeStyle='#ffffff';g.lineWidth=1.4;g.beginPath();for(let i=0;i<(b.big?7:5);i++){const an=hsh(i,b.x|0)*TAU,r0=R*(.6+u*1.1),ln=R*.35*(1-u)+2;g.moveTo(Math.cos(an)*r0,Math.sin(an)*r0);g.lineTo(Math.cos(an)*(r0+ln),Math.sin(an)*(r0+ln))}g.stroke();
  g.restore()}
 g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* a streak of light between two points: the path of a blink, the cut of a heavy blow */
let streaks=[];
function streak(x0,y0,x1,y1,c,w,t){if(streaks.length<40)streaks.push({x0,y0,x1,y1,c,w:w||5,l:t||.22,m:t||.22})}
function drawStreaks(){
 g.globalCompositeOperation='lighter';
 for(const s of streaks){const a=s.l/s.m,dx=s.x1-s.x0,dy=s.y1-s.y0,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=s.w*a,mx=(s.x0+s.x1)/2,my=(s.y0+s.y1)/2;
  g.globalAlpha=a*.8;g.fillStyle=s.c;g.beginPath();g.moveTo(s.x0,s.y0);g.lineTo(mx+nx*w,my+ny*w);g.lineTo(s.x1,s.y1);g.lineTo(mx-nx*w,my-ny*w);g.closePath();g.fill();
  g.globalAlpha=a;g.fillStyle='#ffffff';g.beginPath();g.moveTo(s.x0,s.y0);g.lineTo(mx+nx*w*.3,my+ny*w*.3);g.lineTo(s.x1,s.y1);g.lineTo(mx-nx*w*.3,my-ny*w*.3);g.closePath();g.fill();
  halo(s.x1,s.y1,w*3,s.c,a)}
 g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* effects that live from frame to frame: blasts fade, charging circles shed motes, magic shots leave embers */
const SHTR={orb:'#ff3b5c',bolt:'',acid:'#8cff5a',lance:'#ff2d55',cres:'#ff5d7a',drop:'',wave:''};
function fxStep(dt){
 blasts=blasts.filter(b=>{if(b.dl>0){b.dl-=dt;return true}return(b.l-=dt)>0});streaks=streaks.filter(s=>(s.l-=dt)>0);
 if(mode!=='play'||menuOpen||hst>0||fx.length>520)return;
 for(const z of zones){if(z.done||z.bolt||z.tide||z.air)continue;const big=z.r>300,w=big?W:Math.min(z.r,200)*2;
  for(let n=dt*w*.14;n>0&&rnd()<n;n--)fx.push({x:big?cam+rnd()*W:z.x+(rnd()-.5)*w,y:G-2,vx:(rnd()-.5)*14,vy:-50-rnd()*80,l:.45+rnd()*.35,c:z.c||ZRED,s:2+rnd()*2,rd:1,gl:1,nog:1})}
 for(const a of eshots){const c=SHTR[a.kind];if(c===undefined||a.dl>0)continue;if(rnd()<dt*26)fx.push({x:a.x+(rnd()-.5)*6,y:a.y+(rnd()-.5)*6,vx:(rnd()-.5)*30,vy:(rnd()-.5)*30,l:.28+rnd()*.2,c:c||a.c||'#b08aff',s:2+rnd()*2,rd:1,gl:1,nog:1})}}
/* ================= camp menu: Inventory, Skills, Race ================= */
let mtab='inv';const ICN={};
const PKC={vamp:'#d1103a',fast:'#ffd24a',glass:'#8fdcff',tank:'#7dff9b',thorns:'#6aa84f',berserk:'#ff7a2a',storm:'#b08aff',second:'#f4f0ff',lucky:'#ffb020'};
const RLC={phantom:'#c58bff',chrono:'#ffd24a',iron:'#c0c8d8',quiver:'#9dff7a',feather:'#8fdcff',ember:'#ff7a2a',frost:'#8ad8ff',boots:'#c9a46b',lens:'#ff5d7a',sheath:'#b08aff'};
const WIC=[[-23,.55],[-46,.36],[-27,.5],[-3,.58],[-12,.82],[-27,.5]];
const inits=n=>n.replace(/[^A-Za-z ]/g,'').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
/* ================= item pictures: one small drawing per perk, relic and boon ================= */
/* drawn around (0,0) in a box of about 22 px; fI = filled shape with a dark outline, lI = line art with a dark edge */
const INK='#1a1024',PAPER='#fff8ec';
function fI(c){g.fillStyle=c||PAPER;g.strokeStyle=INK;g.lineWidth=1.5;g.lineJoin='round';g.fill();g.stroke()}
function lI(c,w){g.lineCap='round';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=(w||2.2)+2.2;g.stroke();g.strokeStyle=c||PAPER;g.lineWidth=w||2.2;g.stroke()}
function pg(a,open){g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);if(!open)g.closePath()}
function dotI(x,y,r){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=INK;g.fill()}
const heartI=()=>{g.beginPath();g.moveTo(0,10);g.bezierCurveTo(-14,0,-9,-12,0,-4.5);g.bezierCurveTo(9,-12,14,0,0,10);g.closePath()};
const dropI=()=>{g.beginPath();g.moveTo(0,-11);g.quadraticCurveTo(9.5,1,6.5,6.5);g.quadraticCurveTo(4,11,0,11);g.quadraticCurveTo(-4,11,-6.5,6.5);g.quadraticCurveTo(-9.5,1,0,-11);g.closePath()};
const flameI=()=>{g.beginPath();g.moveTo(0,-11);g.quadraticCurveTo(9,-2,6.5,5);g.quadraticCurveTo(4.5,11,0,11);g.quadraticCurveTo(-7,10.5,-6.5,3.5);g.quadraticCurveTo(-5.5,-1,-2.5,-2);g.quadraticCurveTo(-3.5,-7,0,-11);g.closePath()};
const cloudI=y=>{g.beginPath();g.moveTo(-8,y+4);g.quadraticCurveTo(-12,y-1,-6.5,y-2.5);g.quadraticCurveTo(-5.5,y-8,1,y-7);g.quadraticCurveTo(6.5,y-9,7.5,y-3);g.quadraticCurveTo(12,y-2,9,y+4);g.closePath()};
const swordI=()=>{pg([0,-11,2.8,-7,2.8,3,-2.8,3,-2.8,-7]);fI();rr(-6,3,12,2.6,1);fI();rr(-1.6,5.6,3.2,5.4,1);fI()};
const GLY={
 /* perks */
 vamp(){pg([-9.5,-8,-5,-5,0,-6.5,5,-5,9.5,-8,7,-2,5,8,2.6,-1.5,-2.6,-1.5,-5,8,-7,-2]);fI();g.beginPath();g.moveTo(0,2.5);g.quadraticCurveTo(3.6,7.5,0,10.5);g.quadraticCurveTo(-3.6,7.5,0,2.5);fI('#ff5d7a')},
 fast(){pg([3.5,-11,-7.5,1.5,-1,1.5,-4,11,7.5,-2.5,1,-2.5]);fI('#fff3a0')},
 glass(){g.save();g.rotate(-.38);rr(-10,-4.5,18,9,3.5);fI();rr(6.5,-5.8,3.4,11.6,1.2);fI();g.restore();g.beginPath();g.arc(-3.5,6,4.8,0,TAU);fI();dotI(-3.5,6,1.5);pg([9,-9.5,10.2,-6.5,13,-5.5,10.2,-4.5,9,-1.5,7.8,-4.5,5,-5.5,7.8,-6.5]);fI('#8fdcff')},
 tank(){rr(-5.5,-1.7,11,3.4,1);fI();for(const s of [-1,1]){rr(s*7.2-2.6,-7.5,5.2,15,1.8);fI();rr(s*11-1.6,-4.6,3.2,9.2,1.2);fI()}},
 berserk(){rr(-1.4,-10.5,2.8,21.5,1.2);fI('#d9a066');for(const s of [-1,1]){g.beginPath();g.moveTo(s*1.4,-8.5);g.quadraticCurveTo(s*12.5,-10,s*10.5,-2);g.quadraticCurveTo(s*12,4.5,s*1.4,2);g.closePath();fI()}},
 storm(){cloudI(-3);fI();pg([1.5,2,-3.5,7,-.5,7,-2.5,11.5,4.5,5,1.5,5,3.5,2]);fI('#ffe45e')},
 second(){heartI();fI();pg([-7.5,.5,-3.5,.5,-1.5,-3.5,1.2,4.5,3,.5,7.5,.5],1);g.strokeStyle='#d1103a';g.lineWidth=1.8;g.lineJoin='round';g.lineCap='round';g.stroke()},
 lucky(){pg([.5,2,3,8,7.5,10.5],1);lI('#9be07a',2);for(const q of [[-4.3,-4.3],[4.3,-4.3],[-4.3,4.3],[4.3,4.3]]){g.beginPath();g.arc(q[0],q[1]-1,4.7,0,TAU);fI('#baf09a')}dotI(0,-1,1.3)},
 /* relics */
 phantom(){g.beginPath();g.moveTo(-8,10.5);g.lineTo(-8,-2);g.quadraticCurveTo(-8,-11,0,-11);g.quadraticCurveTo(8,-11,8,-2);g.lineTo(8,10.5);g.lineTo(4.8,7);g.lineTo(1.6,10.5);g.lineTo(-1.6,7);g.lineTo(-4.8,10.5);g.closePath();fI();dotI(-3,-3,1.7);dotI(3,-3,1.7)},
 chrono(){pg([-7,-10.5,7,-10.5,7,-8.3,1.6,0,7,8.3,7,10.5,-7,10.5,-7,8.3,-1.6,0,-7,-8.3]);fI();pg([-4.6,8.8,4.6,8.8,0,3.6]);g.fillStyle='#e0a020';g.fill();pg([-3.2,-7,3.2,-7,0,-2.6]);g.fill()},
 iron(){heartI();fI('#d5dbe6');dotI(-4.5,-3,1.2);dotI(4.5,-3,1.2);dotI(0,4,1.2);pg([-8.5,.5,8.5,.5],1);g.strokeStyle='rgba(26,16,36,.5)';g.lineWidth=1;g.stroke()},
 quiver(){for(const x of [-6.5,0,6.5]){pg([x,10.5,x,-5],1);lI('#d9a066',1.6);pg([x-3.2,-4.5,x,-11,x+3.2,-4.5]);fI()}},
 feather(){g.beginPath();g.moveTo(-8.5,10);g.quadraticCurveTo(-10,-5,6,-11);g.quadraticCurveTo(11,-1,-1.5,7.5);g.closePath();fI();pg([-9.5,11,5,-9],1);g.strokeStyle=INK;g.lineWidth=1.2;g.stroke();pg([-4,3.5,-.5,3.5],1);g.stroke();pg([-1,-1,3,-1],1);g.stroke()},
 ember(){flameI();fI('#ffb347');g.save();g.translate(0,3.5);g.scale(.5,.55);flameI();g.fillStyle='#fff3c0';g.fill();g.restore()},
 frost(){g.beginPath();for(let i=0;i<3;i++){const a=i*PI/3,c=Math.cos(a),s=Math.sin(a);g.moveTo(-c*10.5,-s*10.5);g.lineTo(c*10.5,s*10.5);for(const d of [-1,1]){const bx=c*6.5*d,by=s*6.5*d;g.moveTo(bx,by);g.lineTo(bx+Math.cos(a+.9)*3.6*d,by+Math.sin(a+.9)*3.6*d);g.moveTo(bx,by);g.lineTo(bx+Math.cos(a-.9)*3.6*d,by+Math.sin(a-.9)*3.6*d)}}lI('#dff6ff',1.7)},
 lens(){g.beginPath();g.arc(0,0,7.4,0,TAU);lI();g.beginPath();for(const q of [[0,-11.5,0,-4.5],[0,4.5,0,11.5],[-11.5,0,-4.5,0],[4.5,0,11.5,0]]){g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3])}lI();g.beginPath();g.arc(0,0,1.9,0,TAU);fI('#ff5d7a')},
 sheath(){g.save();g.translate(-2.5,0);g.scale(.86,.86);swordI();g.restore();g.beginPath();g.arc(-1,1,10.5,-1.15,.95);lI('#c58bff',1.8);pg([3,10.8,8.2,10.2,5.4,5.6]);fI('#c58bff')},
 /* boons */
 split(){pg([0,11,0,1.5],1);lI();pg([0,1.5,-6.5,-6],1);lI();pg([0,1.5,6.5,-6],1);lI();pg([-9.6,-4.6,-8.4,-10.6,-3.2,-7.6]);fI();pg([9.6,-4.6,8.4,-10.6,3.2,-7.6]);fI()},
 shock(){pg([0,-6.5,4.6,0,0,6.5,-4.6,0]);fI();for(const s of [0,PI]){g.beginPath();g.arc(0,0,8.2,s-.75,s+.75);lI(PAPER,1.8);g.beginPath();g.arc(0,0,11.6,s-.55,s+.55);lI(PAPER,1.6)}},
 haste(){g.beginPath();g.moveTo(-10.5,-5.5);g.lineTo(2.5,-5.5);g.quadraticCurveTo(8,-5.5,7,-9.5);g.moveTo(-10.5,0);g.lineTo(10,0);g.moveTo(-10.5,5.5);g.lineTo(.5,5.5);g.quadraticCurveTo(6,5.5,5,9.5);lI(PAPER,2)},
 might(){g.save();g.translate(-2,0);swordI();g.restore();pg([8,-11,9.2,-7.7,12,-6.5,9.2,-5.3,8,-2,6.8,-5.3,4,-6.5,6.8,-7.7]);fI('#ffe45e')},
 vigor(){g.beginPath();g.moveTo(0,-4.5);g.bezierCurveTo(-12,-10,-11.5,9.5,-2,9.5);g.quadraticCurveTo(0,8.5,2,9.5);g.bezierCurveTo(11.5,9.5,12,-10,0,-4.5);g.closePath();fI('#ffd0d0');pg([0,-4.5,1,-9.5],1);lI('#7a4a22',1.5);g.beginPath();g.ellipse(4.6,-8.6,3.6,1.9,-.5,0,TAU);fI('#9be07a')},
 leech(){dropI();fI('#ffb0bc');g.beginPath();g.moveTo(0,.5);g.lineTo(0,8.5);g.moveTo(-4,4.5);g.lineTo(4,4.5);g.strokeStyle='#b3123c';g.lineWidth=2.4;g.lineCap='round';g.stroke()},
 thrift(){g.beginPath();g.moveTo(-11.5,0);g.quadraticCurveTo(0,-10.5,11.5,0);g.quadraticCurveTo(0,10.5,-11.5,0);g.closePath();fI();dotI(0,0,4.2);g.beginPath();g.arc(1.4,-1.4,1.3,0,TAU);g.fillStyle=PAPER;g.fill()},
 hop(){cloudI(5);fI();pg([-4.6,-4.5,0,-11.5,4.6,-4.5,1.7,-4.5,1.7,.5,-1.7,.5,-1.7,-4.5]);fI('#8fdcff')},
 skin(){g.beginPath();g.moveTo(-8.5,-9.5);g.lineTo(8.5,-9.5);g.lineTo(8.5,0);g.quadraticCurveTo(7.5,8,0,11.5);g.quadraticCurveTo(-7.5,8,-8.5,0);g.closePath();fI('#d5dbe6');pg([0,-9.5,0,11],1);g.strokeStyle='rgba(26,16,36,.45)';g.lineWidth=1.2;g.stroke();pg([-8.5,-2.5,8.5,-2.5],1);g.stroke()},
 lust(){g.beginPath();g.arc(0,-2.5,8.6,0,TAU);fI();rr(-4.8,3.5,9.6,6.5,1.5);fI();dotI(-3.2,-3,2.2);dotI(3.2,-3,2.2);pg([-1.6,3.6,-1.6,10,1.6,3.6,1.6,10],1);g.strokeStyle=INK;g.lineWidth=1;g.beginPath();g.moveTo(-1.6,4.5);g.lineTo(-1.6,9.5);g.moveTo(1.6,4.5);g.lineTo(1.6,9.5);g.stroke();pg([-1.2,.2,0,2.4,1.2,.2]);g.fillStyle=INK;g.fill()},
 trail(){pg([-9.5,-8.5,-2.5,0,-9.5,8.5],1);lI(PAPER,2.4);pg([-1.5,-8.5,5.5,0,-1.5,8.5],1);lI(PAPER,2.4);pg([6.5,-5,11.5,0,6.5,5],1);lI('#c58bff',2)},
 combo(){for(let i=0;i<3;i++){rr(-10+i*7,5-i*6.5,5.6,5.5+i*6.5,1.2);fI(i===2?'#ffd24a':PAPER)}pg([-9,-4,-3,-8.5],1);lI('#ffd24a',1.6);pg([-6.5,-10,-2,-9.4,-3.4,-5.2]);fI('#ffd24a')},
 lungs(){g.beginPath();g.arc(0,0,8.6,.6,5.3);lI(PAPER,2.2);g.beginPath();g.arc(.5,.5,4.2,2.2,7.2);lI(PAPER,2);pg([4.6,-9.6,9.6,-8,6,-4]);fI('#8fdcff')},
 greed(){g.beginPath();g.arc(0,0,9.6,0,TAU);fI('#ffe07a');g.beginPath();g.arc(0,0,6.6,0,TAU);g.strokeStyle='rgba(26,16,36,.55)';g.lineWidth=1.1;g.stroke();pg([0,-4.8,1.4,-1.4,4.8,0,1.4,1.4,0,4.8,-1.4,1.4,-4.8,0,-1.4,-1.4]);g.fillStyle=INK;g.fill()},
 burn(){rr(-10,5.5,20,4.6,1.6);fI('#d5dbe6');g.save();g.translate(0,-2.5);g.scale(.74,.72);flameI();g.restore();fI('#ffb347')},
 wall(){rr(-10,-5.5,20,15.5,1.5);fI();for(const x of [-10,-2.5,5]){rr(x,-10,5,5.5,1);fI()}g.beginPath();g.moveTo(-10,-.5);g.lineTo(10,-.5);g.moveTo(-10,4.5);g.lineTo(10,4.5);g.moveTo(-3,-5.5);g.lineTo(-3,-.5);g.moveTo(4,-.5);g.lineTo(4,4.5);g.moveTo(-5,4.5);g.lineTo(-5,10);g.strokeStyle='rgba(26,16,36,.6)';g.lineWidth=1;g.stroke()},
 reach(){pg([-6,0,6,0],1);lI(PAPER,2.6);pg([-11.5,0,-5.5,-5,-5.5,5]);fI();pg([11.5,0,5.5,-5,5.5,5]);fI()},
 quick(){rr(-2.2,-11.5,4.4,4,1);fI();g.beginPath();g.arc(0,1.5,8.6,0,TAU);fI();pg([0,1.5,4.2,-3.2],1);g.strokeStyle=INK;g.lineWidth=1.6;g.lineCap='round';g.stroke();dotI(0,1.5,1.3);pg([0,-6,0,-4.6],1);g.stroke()},
 yank(){pg([-6.5,-7,-2,0,-6.5,7,-11,0]);fI();pg([11.5,0,1.5,0],1);lI(PAPER,2.2);pg([6,-5,1,0,6,5],1);lI(PAPER,2.2)},
 dcan(){g.beginPath();g.arc(-2,3,9,PI*1.02,PI*1.62);lI(PAPER,2.4);pg([-1,-2.5,11,-2.5],1);lI(PAPER,1.8);pg([1,2.5,11,2.5],1);lI('#ffd6ee',1.8);pg([-1,7.5,9,7.5],1);lI(PAPER,1.6)}};
/* small item pictures, drawn once with the game's own art and reused as images */
function icon(kind,id,lv){
 const key=kind+':'+id+':'+(lv||0);if(key in ICN)return ICN[key];
 let url='';
 try{const c=document.createElement('canvas');c.width=c.height=132;const x=c.getContext('2d');x.scale(3,3);
  onto(x,()=>{
   const hue={weapon:'#3a2a5a',shield:'#24345a',perk:'#4a1a3a',relic:'#1a3a4a',race:'#3a1420',boon:'#1f3a2e',isle:'#1c2c52',armor:'#2c3246'}[kind];
   g.fillStyle=lg(0,0,0,44,mix(hue,'#ffffff',.14),hue);rr(1,1,42,42,9);g.fill();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;g.stroke();
   if(kind==='weapon'){g.save();g.translate(22,22);g.rotate(id===3?0:-.75);g.scale(WIC[id][1],WIC[id][1]);weapon2(WIC[id][0],0,0,id,0,2);g.restore()}
   else if(kind==='shield')drawShield(id,22,id==='thr'?22:19,0,id==='lng'?.78:1.05);
   else if(kind==='race'){g.strokeStyle=OL;g.lineWidth=1.4;g.lineJoin='round';
    if(id==='vampire'){g.fillStyle='#1a060c';g.beginPath();g.moveTo(9,40);g.lineTo(6,16);g.lineTo(18,30);g.closePath();g.fill();g.beginPath();g.moveTo(35,40);g.lineTo(38,16);g.lineTo(26,30);g.closePath();g.fill();
     g.fillStyle='#f1e4ea';circ(22,22,11);g.fill();g.stroke();g.fillStyle='#14060c';g.beginPath();g.arc(22,21,11.4,PI*.98,PI*2.02);g.quadraticCurveTo(28,15,22,18);g.quadraticCurveTo(16,15,10.6,21.4);g.closePath();g.fill();
     g.fillStyle='#ff2a4a';g.beginPath();el(18,23,2,1.6);el(26,23,2,1.6);g.fill();g.fillStyle='#ffffff';g.fillRect(19,28,1.6,3.6);g.fillRect(23.4,28,1.6,3.6)}
    else if(id==='goblin'){g.fillStyle='#8fce6a';for(const s of [-1,1]){g.beginPath();g.moveTo(22+s*8,21);g.lineTo(22+s*20,13);g.lineTo(22+s*9,28);g.closePath();g.fill();g.stroke()}
     circ(22,24,11);g.fill();g.stroke();g.fillStyle='#ffe066';g.beginPath();el(17.5,23,2.4,2.8);el(26.5,23,2.4,2.8);g.fill();g.fillStyle='#111111';circ(18,23,1.1);g.fill();circ(27,23,1.1);g.fill();g.strokeStyle='#1a1024';g.beginPath();g.moveTo(17,30);g.quadraticCurveTo(22,33,27,30);g.stroke();g.fillStyle='#ffffff';g.fillRect(19,29.5,1.6,2.4)}
    else if(id==='wolfkin'){g.fillStyle='#7a7e90';g.beginPath();g.moveTo(11,18);g.lineTo(9,4);g.lineTo(19,12);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(33,18);g.lineTo(35,4);g.lineTo(25,12);g.closePath();g.fill();g.stroke();
     circ(22,23,11.5);g.fill();g.stroke();g.fillStyle='#d8dae4';g.beginPath();g.ellipse(22,28,6.5,5.5,0,0,TAU);g.fill();g.fillStyle='#1a1024';circ(22,26,1.8);g.fill();g.fillStyle='#ffd24a';g.beginPath();el(17,21,1.9,1.6);el(27,21,1.9,1.6);g.fill()}
    else if(id==='sylph'){g.fillStyle='rgba(160,240,255,.7)';g.strokeStyle='rgba(60,140,170,.9)';g.lineWidth=1;for(const s of [-1,1]){g.beginPath();g.moveTo(22+s*8,24);g.quadraticCurveTo(22+s*22,2,22+s*19,22);g.quadraticCurveTo(22+s*21,36,22+s*8,28);g.closePath();g.fill();g.stroke()}
     g.strokeStyle=OL;g.lineWidth=1.4;g.fillStyle='#e6f4ff';circ(22,23,9.5);g.fill();g.stroke();g.fillStyle='#8fdcff';g.beginPath();g.arc(22,21.5,10,PI*1.02,PI*1.98);g.quadraticCurveTo(22,16,12,21);g.closePath();g.fill();g.fillStyle='#1a1024';g.beginPath();el(18.5,24.5,1.2,1.8);el(25.5,24.5,1.2,1.8);g.fill()}
    else{g.fillStyle='#ffd7b5';circ(22,24,11);g.fill();g.stroke();g.fillStyle=lg(0,10,0,24,'#f4f8ff','#8e9ab0');g.beginPath();g.arc(22,23,12,PI,0);g.closePath();g.fill();g.stroke();g.fillStyle='#8e9ab0';g.fillRect(21,20,2.4,8);
     g.strokeStyle='#ffb020';g.lineWidth=3.4;g.beginPath();g.moveTo(22,11);g.quadraticCurveTo(14,4,8,11);g.stroke();g.fillStyle='#1a1024';g.beginPath();el(17.5,26,1.3,1.9);el(26.5,26,1.3,1.9);g.fill()}}
   else if(kind==='armor'){const OLA='rgba(10,12,20,.85)',st=lg(0,6,0,38,'#f4f7fb','#7c8496'),gd='#ffd24a',dk='rgba(30,36,50,.5)';g.strokeStyle=OLA;g.lineWidth=1.4;g.lineJoin='round';
    if(id==='helm'){g.fillStyle=lg(0,5,0,30,'#fff3c0','#c8962a');g.beginPath();g.arc(22,22,13.5,PI,0);g.lineTo(35.5,25);g.lineTo(8.5,25);g.closePath();g.fill();g.stroke();
     g.fillStyle=lg(0,24,0,38,'#f0c858','#a87a1c');g.beginPath();g.moveTo(9,25);g.lineTo(9.5,34);g.quadraticCurveTo(12,38,16.5,36);g.lineTo(17,25);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(35,25);g.lineTo(34.5,34);g.quadraticCurveTo(32,38,27.5,36);g.lineTo(27,25);g.closePath();g.fill();g.stroke();
     g.fillStyle='#c8962a';rr(20.6,24,2.8,9,1.2);g.fill();g.stroke();g.fillStyle='#a87a1c';rr(7.5,22.5,29,3.4,1.5);g.fill();g.stroke();g.fillStyle='#fff3c0';for(const x of [11,16.5,27.5,33]){circ(x,24.2,.9);g.fill()}
     g.strokeStyle='#a87a1c';g.lineWidth=2.6;g.beginPath();g.moveTo(22,8.5);g.lineTo(22,22);g.stroke();g.strokeStyle=OLA;g.lineWidth=1.4;
     g.fillStyle='#8fdcff';circ(22,15,3.3);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.85)';circ(21,14,1);g.fill()}
    else if(id==='chest'){for(const s of [-1,1]){g.fillStyle='#c8ced8';g.beginPath();g.moveTo(22+s*10,9);g.lineTo(22+s*15,1.5);g.lineTo(22+s*15.5,10);g.closePath();g.fill();g.stroke();g.fillStyle=st;g.beginPath();g.moveTo(22+s*6,8);g.quadraticCurveTo(22+s*17,5,22+s*19.5,15);g.quadraticCurveTo(22+s*13,13,22+s*7,16);g.closePath();g.fill();g.stroke()}
     g.fillStyle=st;g.beginPath();g.moveTo(11,13);g.lineTo(17,10);g.quadraticCurveTo(22,14.5,27,10);g.lineTo(33,13);g.lineTo(31,30);g.lineTo(13,30);g.closePath();g.fill();g.stroke();
     for(const q of [[12.5,18.5],[18.5,25.5],[25.5,31.5]]){g.fillStyle=st;g.beginPath();g.moveTo(q[0],30);g.lineTo(q[1],30);g.lineTo(q[1]-.8,38);g.lineTo(q[0]+.8,38);g.closePath();g.fill();g.stroke()}
     g.strokeStyle=dk;g.lineWidth=1;g.beginPath();g.moveTo(22,14);g.lineTo(22,30);g.moveTo(13,21);g.quadraticCurveTo(18,24,22,21.5);g.quadraticCurveTo(26,24,31,21);g.stroke();
     g.strokeStyle=gd;g.lineWidth=1.8;g.beginPath();g.moveTo(17,10.6);g.quadraticCurveTo(22,15,27,10.6);g.stroke();g.strokeStyle=OLA;g.lineWidth=1.4;
     g.fillStyle=gd;g.beginPath();g.moveTo(22,23.5);g.lineTo(24.6,26.4);g.lineTo(22,29.3);g.lineTo(19.4,26.4);g.closePath();g.fill()}
    else if(id==='legs'){g.fillStyle=st;g.beginPath();g.moveTo(10,8);g.lineTo(34,8);g.lineTo(33.5,24);g.lineTo(24,24);g.lineTo(22,15);g.lineTo(20,24);g.lineTo(10.5,24);g.closePath();g.fill();g.stroke();
     for(const x of [10.6,24]){g.fillStyle=lg(0,24,0,39,'#dfe4ec','#6c7486');g.beginPath();g.moveTo(x+.6,26);g.lineTo(x+8.6,26);g.lineTo(x+8,39);g.lineTo(x+1.2,39);g.closePath();g.fill();g.stroke();g.fillStyle=st;circ(x+4.6,25.2,4.6);g.fill();g.stroke();g.fillStyle=gd;circ(x+4.6,25.2,1.5);g.fill()}
     g.fillStyle=gd;g.fillRect(10,8,24,3.6);g.strokeRect(10,8,24,3.6);g.fillStyle='#c58bff';circ(22,9.8,3.2);g.fill();g.stroke();
     g.strokeStyle=dk;g.lineWidth=1;g.beginPath();g.moveTo(11,16);g.lineTo(20.6,16);g.moveTo(23.4,16);g.lineTo(33,16);g.stroke()}
    else{for(const x of [5,22]){g.fillStyle=lg(0,6,0,36,'#f4f7fb','#7c8496');g.beginPath();g.moveTo(x+1,7);g.lineTo(x+9,7);g.lineTo(x+9,24);g.quadraticCurveTo(x+16.5,26,x+16.5,33);g.lineTo(x,33);g.closePath();g.fill();g.stroke();
      g.fillStyle='#1c120c';g.fillRect(x-.6,33,17.8,3.4);g.strokeRect(x-.6,33,17.8,3.4);g.fillStyle=gd;g.fillRect(x+.4,9.5,9.2,3.2);g.strokeRect(x+.4,9.5,9.2,3.2);
      g.strokeStyle=dk;g.lineWidth=1;g.beginPath();g.moveTo(x+1,18);g.lineTo(x+9,18);g.moveTo(x+10.5,26.5);g.lineTo(x+11.5,32.5);g.moveTo(x+13.5,27.5);g.lineTo(x+14,32.5);g.stroke();g.strokeStyle=OLA;g.lineWidth=1.4}
     g.strokeStyle=gd;g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(2.5,41);g.lineTo(7,38.8);g.moveTo(19,41.2);g.lineTo(21.5,38.8);g.moveTo(37,41);g.lineTo(41,38.8);g.stroke()}}
   else if(kind==='boon'){const c0=BOONS[id].c;g.fillStyle=lg(6,6,38,38,mix(c0,'#ffffff',.3),c0,mix(c0,'#000000',.45));g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=1.4;g.lineJoin='round';
    g.beginPath();for(let i=0;i<6;i++){const a=-PI/2+i*PI/3;g.lineTo(22+Math.cos(a)*19,22+Math.sin(a)*19)}g.closePath();g.fill();g.stroke();
    g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1;g.beginPath();for(let i=0;i<6;i++){const a=-PI/2+i*PI/3;g.lineTo(22+Math.cos(a)*16,22+Math.sin(a)*16)}g.closePath();g.stroke();
    g.save();g.translate(22,22);g.scale(.92,.92);if(GLY[id])GLY[id]();g.restore()}
   else if(kind==='isle'){const hard=id.endsWith('!'),k=hard?id.slice(0,-1):id,c=hard?'#ff7a90':'#ffd24a';
    g.fillStyle='#6a4a2c';g.beginPath();g.moveTo(6,30);g.lineTo(38,30);g.lineTo(27,41);g.lineTo(16,40);g.closePath();g.fill();
    g.fillStyle=hard?'#b04a5a':'#5fbf5a';rr(5,27,34,5,2.5);g.fill();
    g.fillStyle=c;g.strokeStyle=c;g.lineWidth=2.6;g.lineCap='round';g.lineJoin='round';
    if(k==='survive'){g.beginPath();g.moveTo(15,8);g.lineTo(29,8);g.lineTo(15,25);g.lineTo(29,25);g.closePath();g.fill()}
    else if(k==='totems'){rr(17,7,10,19,2);g.fill();g.fillStyle='#160c22';g.fillRect(19,11,2.2,2.2);g.fillRect(23,11,2.2,2.2);g.fillRect(19.5,17,5,2)}
    else if(k==='chase'){g.beginPath();for(const x of [11,19,27]){g.moveTo(x,9);g.lineTo(x+7,16.5);g.lineTo(x,24)}g.stroke()}
    else if(k==='goblin'){circ(22,16.5,8.5);g.fill();g.fillStyle='#160c22';g.font='900 12px '+FB;g.textAlign='center';g.textBaseline='middle';g.fillText('$',22,17.5)}
    else if(k==='climb'){g.beginPath();g.moveTo(22,25);g.lineTo(22,8);g.moveTo(15,14);g.lineTo(22,7);g.lineTo(29,14);g.stroke()}
    else if(k==='rest'){g.fillStyle='#ff8a3a';g.beginPath();g.moveTo(15,26);g.quadraticCurveTo(13,15,22,6);g.quadraticCurveTo(31,15,29,26);g.closePath();g.fill();g.fillStyle='#fff3c0';g.beginPath();g.moveTo(19,26);g.quadraticCurveTo(18,20,22,15);g.quadraticCurveTo(26,20,25,26);g.closePath();g.fill()}
    else if(k==='mini'){g.fillStyle='#ffb060';circ(22,17,7.5);g.fill();g.beginPath();g.moveTo(15,13);g.lineTo(10,5);g.lineTo(18,10);g.closePath();g.fill();g.beginPath();g.moveTo(29,13);g.lineTo(34,5);g.lineTo(26,10);g.closePath();g.fill();g.fillStyle='#160c22';g.fillRect(18,15,2.6,2.6);g.fillRect(23.4,15,2.6,2.6)}
    else if(k==='boss'){g.fillStyle='#ff5d7a';g.fillRect(13,13,18,13);for(const x of [13,20,27])g.fillRect(x,8,4,6);g.fillStyle='#160c22';rr(19.5,18,5,8,2.5);g.fill()}
    else{g.beginPath();g.moveTo(13,8);g.lineTo(31,25);g.moveTo(31,8);g.lineTo(13,25);g.stroke()}}
   else{const c0=(kind==='perk'?PKC:RLC)[id]||'#ffffff';g.fillStyle=lg(6,6,38,38,mix(c0,'#ffffff',.3),c0,mix(c0,'#000000',.45));g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=1.4;g.lineJoin='round';
    if(kind==='perk'){g.beginPath();g.moveTo(22,2);g.lineTo(42,22);g.lineTo(22,42);g.lineTo(2,22);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.moveTo(22,2);g.lineTo(32,12);g.lineTo(22,17);g.lineTo(12,12);g.closePath();g.fill();
     g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.beginPath();g.moveTo(22,6);g.lineTo(38,22);g.lineTo(22,38);g.lineTo(6,22);g.closePath();g.stroke()}
    else{circ(22,22,19);g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.2;circ(22,22,16);g.stroke();g.fillStyle=mix(c0,'#000000',.5);g.strokeStyle='rgba(0,0,0,.6)';rr(19.5,.5,5,5.5,1.5);g.fill();g.stroke()}
    g.save();g.translate(22,22);g.scale(kind==='perk'?.8:.9,kind==='perk'?.8:.9);if(GLY[id])GLY[id]();else{g.fillStyle='#160c22';g.font='900 12px '+FB;g.textAlign='center';g.textBaseline='middle';g.fillText(inits((kind==='perk'?PK:RL)[id].n),0,1)}g.restore()}});
  url=c.toDataURL('image/png')}catch(e){url=''}
 return ICN[key]=url}
const img=u=>u?'<img class="ic" alt="" src="'+u+'">':'<span class="ic"></span>';
const card=(ic,tag,title,desc,btns,cls)=>'<div class="card '+(cls||'')+'">'+img(ic)+'<div class="tx"><span class="tg">'+tag+'</span><b>'+title+'</b><small>'+desc+'</small>'+(btns?'<div class="bt">'+btns+'</div>':'')+'</div></div>';
const slot=(lab,ic,name)=>'<div class="slot'+(name?'':' em')+'">'+img(ic)+'<span><small>'+lab+'</small><b>'+(name||'Empty')+'</b></span></div>';
const row=(h,d,b)=>'<div class="r"><span>'+h+'<br><small>'+d+'</small></span><span class="bt">'+b+'</span></div>';
const isleKey=d=>d.goal+(d.kind==='elite'?'!':''),isleTag=d=>(d.kind==='boss'?'The castle':d.kind==='mini'?'Mini boss':d.kind==='rest'?'Rest stop':d.kind==='elite'?'Elite island':'Island')+(d.s>NS?' · endless '+(d.s-NS):' · isle '+(d.s+1));
function isleDesc(d){
 if(d.kind==='boss')return'The final duel with Count Carmine.';
 if(d.kind==='mini')return EN[d.mini].nm+' guards this island alone. Beating a mini boss drops a chest.';
 if(d.kind==='rest')return'No fighting. You are healed to full, a merchant sells boons, armor and gear for skill points, and there is a forge. No boon reward here.';
 return GOALS[d.goal]+'.'+(d.kind==='elite'?' Many foes carry a power, and the reward is bigger: more skill points and a chest for certain.':'')+(d.tall?' A tall island of moving, crumbling and bouncy ledges, with a chest at the top.':'')+(d.goal==='goblin'?' Catch it and it drops a chest.':'')+(d.goal==='totems'?' While a totem stands a clock runs, and when it ends they call reinforcements. Break them all in time for 3 extra skill points.':'')+(d.forge?' Has a forge.':'')+(d.haz?' Hazard: '+HZN[d.haz].toLowerCase()+'.':'')+(d.chest&&d.kind!=='elite'&&!d.tall?' Has a chest.':'')}
function armorDesc(k){const a=AR[k],v=SAVE.race==='vampire',h=v&&k!=='legs'?.5:1,n=x=>+(x*h).toFixed(1);
 const fx=k==='helm'?'A protection spell: once per island, a blow that would kill you leaves you at 1 health and untouchable for '+n(2)+(h<1?' second.':' seconds.'):k==='chest'?'Foes that hit you, or that you block, take '+n(8+4*SAVE.tl)+' damage. Parries return double.':k==='legs'?'Gives you a third relic slot.':'Landing from a high jump deals '+n(12)+' damage to the foes around you.';
 return fx+' '+n(armPr(k)*100)+'% less damage taken'+(v?'. Vampires are not slowed by armor'+(k==='legs'?'.':', but this piece works at half strength for them.'):', and you move '+Math.round(a.sl*100)+'% slower.')}
const gearOwned=id=>id.startsWith('sh:')?SAVE.shs[id.slice(3)]>0:(SAVE.perks.includes(id)||SAVE.relics.includes(id));
function shInfo(k,L){return k==='thr'?'Damage '+(12+4*L)+' ('+Math.round((12+4*L)*SHRET*10)/10+' on its way back), range '+(300+40*L)+', '+shBounces(L)+' bounces, '+SHCD+' s between throws. Level 5: stuns what it hits.':'Parry window '+(.22+(k==='lng'?.08:.05)*L).toFixed(2)+' s. Level 5: blocking costs no stamina and you can parry red attacks.'}
function render(){
 const shs=Object.keys(SH),pks=Object.keys(PK),rls=Object.keys(RL),oS=shs.filter(k=>SAVE.shs[k]>0),oP=pks.filter(k=>SAVE.perks.includes(k)),oR=rls.filter(k=>SAVE.relics.includes(k));
 const ars=Object.keys(AR),oA=ars.filter(k=>SAVE.ar[k]),cw=carried(),nF=1+[1,2,3,4,5].filter(forged).length,total=WP.length+shs.length+pks.length+rls.length+ars.length,have=nF+oS.length+oP.length+oR.length+oA.length;
 $('sp').innerHTML='Skill points: <b>'+P.sp+'</b> &nbsp;|&nbsp; Equipment found: <b>'+have+' of '+total+'</b> &nbsp;|&nbsp; This island: '+SS.kills+(SS.kills===1?' kill, ':' kills, ')+Math.round(SS.dealt)+' damage dealt, '+Math.round(SS.taken)+' taken, '+fmt(SS.time)+' &nbsp;|&nbsp; Run: '+ST.kills+(ST.kills===1?' kill, ':' kills, ')+ST.chests+(ST.chests===1?' chest':' chests');
 const vis={next:pending,shop:mode==='play'&&CUR.goal==='rest'&&!!CUR.shop,forge:mode==='play'&&!!CUR.forge&&cleared&&!FG,inv:1,skills:1,race:1,run:1,save:1,admin:1};
 if(!vis[mtab])mtab=pending?'next':'inv';
 for(const k in vis){$('tab-'+k).hidden=k!==mtab;$('tb-'+k).hidden=!vis[k];$('tb-'+k).setAttribute('aria-selected',k===mtab?'true':'false')}
 if(mtab==='next'){
  const need=!!BOFF&&!BOFF.done,ro=routeOpts(wv);
  $('bnh').innerHTML=BOFF?(need?'First choose one boon <span class="nt">It lasts until this run ends</span>':'Boon taken'):'No boon on offer here';
  $('bnl').innerHTML=BOFF?'<div class="cards">'+BOFF.ids.map((id,i)=>{const b=BOONS[id],on=BOFF.done===id;
   return card(icon('boon',id),'Boon · you hold x'+bo(id)+' of '+b.max,b.n,bdesc(id),'<button data-boon="'+id+'" class="'+(on?'on':'')+'"'+(need?'':' disabled')+'>'+(on?'Taken':need?'Take (key '+(i+1)+')':'Not taken')+'</button>',on?'eq':'')}).join('')+'</div>':'<p class="none">'+(CUR.goal==='rest'?'Rest stops give no boon, but the merchant sells them.':'You already hold every boon at its top level.')+'</p>';
  $('rth').innerHTML=ro.length>1?'The way ahead <span class="nt">Then choose your next island</span>':'The way ahead';
  $('rtl').innerHTML=ro.map((d,i)=>card(icon('isle',isleKey(d)),isleTag(d),d.name,isleDesc(d),'<button data-route="'+i+'"'+(need?' disabled':'')+'>'+(need?'Pick a boon first':'Cross here (key '+(i+1)+')')+'</button>')).join('');
  /* the boon list, at the very bottom: every boon in the game, the ones held this run first (green border, as a taken boon) */
  const bl=Object.keys(BOONS),bh=bl.filter(k=>bo(k)>0);
  $('blh').innerHTML='Boon list <span class="nt">'+bl.length+' boons, you hold '+bh.length+'</span>';
  $('bli').textContent='Every boon in the game. The ones you hold this run come first.';
  $('bll').innerHTML=bh.concat(bl.filter(k=>!bo(k))).map(k=>{const b=BOONS[k],n=bo(k);
   return card(icon('boon',k),n?'You hold x'+n+' of '+b.max:'Not taken · stacks to x'+b.max,b.n,bdesc(k),'',n?'eq':'')}).join('')}
 else if(mtab==='shop')$('shl').innerHTML=CUR.shop.map((it,i)=>{const bn=it.k==='boon',am=it.k==='armor',id=it.id,full=bn&&!it.sold&&bo(id)>=BOONS[id].max,own=!bn&&!it.sold&&(am?!!SAVE.ar[id]:gearOwned(id)),sh=id.startsWith('sh:');
   return card(bn?icon('boon',id):am?icon('armor',id):sh?icon('shield',id.slice(3),0):icon(PK[id]?'perk':'relic',id),bn?'Boon · this run only · you hold x'+bo(id)+' of '+BOONS[id].max:(am?AR[id].slot:sh?'Shield':PK[id]?'Perk':'Relic')+' · kept forever',bn?BOONS[id].n:am?AR[id].n:gearName(id),bn?bdesc(id):am?armorDesc(id)+' You put it on when you buy it; take it off in the Inventory.':gearDesc(id),'<button data-buy="'+i+'"'+(it.sold||full||own||P.sp<it.cost?' disabled':'')+'>'+(it.sold?'Sold':own?'Already owned':full?'At top level':'Buy ('+it.cost+' SP)')+'</button>',it.sold?'eq':'')}).join('')||'<p class="none">The merchant has nothing to sell.</p>';
 else if(mtab==='save'){renderSave();renderDev()}
 else if(mtab==='forge')renderForge();
 else if(mtab==='run'){
  const ids=Object.keys(BOONS).filter(k=>bo(k)>0),play=mode==='play',mx=SAVE.tier|0;
  let h=play?'<h3>This island</h3><div class="cards">'+card(icon('isle',isleKey(CUR)),isleTag(CUR),CUR.name,isleDesc(CUR),'')+'</div>':'';
  h+='<h3>Boons this run <span class="nt">'+ids.length+'</span></h3>'+(ids.length?'<div class="cards">'+ids.map(k=>card(icon('boon',k),'Boon · x'+bo(k)+' of '+BOONS[k].max,BOONS[k].n,bdesc(k),'')).join('')+'</div>':'<p class="none">None yet. Clear an island to be offered three, and take one.</p>');
  h+='<h3>Difficulty</h3><p class="info">On Easy foes have their usual health and damage. On Normal every foe deals 4 times the damage and has 2.4 times the health. On Hard it is 10 times the damage and 6 times the health, and foes drop 40% less iron and wood. God is Hard with 10 times the health as well. Count Carmine drops his rapier only when you beat him on Hard or God. '+(play?'This run is on '+DIFN[DIFF]+'. You can change it on the title screen; a saved run then continues on the new difficulty.':'It counts for a new run and for a saved run you continue.')+'</p>';
  if(!play)h+='<div class="bt">'+DIFN.map((n,i)=>'<button data-diff="'+i+'" class="'+(DIFF===i?'on':'')+'">'+n+'</button>').join('')+'</div>';
  h+='<h3>Peril <span class="nt">Harder runs</span></h3><p class="info">'+(mx?'Each Peril level gives foes 15% more health and 10% more damage, and makes more of them elite. Beating the Count at your highest level unlocks the next one, up to Peril 5.':'Locked. Beat Count Carmine to unlock Peril 1: tougher foes and more elites.')+(play?(TIER?' This run is on Peril '+TIER+'.':' This run has no Peril.')+' Peril is picked on the title screen and only counts for a new run.':(mx?' It counts for a new run only; a saved run you continue keeps the Peril it began with.':''))+'</p>';
  if(!play&&mx)h+='<div class="bt">'+Array.from({length:mx+1},(_,i)=>'<button data-tier="'+i+'" class="'+(TIER===i?'on':'')+'">'+(i?'Peril '+i:'No Peril')+'</button>').join('')+'</div>';
  h+='<h3>Endless mode</h3><p class="info">After you beat Count Carmine, press E on the victory screen to keep going. Each endless isle is harder than the last, with a mini boss on every fifth. '+(SAVE.best?'Your best: endless isle '+SAVE.best+'.':'You have not tried it yet.')+'</p>';
  $('runl').innerHTML=h}
 else
 if(mtab==='inv'){
  const she=SAVE.she&&SAVE.shs[SAVE.she]>0?SAVE.she:'';
  $('eqp').innerHTML=slot('Weapon 1',icon('weapon',cw[0]),WP[cw[0]].n)+slot('Weapon 2',cw[1]!==undefined?icon('weapon',cw[1]):'',cw[1]!==undefined?WP[cw[1]].n:'')+slot('Shield',she?icon('shield',she,SAVE.shs[she]):'',she?SH[she].n+(P.w>1&&!fists()?' (needs sword or spear)':''):'')
   +slot('Perk 1',P.pk[0]?icon('perk',P.pk[0]):'',P.pk[0]?PK[P.pk[0]].n:'')+slot('Perk 2',P.pk[1]?icon('perk',P.pk[1]):'',P.pk[1]?PK[P.pk[1]].n:'')
   +slot('Relic 1',P.eq[0]?icon('relic',P.eq[0]):'',P.eq[0]?RL[P.eq[0]].n:'')+slot('Relic 2',P.eq[1]?icon('relic',P.eq[1]):'',P.eq[1]?RL[P.eq[1]].n:'')
   +(relCap()>2?slot('Relic 3',P.eq[2]?icon('relic',P.eq[2]):'',P.eq[2]?RL[P.eq[2]].n:''):'')
   +ars.map(k=>slot(AR[k].slot,worn(k)?icon('armor',k):'',worn(k)?AR[k].n:'')).join('')
   +slot('Race',icon('race',SAVE.race),RC[SAVE.race].n);
  const none='<p class="none">None yet. Look in chests, and beat mini bosses for more.</p>';
  let h='<h3>Weapons <span class="nt">'+nF+' of '+WP.length+' owned, you carry '+cw.length+' of 2</span></h3><p class="info">Iron: '+SAVE.mat.iron+' · Wood: '+SAVE.mat.wood+'. Knights drop iron and goblins drop wood. New weapons are made at a forge and kept for good: many islands have one, and so does every rest stop. A forge can also enhance a carried weapon for the rest of the run.</p><div class="cards">'+WP.map((w,i)=>{
   if(!forged(i))return card(icon('weapon',i),i===5?'Weapon · dropped by Count Carmine on Hard or God':'Weapon · not forged yet',w.n,w.info+(i===5?'':' Forging it takes '+costText(i)+'.'),'','lk');
   const en=(P.en&&P.en[i])|0;
   const ca=cw.includes(i),b=ca?'<button data-w="'+i+'" class="'+(P.w===i?'on':'')+'">'+(P.w===i?'In hand':'Use')+'</button>'+(cw.length>1?'<button data-wc="'+i+'">Put away</button>':''):'<button data-wc="'+i+'"'+(cw.length>=2?' disabled':'')+'>'+(cw.length>=2?'Carry (put one away first)':'Carry')+'</button>';
   return card(icon('weapon',i),(ca?'Weapon · carried, key '+(cw.indexOf(i)+1):'Weapon · in the armory')+(en?' · enhanced +'+en*10+'% this run':''),w.n,w.info,b,P.w===i?'eq':'')}).join('')+'</div>';
  h+='<h3>Shields <span class="nt">'+oS.length+' of '+shs.length+'</span></h3>'+(oS.length?'<div class="cards">'+oS.map(k=>{const L=SAVE.shs[k],eq=SAVE.she===k;
   return card(icon('shield',k,L),'Shield · level '+L+' of 5',SH[k].n,SH[k].d+' '+shInfo(k,L),'<button data-she="'+k+'" class="'+(eq?'on':'')+'">'+(eq?'Unequip':'Equip')+'</button><button data-shu="'+k+'"'+(L>=5||P.sp<pcost(L)?' disabled':'')+'>'+(L>=5?'Max level':'Upgrade ('+pcost(L)+' SP)')+'</button>',eq?'eq':'')}).join('')+'</div>':none);
  h+='<h3>Armor <span class="nt">'+oA.length+' of '+ars.length+'</span></h3>'+(oA.length?'<p class="info">You have '+SAVE.mat.iron+' iron. Worn now: '+(+(P.apr*100).toFixed(1))+'% less damage taken'+(P.apr>=ARCAP?' (the most armor can give)':'')+(SAVE.race==='vampire'?', and no slowing because you are a vampire.':', '+Math.round(P.asl*100)+'% slower.')+'</p><div class="cards">'+oA.map(k=>{const on=worn(k);
   const lv=armLv(k);return card(icon('armor',k),AR[k].slot+' · level '+lv+' of '+ARUP,AR[k].n,armorDesc(k)+(lv<ARUP?' Each upgrade adds 5 points of protection.':''),'<button data-arw="'+k+'" class="'+(on?'on':'')+'">'+(on?'Take off':'Wear')+'</button><button data-aru="'+k+'"'+(lv>=ARUP||SAVE.mat.iron<ARCOST?' disabled':'')+'>'+(lv>=ARUP?'Max level':'Upgrade ('+ARCOST+' iron)')+'</button>',on?'eq':'')}).join('')+'</div>':'<p class="none">None yet. The merchant on rest stops sells armor.</p>');
  h+='<h3>Perks <span class="nt">'+oP.length+' of '+pks.length+', '+P.pk.length+' of 2 slots used</span></h3>'+(oP.length?'<div class="cards">'+oP.map(id=>{const L=P.pls[id]||1,eq=P.pk.includes(id);
   return card(icon('perk',id),'Perk · level '+L+' of 5',PK[id].n,PK[id].d,'<button data-p="'+id+'" class="'+(eq?'on':'')+'"'+(!eq&&P.pk.length>=2?' disabled':'')+'>'+(eq?'Unequip':'Equip')+'</button><button data-pu="'+id+'"'+(P.sp<pcost(L)||L>=5?' disabled':'')+'>'+(L>=5?'Max level':'Upgrade ('+pcost(L)+' SP)')+'</button>',eq?'eq':'')}).join('')+'</div>':none);
  h+='<h3>Relics <span class="nt">'+oR.length+' of '+rls.length+', '+P.eq.length+' of '+relCap()+' slots used</span></h3>'+(oR.length?'<div class="cards">'+oR.map(id=>{const eq=P.eq.includes(id);
   return card(icon('relic',id),'Relic',RL[id].n,RL[id].d,'<button data-r="'+id+'" class="'+(eq?'on':'')+'"'+(!eq&&P.eq.length>=relCap()?' disabled':'')+'>'+(eq?'Unequip':'Equip')+'</button>',eq?'eq':'')}).join('')+'</div>':none);
  $('invl').innerHTML=h;
  const lk=shs.filter(k=>!oS.includes(k)).map(k=>card(icon('shield',k,0),'Shield',SH[k].n,SH[k].d,'','lk')).concat(pks.filter(k=>!oP.includes(k)).map(k=>card(icon('perk',k),k==='vamp'?'Perk · dropped only by Count Carmine':'Perk',PK[k].n,PK[k].d,'','lk')),rls.filter(k=>!oR.includes(k)).map(k=>card(icon('relic',k),'Relic',RL[k].n,RL[k].d,'','lk')),ars.filter(k=>!oA.includes(k)).map(k=>card(icon('armor',k),AR[k].slot+' · sold by the merchant for '+AR[k].c+' SP',AR[k].n,armorDesc(k),'','lk')));
  $('avh').innerHTML=lk.length?'Still to find <span class="nt">'+lk.length+': chests on the islands, mini boss drops, the merchant and the Count himself</span>':'<span class="nt">You have found every piece of equipment</span>';
  $('avl').innerHTML=lk.join('')}
 else if(mtab==='skills')$('sl').innerHTML=SK.map(s=>{const l=P.sk[s.k];return row('<b>'+s.n+'</b> level '+l+' of 10',s.d,'<button data-s="'+s.k+'"'+(P.sp<scost(l)||l>=10?' disabled':'')+'>'+(l>=10?'Max level':'Upgrade ('+scost(l)+' SP)')+'</button>')}).join('');
 else if(mtab==='admin')renderAdm();
 else $('rcl').innerHTML=Object.keys(RC).map(k=>{const own=k==='human'||SAVE.races.includes(k),on=SAVE.race===k;
  return card(icon('race',k),own?(on?'Race · chosen':'Race'):'Race · locked',RC[k].n,RC[k].d+(own?'':' Locked: '+RC[k].lock+' to unlock it'+(k==='goblin'?' ('+Math.min(50,SAVE.gk|0)+' so far).':'.')),own?'<button data-race="'+k+'" class="'+(on?'on':'')+'">'+(on?'Chosen':'Choose')+'</button>':'',on?'eq':(own?'':'lk'))}).join('');
 /* while the island still has foes on it the camp is only good for spending skill points */
 const full=campFull();$('lockn').hidden=full;
 if(!full){$('lockn').textContent='This island is not cleared yet. You can spend skill points on the Skills tab now. Weapons, shields, armor, perks, relics and race can only be changed once every foe here is beaten.';
  const m=$('menu');if(m.querySelectorAll)m.querySelectorAll('#tab-inv button,#tab-race button').forEach(b=>{b.disabled=true})}
 $('go').hidden=pending;$('go').textContent=mode==='title'?'Close':'Resume';
 $('stay').hidden=!pending;$('note').textContent=pending&&chests.some(c=>!c.open)?'A chest on this island is still closed.':''}
function renderDev(){
 $('dv-i').textContent='"200+ fps" redraws the game up to 250 times a second while you play (the counter is in the bottom left corner). A screen shows only as many of those frames as its refresh rate, often 60 or 144 a second, but the game still answers your keys sooner. "Match the screen" is gentler on a laptop battery. With sharpness on "auto" the picture is drawn a little less sharp if that is what it takes to hold 200. Right now: '+FPS+' fps'+(SCAP<SCAPMAX?', sharpness lowered to keep the speed':'')+'.';
 $('dv-b').innerHTML='<button data-dev="fps:fast" class="'+(DEV.fps==='fast'?'on':'')+'">200+ fps</button><button data-dev="fps:screen" class="'+(DEV.fps==='screen'?'on':'')+'">Match the screen</button><button data-dev="q:auto" class="'+(DEV.q==='auto'?'on':'')+'">Sharpness: auto</button><button data-dev="q:full" class="'+(DEV.q==='full'?'on':'')+'">Sharpness: always full</button>'}
/* the camp is whole on the title screen and on a cleared island; in the middle of a fight it only sells skills */
const campFull=()=>mode!=='play'||cleared,campBusy=()=>!!CAMPA&&CAMPA.t<CAMPD,GEARK=['w','wc','p','pu','r','aru','arw','she','shu','race'];
const calm=()=>{try{return typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function showMenu(){const m=$('menu');m.hidden=false;if(m.classList){m.classList.remove('unroll');void m.offsetWidth;m.classList.add('unroll')}}
/* opening the camp during a run first shows the hero making it: tent, firewood, a spark. Merchant and forge open at once */
function openMenu(tab){
 const anim=mode==='play'&&!menuOpen&&tab!=='shop'&&tab!=='forge'&&P.on&&!cut&&!FG&&!window.__noCamp&&!calm();
 if(tab)mtab=tab;else if(mode==='play'&&!campFull())mtab='skills';
 menuOpen=true;render();for(const k in K)K[k]=0;
 if(anim){CAMPA={t:0,x:P.x,y:P.y,f:P.f};$('menu').hidden=true}else showMenu()}
function closeMenu(){menuOpen=false;$('menu').hidden=true;svAsk=0;if(CAMPA){P.f=CAMPA.f;P.lt=0;CAMPA=null}if(mode==='play'&&cleared)saveRun();if(!pending)return;pending=false;
 if(NEXT){exit=false;matTake();startCut('leave')}   /* Stay on this island: step well back from the exit (about a second's walk), so walking on does not reopen the camp at once */
  else if(CUR.tall&&gs.top)P.x=Math.min(P.x,Math.max(2*gs.top.x-gs.top.x1+20,gs.top.x1-200));else P.x=Math.min(P.x,WW-300)}
function toggleMenu(tab){if(!menuOpen)openMenu(tab);else if(campBusy())return;else if(tab&&mtab!==tab){mtab=tab;render()}else closeMenu()}
/* back to the main menu: the run is saved first, so Continue picks it up */
function toTitle(){if(mode==='play'){saveRaw();saveRun(true)}init();mode='title';lastMode='title';preview();TS.view='menu';TS.act='';TS.msg='';TS.ask=0;TSIG='';touchSlot();sched()}
const backOut=u=>{u=clamp(u,0,1);const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
/* the camp itself. Behind the hero: a peg driven in by two hammer blows, the tent springing up on its rope, a bedroll. In front: a ring of stones, two logs tumbling in, flint sparks, then the fire */
function drawCamp(front){
 if(!CAMPA)return;const t=CAMPA.t,f=CAMPA.f,x=CAMPA.x,y=CAMPA.y;
 g.save();g.lineJoin='round';g.lineCap='round';
 if(!front){
  g.translate(x-58*f,y);g.scale(f,1);
  const hit=t>.325?2:t>.115?1:0,ph=[9,5.5,2.5][hit],k=t<.14?0:backOut((t-.14)/.36);
  if(k>0){
   g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(0,2,46*Math.min(1,k),5,0,0,TAU);g.fill();
   const hg=62*k,wd=40*(.7+.3*Math.min(1,k));
   g.fillStyle='#22060e';g.beginPath();g.moveTo(-wd,0);g.lineTo(0,-hg);g.lineTo(wd,0);g.closePath();g.fill();
   g.strokeStyle=OL;g.lineWidth=1.4;
   g.fillStyle=lg(-wd,0,0,0,'#8c1230','#d62e4f');g.beginPath();g.moveTo(-wd,0);g.lineTo(0,-hg);g.quadraticCurveTo(-5,-hg*.45,-13,0);g.closePath();g.fill();g.stroke();
   g.fillStyle=lg(0,0,wd,0,'#b01c44','#6a0f28');g.beginPath();g.moveTo(wd,0);g.lineTo(0,-hg);g.quadraticCurveTo(6,-hg*.45,15,0);g.closePath();g.fill();g.stroke();
   g.strokeStyle='#ffd24a';g.lineWidth=1.6;g.beginPath();g.moveTo(-wd+4,-1.6);g.lineTo(-14,-1.6);g.moveTo(16,-1.6);g.lineTo(wd-4,-1.6);g.stroke();
   g.strokeStyle='rgba(255,214,90,.55)';g.lineWidth=1;g.beginPath();g.moveTo(-wd*.62,-hg*.36);g.lineTo(-wd*.3,-hg*.36);g.moveTo(wd*.3,-hg*.36);g.lineTo(wd*.62,-hg*.36);g.stroke();
   g.strokeStyle='#5a3418';g.lineWidth=2.4;g.beginPath();g.moveTo(0,-hg+2);g.lineTo(0,-hg-12*k);g.stroke();
   const wv=Math.sin(T*7)*2.5;g.fillStyle='#ffd24a';g.strokeStyle=OL;g.lineWidth=1;g.beginPath();g.moveTo(0,-hg-12*k);g.lineTo(-13,-hg-8.5*k+wv);g.lineTo(0,-hg-5*k);g.closePath();g.fill();g.stroke();
   g.strokeStyle='#d8c8a0';g.lineWidth=1;g.beginPath();g.moveTo(wd*.5,-hg*.5);g.lineTo(36,-ph+1);g.stroke();
   /* bedroll laid out by the door */
   const br=clamp((t-.5)/.25,0,1);if(br>0){g.fillStyle='#3a66dc';g.strokeStyle=OL;g.lineWidth=1.1;rr(-34,-4,6+26*br,5,2.4);g.fill();g.stroke();g.fillStyle='#f4efe6';rr(-34,-5.4,7,6.4,2.6);g.fill();g.stroke()}}
  g.fillStyle='#8a5630';g.strokeStyle=OL;g.lineWidth=1.1;g.save();g.translate(36,0);g.rotate(.25);rr(-1.8,-ph,3.6,ph+2,1);g.fill();g.stroke();g.restore();
  for(const h of [.115,.325]){const d=t-h;if(d>=0&&d<.13){const al=1-d/.13;g.globalAlpha=al;g.fillStyle='#ffffff';star4(36,-ph-2,3+8*al,.4);g.fillStyle='rgba(220,200,170,.85)';for(const s of [-1,1]){circ(36+s*(4+24*(1-al)),-2-7*(1-al),3*al+1);g.fill()}g.globalAlpha=1}}}
 else{
  g.translate(x+36*f,y);
  const lu=clamp((t-.3)/.3,0,1),fl=clamp((t-.74)/.2,0,1);
  for(let i=0;i<5;i++){const al=clamp((t-.24-i*.03)/.1,0,1);if(al<=0)continue;const s=backOut(al);g.fillStyle=i%2?'#8a8698':'#6c6878';g.strokeStyle=OL;g.lineWidth=1;g.beginPath();g.ellipse(-15+i*7.5,1.5-2*s+(i%2?1:0),4.4,3.2*s,0,0,TAU);g.fill();g.stroke()}
  if(lu>0)for(const q of [-1,1]){g.save();g.translate(q*1.6,-6-(1-eOut(lu))*46);g.rotate(q*(.42+(1-lu)*2.6));g.fillStyle=lg(0,-3,0,3,'#9a6a3a','#5a3418');rr(-12,-3,24,6,2.4);g.fill();g.strokeStyle=OL;g.lineWidth=1.1;g.stroke();g.fillStyle='#e8c890';g.beginPath();g.ellipse(11.4,0,1.5,2.5,0,0,TAU);g.fill();g.restore()}
  if(t>.58&&t<.8){g.fillStyle='#fff3a0';for(let i=0;i<4;i++){const q=((t-.58)*8+i/4)%1;star4(-f*14+f*q*13,-25+q*18,2.8*(1-q)+.7,T*9+i)}halo(-f*12,-24,10,'#fff3a0',.6)}
  if(fl>0){const s=backOut(fl);halo(0,-12,50*s,'#ff9a3a',.55+.1*Math.sin(T*17));
   const flame=(w,h,c,p)=>{const sw=Math.sin(T*11+p)*2.4*s,hh=h*s*(1+.09*Math.sin(T*15+p));g.fillStyle=c;g.beginPath();g.moveTo(-w*s,-5);g.quadraticCurveTo(-w*s*1.15,-hh*.45,sw,-hh-5);g.quadraticCurveTo(w*s*1.15,-hh*.45,w*s,-5);g.quadraticCurveTo(0,0,-w*s,-5);g.closePath();g.fill()};
   flame(9.5,32,'#ff7a2a',0);flame(6.6,23,'#ffb23a',1.7);flame(3.7,13,'#fff0a8',3.1);
   for(let i=0;i<5;i++){const q=(T*.9+i*.21)%1;g.globalAlpha=(1-q)*fl;g.fillStyle='#ffd24a';circ(Math.sin(i*2.4+T*3)*8,-24-q*44,1.4);g.fill()}g.globalAlpha=1}}
 g.restore()}
function menuAct(d,id){
 if(SLEEP||!menuOpen||campBusy())return;

 if(id==='go')return closeMenu();
 if(id==='stay'){NEXT=null;return closeMenu()}
 if(id==='sv-sync'){cloudSync();return}
 if(id==='sv-make'){$('sv-code').value=makeCode();svMsg('Code made. Copy it, then paste it into this box on your other device and press Load.');return}
 if(id==='sv-copy'){const t=$('sv-code');if(!t.value)t.value=makeCode();const no=()=>{try{t.select()}catch(e){}svMsg('Select all of the code and copy it yourself.')};try{navigator.clipboard.writeText(t.value).then(()=>svMsg('Copied.'),no)}catch(e){no()}return}
 if(id==='sv-load'){const play=mode==='play',ok=loadCode($('sv-code').value);svMsg(ok?(play?'Code loaded: its unlocks were added. Its saved run was left out because you are in a run.':'Code loaded.'):'That is not a valid save code.');render();return}
 if(d.sv==='now'){svMsg(saveRun(true)?(cleared?'Saved.':'Saved. You will come back at the start of this island.'):'Nothing to save yet.');render();return}
 if(d.sv==='cont'){closeMenu();resumeRun();return}
 if(d.sv==='quit'){toTitle();return}
 if(d.sv==='pwset'||d.sv==='pwoff'){const o=String($('sl-old').value||''),n=d.sv==='pwoff'?'':String($('sl-new').value||'');
  if(d.sv==='pwset'&&!n)slMsg('Type the new password first.');
  else if(d.sv==='pwoff'&&!slotLocked(SLOT))slMsg('This save has no password.');
  else if(!setPw(SLOT,o,n))slMsg('The current password is not right.');
  else{$('sl-old').value='';$('sl-new').value='';slMsg(n?'Password set. It is now asked for to open, change or delete this save.':'Password removed.')}
  render();return}
 if(d.sv==='new'){if(RUN&&!svAsk){svAsk=1;render();return}closeMenu();if(mode==='play')toTitle();askDiff();return}
 if(d.adm!==undefined){if(!admAct(String(d.adm)))render();return}
 if(d.tab)mtab=d.tab;
 if(!campFull()&&GEARK.some(k=>d[k]!==undefined)){render();return}
 if(d.boon)pickBoon(d.boon);
 if(d.route!==undefined)return pickRoute(+d.route);
 if(d.buy!==undefined)buy(+d.buy);
 if(d.tier!==undefined&&mode==='title'){SAVE.tsel=clamp(+d.tier,0,SAVE.tier|0);TIER=SAVE.tsel;save()}
 if(d.diff!==undefined&&mode==='title'){const v=clamp(+d.diff|0,0,DMAX);if(v!==SAVE.dsel){SAVE.dsel=v;DIFF=v;if(SAVE.t)save();else saveRaw()}}
 if(d.w!==undefined&&!P.act&&!P.sk0&&carried().includes(+d.w)){P.w=+d.w;P.wsw=.3;stats()}
 if(d.wc!==undefined&&!P.act&&!P.sk0){const w=+d.wc,l=carried(),i=l.indexOf(w);if(i>=0){if(l.length>1)l.splice(i,1)}else if(l.length<2&&forged(w))l.push(w);SAVE.wl=l;if(!l.includes(P.w))P.w=l[0];save();stats()}
 if(d.forge){const w=+d.forge;if(canForge(w)){closeMenu();startForge(w)}return}
 if(d.enh!==undefined){const w=+d.enh;if(canEnh(w)){closeMenu();startForge(w,1)}return}
 if(d.dev){const p=d.dev.split(':');if(p[0]==='fps'&&(p[1]==='fast'||p[1]==='screen'))DEV.fps=p[1];if(p[0]==='q'&&(p[1]==='auto'||p[1]==='full')){DEV.q=p[1];if(p[1]==='full'){SCAP=SCAPMAX;fit()}}saveDev();sched()}
 if(d.s){const l=P.sk[d.s];if(P.sp>=scost(l)&&l<10){P.sp-=scost(l);P.sk[d.s]++;stats()}}
 if(d.p){const i=P.pk.indexOf(d.p);if(i>=0)P.pk.splice(i,1);else if(P.pk.length<2)P.pk.push(d.p);SAVE.pe=P.pk.slice();save();stats()}
 if(d.pu){const l=P.pls[d.pu]||1;if(P.sp>=pcost(l)&&l<5){P.sp-=pcost(l);P.pls[d.pu]=l+1;save();saveRun();stats()}}   /* the level is kept forever: checkpoint the spent points at once, as buy() does */
 if(d.r){const i=P.eq.indexOf(d.r);if(i>=0)P.eq.splice(i,1);else if(P.eq.length<relCap())P.eq.push(d.r);SAVE.eq=P.eq.slice();save();stats()}
 if(d.aru&&AR[d.aru]&&SAVE.ar[d.aru]){const l=armLv(d.aru);if(l<ARUP&&SAVE.mat.iron>=ARCOST){SAVE.mat.iron-=ARCOST;SAVE.al[d.aru]=l+1;save();stats()}}
 if(d.arw&&AR[d.arw]){const i=SAVE.aw.indexOf(d.arw);if(i>=0)SAVE.aw.splice(i,1);else if(SAVE.ar[d.arw])SAVE.aw.push(d.arw);while(P.eq.length>relCap())P.eq.pop();SAVE.eq=P.eq.slice();save();stats()}
 if(d.she){SAVE.she=SAVE.she===d.she?'':d.she;save()}
 if(d.shu){const l=SAVE.shs[d.shu]|0;if(l>0&&l<5&&P.sp>=pcost(l)){P.sp-=pcost(l);SAVE.shs[d.shu]=l+1;save();saveRun()}}
 if(d.race&&(d.race==='human'||SAVE.races.includes(d.race))){SAVE.race=d.race;save();stats()}
 render()}
$('menu').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled)menuAct(b.dataset,b.id)});
/* ---------- admin panel: a camp tab behind a password. Only a fingerprint of the password is kept here, never the password itself.
   It keeps ordinary players out and no more: anyone who edits this file or opens the browser console can get past it.
   Unlocked, it gives skill points, equipment and races, and jumps to any island. It is locked again on every page load ---------- */
let ADM=false,admM='';
const ADMH='234955fa97b8f0df',ADMSP=[10,50,250],admHas=(o,k)=>Object.keys(o).includes(k),
 admB=(a,t,on)=>'<button data-adm="'+a+'"'+(on?' class="on"':'')+'>'+t+'</button>',admO=(a,t,own)=>admB(a,(own?'&#10003; ':'')+t,own);
function renderAdm(){
 $('ad-lock').hidden=ADM;$('ad-msg').textContent=admM;
 if(!ADM){$('adl').innerHTML='';return}
 const play=mode==='play',grp=(t,b)=>'<p class="info"><b>'+t+'</b></p><div class="bt">'+b+'</div>';
 let h='<h3>Skill points</h3>'+(play?'<p class="info">You have '+P.sp+' now.</p><div class="bt">'+ADMSP.map(n=>admB('sp:'+n,'+'+n+' skill points')).join('')+'</div>':'<p class="info">Skill points belong to a run. Start or continue a run, then open the camp again.</p>');
 h+='<h3>Items</h3><p class="info">A tick marks what this save already owns. Apart from a first shield, new items are not put on for you: equip them on the Inventory tab.</p><div class="bt">'+admB('all','Give everything')+admB('max','Max every level')+'</div>';
 h+=grp('Weapons',[1,2,3,4,5].map(w=>admO('wp:'+w,WP[w].n,forged(w))).join(''));
 h+=grp('Shields',Object.keys(SH).map(k=>admO('sh:'+k,SH[k].n,SAVE.shs[k]>0)).join(''));
 h+=grp('Armor',Object.keys(AR).map(k=>admO('ar:'+k,AR[k].n,!!SAVE.ar[k])).join(''));
 h+=grp('Perks',Object.keys(PK).map(k=>admO('pk:'+k,PK[k].n,SAVE.perks.includes(k))).join(''));
 h+=grp('Relics',Object.keys(RL).map(k=>admO('rl:'+k,RL[k].n,SAVE.relics.includes(k))).join(''));
 h+=grp('Forge materials: '+(SAVE.mat.iron|0)+' iron, '+(SAVE.mat.wood|0)+' wood',admB('mat:iron','+50 iron')+admB('mat:wood','+50 wood'));
 h+='<h3>Races</h3><p class="info">Unlocks a race for this save. Choose it on the Race tab.</p><div class="bt">'+admB('rc:all','Unlock all races')+Object.keys(RC).filter(k=>k!=='human').map(k=>admO('rc:'+k,RC[k].n,SAVE.races.includes(k))).join('')+'</div>';
 h+='<h3>Teleport</h3><p class="info">'+(play?'Jumps':'Continues your saved run, or starts a new one, and jumps')+' straight to an island, with full health. The island you leave is not finished for you.</p><div class="bt">'+STN.map((n,s)=>admB('tp:'+s,(s+1)+' &middot; '+n+(MINI[s]?' (mini boss)':''),play&&CUR.s===s)).join('')+admB('tp:'+NS,'Castle &middot; Count Carmine',play&&CUR.s===NS)+'</div>';
 h+='<h3>Lock</h3><div class="bt">'+admB('lock','Lock the admin panel')+'</div>';
 $('adl').innerHTML=h}
/* one admin button. Returns true when it left the camp (a teleport), so the caller does not redraw the menu */
function admAct(a){
 if(a==='unlock'){const el=$('ad-pw'),v=String(el.value||'');el.value='';ADM=pwHash(v,'cc-admin')===ADMH;admM=ADM?'':'That password is not right.';if(ADM&&el.blur)el.blur();return false}
 if(!ADM)return false;
 const i=a.indexOf(':'),c=i<0?a:a.slice(0,i),k=i<0?'':a.slice(i+1);admM='';
 if(c==='lock'){ADM=false;return false}
 if(c==='tp')return /^\d{1,2}$/.test(k)&&admGo(+k);
 if(c==='sp'){const n=+k;
  /* the points are also written into the checkpoint of this island, so they are still there after "quit and continue" in the middle of a fight */
  if(mode==='play'&&ADMSP.includes(n)){P.sp=clamp(P.sp+n,0,99999);if(CKA&&CKA.p)CKA.p.sp=clamp((CKA.p.sp|0)+n,0,99999);saveRun();admM='Added '+n+' skill points.'}
  return false}
 if(c==='mat'){if(k==='iron'||k==='wood'){SAVE.mat[k]=clamp((SAVE.mat[k]|0)+50,0,9999);save()}return false}
 /* unlocks go through mergeSave, the same road a save code takes: it only ever adds, and leaves the loadout alone */
 let b=null;
 if(c==='all')b={perks:Object.keys(PK),relics:Object.keys(RL),ar:{},shs:{},wf:{1:1,2:1,3:1,4:1,5:1}},Object.keys(AR).forEach(q=>{b.ar[q]=1}),Object.keys(SH).forEach(q=>{b.shs[q]=1});
 else if(c==='max'){b={pl:{},shs:{},al:{}};SAVE.perks.forEach(q=>{b.pl[q]=5});Object.keys(SH).forEach(q=>{if(SAVE.shs[q]>0)b.shs[q]=5});Object.keys(AR).forEach(q=>{if(SAVE.ar[q])b.al[q]=ARUP})}
 else if(c==='pk'&&admHas(PK,k))b={perks:[k]};
 else if(c==='rl'&&admHas(RL,k))b={relics:[k]};
 else if(c==='ar'&&admHas(AR,k))b={ar:{[k]:1}};
 else if(c==='sh'&&admHas(SH,k))b={shs:{[k]:1}};
 else if(c==='wp'&&/^[1-5]$/.test(k))b={wf:{[k]:1}};
 else if(c==='rc'&&(k==='all'||(k!=='human'&&admHas(RC,k))))b={races:k==='all'?Object.keys(RC):[k]};
 /* like a shield found in a chest, a first shield is put on at once: loading the save would do the same */
 if(b){const had=Object.keys(SH).some(q=>SAVE.shs[q]);mergeSave(b);if(!had&&!SAVE.she)SAVE.she=Object.keys(SH).find(q=>SAVE.shs[q])||'';save();stats()}
 return false}
/* teleport: island s of this run (0 is the first island, NS the castle). From the title screen the saved run is continued first, or a new one begun */
function admGo(s){
 s=clamp(s|0,0,NS);
 if(mode==='title'){closeMenu();if(RUN)resumeRun();else startPlay()}
 else if(mode==='play'){pending=false;NEXT=null;closeMenu()}
 if(mode!=='play')return false;
 fx=[];P.hp=P.mh;P.st=P.ms;setupStage(s,routeOpts(s)[0]);return true}
$('ad-pw').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();menuAct({adm:'unlock'},'')}});

/* ================= HUD ================= */
function hbar(x,y,w,h,v,c0,c1){
 g.fillStyle='rgba(8,4,16,.75)';rr(x-1,y-1,w+2,h+2,(h+2)/2);g.fill();
 v=clamp(v,0,1);if(v>0){g.fillStyle=lg(0,y,0,y+h,c0,c1);rr(x,y,Math.max(h,w*v),h,h/2);g.fill();g.fillStyle='rgba(255,255,255,.28)';rr(x+2,y+1,Math.max(1,w*v-4),h*.35,h*.2);g.fill()}}
function box(x,y,w,h){g.fillStyle='rgba(18,10,34,.78)';rr(x,y,w,h,8);g.fill();g.strokeStyle='rgba(255,210,74,.45)';g.lineWidth=1.2;g.stroke()}
function hud(k){
 if(k===0){
 const thr=SAVE.she==='thr'&&shOwn('thr')&&(P.w<2||fists()),rows=thr?7:6;
 box(8,8,244,34+rows*17);
 g.font='bold 11px '+FB;g.textAlign='left';
 const lbl=(t,y)=>{g.fillStyle='#ffffff';g.fillText(t,16,y)};
 lbl('Health',23);hbar(84,14,160,11,P.hp/P.mh,'#ff7a90','#d1103a');
 lbl('Stamina',40);hbar(84,32,160,9,P.st/P.ms,P.st<20?'#ffb36b':'#ffe98a',P.st<20?'#ff7a2a':'#f0b400');
 if(P.w===4){lbl('Daggers '+P.dg+'/2',57);hbar(84,49,160,8,P.dg/2,'#e0c0ff','#9a5fd0')}
 else{lbl(P.w===5&&P.vamp?'Orbs (Q)':'Knife (Q)',57);hbar(84,49,160,8,P.w===5&&P.vamp?1-P.kt/(P.ktM||P.kd):1-clamp((P.ktk||0)/(P.ktkM||P.kd+4),0,1),'#e8f0ff','#9fb4e0')}
 lbl((WP[P.w].hb||WP[P.w].ab)+' (G)',74);hbar(108,66,136,8,fists()?0:1-P.cds[P.w]/(P.cdt[P.w]||WP[P.w].cd*P.cdm),'#ffd09a','#ff8a2a');
 if(P.cds[P.w]>.05){g.font='bold 9px '+FB;g.textAlign='right';g.fillStyle='#ffffff';g.fillText(Math.ceil(P.cds[P.w])+'s',241,73.5);g.textAlign='left';g.font='bold 11px '+FB}
 lbl('Dash (C)',91);hbar(84,83,160,8,1-P.dcd/P.dcdM,'#cfe8ff','#5aa8e8');
 {const rv=P.w===5&&P.vamp;lbl(P.w===3?'Sky shot (R)':rv?'Jump smash (R)':'Air smash (R)',108);hbar(108,100,136,8,1-clamp((P.acd||0)/ACD,0,1),'#d8f5c8','#5fbf4a')}
 let ty=125;
 if(thr){lbl('Shield (X)',125);hbar(84,117,160,8,P.shOut?0:1-clamp((P.shcd||0)/SHCD,0,1),'#bfe0ff','#3a6ad0');ty=142}
 const sh=shK()||(P.shOut?'thr':'');
 g.fillStyle='#ffd24a';g.fillText((fists()?'Fists':WP[P.w].n)+(sh?' + '+SH[sh].n:'')+'   SP '+P.sp,16,ty);
 const nb=Object.values(P.bo).reduce((a,b)=>a+b,0),tags=(SAVE.race!=='human'?[RC[SAVE.race].n]:[]).concat(P.pk.map(k=>PK[k].n),nb?['Boons '+nb]:[]);if(tags.length){g.fillStyle='#d8c8ff';g.font='10px '+FB;g.fillText(tags.join(' + '),16,ty+13)}
 }else if(k===1){   /* top right: boss bar, mini boss bar or stage label */
 const M=B?null:enemies.find(e=>e.mini&&!e.dead);
 if(B||M){const o=B||M,nm=B?'Count Carmine, the Velvet Vampire':EN[M.t].nm,np=B?3:MB[M.t].ph,v=clamp(o.hp/o.mh,0,1);
  lagHp=Math.max(v,lagHp-HDT*.25);
  box(W-448,8,440,50);g.textAlign='left';g.font='700 14px '+FD;g.fillStyle='#ffffff';g.fillText(nm,W-438,26);
  g.textAlign='right';g.font='bold 11px '+FB;g.fillStyle='#ffd24a';g.fillText(B?['The Duel','Blood Shield','Eclipse'][B.ph-1]:'Phase '+M.ph+' of '+np,W-18,25);
  const bx=W-438,bw=420;g.fillStyle='rgba(8,4,16,.8)';rr(bx-1,33,bw+2,14,7);g.fill();
  if(lagHp>0){g.fillStyle='#ffffff';rr(bx,34,Math.max(12,bw*lagHp),12,6);g.fill()}
  if(v>0){g.fillStyle=lg(0,34,0,46,B?'#ff5d7a':'#ffb060',B?'#a00c2c':'#c8501a');rr(bx,34,Math.max(12,bw*v),12,6);g.fill();g.fillStyle='rgba(255,255,255,.25)';rr(bx+3,35,Math.max(1,bw*v-6),4,2);g.fill()}
  g.fillStyle='#120a22';for(let i=1;i<np;i++)g.fillRect(bx+bw*i/np-1,33,2,14)}
 else{const l3=[CUR.kind==='elite'?'Elite island':'',CUR.haz&&!cleared?'Hazard: '+CUR.haz:'',DIFF?DIFN[DIFF]+' mode':'',TIER?'Peril '+TIER:''].filter(Boolean).join('  ·  ');
  box(W-308,8,300,l3?61:46);g.textAlign='right';g.fillStyle='#ffffff';g.font='700 14px '+FD;g.fillText((wv>NS+1?'Endless isle '+depth():'Isle '+wv+' of '+(NS+1))+'  ·  '+CUR.name,W-18,27,284);
  g.font='11px '+FB;g.fillStyle='#ffd24a';g.fillText(goalLine(),W-18,44,284);
  if(l3){g.fillStyle='#d8c8ff';g.font='10px '+FB;g.fillText(l3,W-18,58,284)}}
 }else if(k===2){   /* weapon bar */
 if(mode==='play'){const cw=carried(),x0=W/2-78;cw.forEach((i,n)=>{const x=x0+n*38,on=P.w===i;g.fillStyle=on?'rgba(90,58,26,.9)':'rgba(18,10,34,.7)';rr(x,H-40,34,32,6);g.fill();g.strokeStyle=on?'#ffd24a':'rgba(255,255,255,.25)';g.lineWidth=on?2:1;g.stroke();
   g.save();g.translate(x+17,H-22);g.rotate(-.6);g.scale(.36,.36);weapon2(i===3?0:-22,0,0,i,0,2);g.restore();
   g.fillStyle=on?'#ffd24a':'#c8c0d8';g.font='bold 9px '+FB;g.textAlign='left';g.fillText(''+(n+1),x+3,H-31);
   const en=(P.en&&P.en[i])|0;if(en){g.fillStyle='#8fdcff';g.textAlign='right';g.fillText('+'+en*10+'%',x+32,H-11)}});
  /* materials for the forge */
  g.fillStyle='rgba(18,10,34,.7)';rr(x0+82,H-40,76,32,6);g.fill();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;g.stroke();matIcon('iron',x0+95,H-27,.7);matIcon('wood',x0+95,H-12,.62);
  g.fillStyle='#ffffff';g.font='bold 10px '+FB;g.textAlign='left';g.fillText('Iron '+SAVE.mat.iron,x0+106,H-27);g.fillText('Wood '+SAVE.mat.wood,x0+106,H-13)}
 }else if(k===3){g.font='bold 10px '+FB;g.textAlign='left';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=2.5;g.fillStyle=FPS>=200?'#7dff9b':'#ffffff';const ft=FPS+' fps';g.strokeText(ft,6,H-7);g.fillText(ft,6,H-7)}
 else if(k===4){g.globalAlpha=Math.min(1,msg.l/.4);g.textAlign='center';g.font='700 17px '+FD;const tw=g.measureText(msg.t).width+36;
  g.fillStyle='rgba(18,10,34,.82)';rr(W/2-tw/2,152,tw,32,16);g.fill();g.strokeStyle='rgba(255,210,74,.6)';g.lineWidth=1.2;g.stroke();g.fillStyle='#ffffff';g.fillText(msg.t,W/2,174);g.globalAlpha=1}
 else if(k===5){g.globalAlpha=Math.min(1,svT);g.font='bold 11px '+FB;g.textAlign='right';g.strokeStyle='#000000';g.lineWidth=3;g.fillStyle='#7dff9b';g.strokeText('Game saved',W-12,H-12);g.fillText('Game saved',W-12,H-12);g.globalAlpha=1}}
/* ---------- the title scene: the hero faces the Count under a blood moon, and the game's name is written across the sky ---------- */
let TB=null,TLC=null;
function titleSky(){
 halo(668,200,170,'#ff2d55',.32+.04*Math.sin(T*1.1));
 g.fillStyle=radg(650,182,4,78,'#fff0e2','#ffb0a8','#e8506a');circ(668,200,64);g.fill();
 g.fillStyle='rgba(170,30,60,.22)';circ(646,180,11);g.fill();circ(692,220,15);g.fill();circ(680,170,6);g.fill();circ(654,226,7);g.fill();
 for(let i=0;i<6;i++){const sp=34+i*9,x=((T*sp+i*173)%(W+140))-70,y=150+(i*37)%120+Math.sin(T*1.3+i*2)*12,s=.55+.09*(i%3);g.save();g.translate(x,y);g.scale(s,s);dBat({a:T*34+i*2,hf:0});g.restore()}}
function titleCount(){
 if(!TB)TB={x:690,y:G-58,base:G-34,hp:1,mh:1,ph:1,s:'idle',t:1,f:-1,guard:0,sb:0,combo:0,kind:'',stuck:0,sc:1,last:'',hf:0};
 TB.y=G-60+Math.sin(T*1.7)*5;
 const sv=B;B=TB;g.save();g.translate(TB.x,G);g.scale(1.22,1.22);g.translate(-TB.x,-G);try{drawB()}finally{B=sv}g.restore()}
function spaced(t,x,y,sp){const ch=Array.from(t),ws=ch.map(c=>g.measureText(c).width),w=ws.reduce((p,c)=>p+c,0)+sp*(ch.length-1),al=g.textAlign;let cx=x-w/2;g.textAlign='left';ch.forEach((c,i)=>{g.fillText(c,cx,y);cx+=ws[i]+sp});g.textAlign=al;return w}
function drawTitle(){
 g.fillStyle=lg(0,0,0,176,'rgba(10,4,22,.88)','rgba(10,4,22,.55)','rgba(10,4,22,0)');g.fillRect(0,0,W,176);
 g.fillStyle=lg(0,0,430,0,'rgba(10,4,22,.8)','rgba(10,4,22,.5)','rgba(10,4,22,0)');g.fillRect(0,0,430,H);
 g.fillStyle=lg(0,H-56,0,H,'rgba(10,4,22,0)','rgba(10,4,22,.82)');g.fillRect(0,H-56,W,56);
 const NM='COUNT CARMINE',cx=W/2,by=78;
 halo(cx,by-22,340,'#ff2d55',.15+.04*Math.sin(T*1.4));
 g.textAlign='center';g.lineJoin='round';g.font='900 62px '+FD;
 g.fillStyle='#5a0a20';g.fillText(NM,cx,by+5);
 g.strokeStyle='#1a0610';g.lineWidth=7;g.strokeText(NM,cx,by);
 g.fillStyle=lg(0,by-48,0,by+4,'#fff6c8','#ffd24a','#c8862a','#ffdf7a');g.fillText(NM,cx,by);
 /* a band of light sweeps across the letters now and then */
 const u=(T*.24)%1.6;
 if(u<1){if(!TLC||TLC.s!==S){const p=mkCv(740,88);TLC={s:S,c:p[0],x:p[1]}}
  onto(TLC.x,()=>{g.globalCompositeOperation='source-over';g.clearRect(0,0,740,88);g.textAlign='center';g.font='900 62px '+FD;g.fillStyle='#ffffff';g.fillText(NM,370,68);g.globalCompositeOperation='source-in';const sx=-140+u*1020;g.fillStyle=lg(sx-90,0,sx+90,34,'rgba(255,255,255,0)','rgba(255,255,255,.85)','rgba(255,255,255,0)');g.fillRect(0,0,740,88);g.globalCompositeOperation='source-over'});
  g.globalCompositeOperation='lighter';blit(TLC.c,cx-370,by-68);g.globalCompositeOperation='source-over'}
 g.font='700 17px '+FD;g.fillStyle='#1a0610';spaced('THE VELVET DUEL',cx+1,by+33,7);g.fillStyle='#ffe9b8';const sw=spaced('THE VELVET DUEL',cx,by+32,7);
 for(const d of [-1,1]){const x0=cx+d*(sw/2+16),x1=cx+d*(sw/2+118);g.strokeStyle=lg(x0,0,x1,0,'rgba(255,210,74,.95)','rgba(255,210,74,.15)');g.lineWidth=1.4;g.beginPath();g.moveTo(x0,by+26);g.lineTo(x1,by+26);g.stroke();
  g.fillStyle='#ffd24a';g.beginPath();g.moveTo(x0-d*1,by+21.5);g.lineTo(x0+d*5,by+26);g.lineTo(x0-d*1,by+30.5);g.lineTo(x0-d*7,by+26);g.closePath();g.fill()}
 g.textAlign='right';g.font='500 11px '+FD;g.fillStyle='rgba(255,233,184,.6)';g.fillText('v'+VERSION,W-12,H-12);
 g.textAlign='left'}
/* ---------- the main menu (DOM, over the title scene): play, camp, the four saves and their passwords ---------- */
let TS={view:'menu',act:'',n:0,msg:'',ask:0,foc:0},fsOn=false,fsNo=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HOWTX=$('helptx').innerHTML||'',PWNOTE='Use a password you do not use anywhere else. It is a simple game lock, not real security, and a forgotten password cannot be recovered: that save then stays locked.';
const titleSig=()=>[mode,menuOpen,LOCKED,SLOT,TS.view,TS.act,TS.n,TS.msg,TS.ask,RUN?RUN.t:0,fsOn,fsNo,CL.state,SAVE.tier|0,TIER,DIFF,SAVE.t].join('|');
const tBtn=(a,label,sub,cls)=>'<button data-t="'+a+'"'+(cls?' class="'+cls+'"':'')+'>'+label+(sub?'<small>'+sub+'</small>':'')+'</button>';
const pwIn=(id,ph,nw)=>'<input id="'+id+'" type="password" autocomplete="'+(nw?'new-password':'off')+'" maxlength="40" placeholder="'+ph+'" aria-label="'+ph+'">';
function slotForm(n,lk){const a=TS.act,pw=lk?pwIn('t-pw','Password of this save'):'',no='<button data-sgo="0">Cancel</button>';
 if(a==='open')return'<div class="bt">'+pw+'<button data-sgo="1" class="go">Open</button>'+no+'</div>';
 if(a==='rename')return'<div class="bt">'+pw+'<input id="t-name" type="text" maxlength="18" autocomplete="off" placeholder="New name" aria-label="New name"><button data-sgo="1" class="go">Rename</button>'+no+'</div>';
 if(a==='pw')return'<div class="bt">'+pw+pwIn('t-pw2',lk?'New password (leave empty to remove it)':'New password',1)+'<button data-sgo="1" class="go">'+(lk?'Change':'Set password')+'</button>'+no+'</div>';
 return'<p class="twarn">Delete this save for good? Its unlocks, equipment and run are lost'+(CL.file?' (a copy of its save file is kept in the "old" folder)':CL.db?', on every device you play on':'')+'.</p><div class="bt">'+pw+'<button data-sgo="1" class="danger">Yes, delete it</button>'+no+'</div>'}
function renderTitle(){
 const el=$('title'),qs=s=>el.querySelector?el.querySelector(s):null,keep={},ids=['t-pw','t-pw2','t-name'];
 if(LOCKED&&TS.view!=='saves'){TS.view='saves';TS.act=''}
 ids.forEach(k=>{const q=qs('#'+k);if(q)keep[k]=q.value});
 const ae=typeof document.activeElement==='object'&&document.activeElement?document.activeElement.id:'';
 let h='';
 if(TS.view==='menu'){const r=RUN,nm=esc(slotName(SLOT));
  h='<div id="tmain">'+(r?tBtn('cont','Continue',esc(runWhere(r)),'pri'):'')
   +tBtn('new',r?(TS.ask?'Yes, start over':'New run'):'Begin',r?(TS.ask?'The saved run will be lost for good':'Leave the saved run and start from the first island'):'Twenty-two sky islands, then the castle',r?'':'pri')
   +tBtn('camp','Camp','Equipment, skills, race, difficulty'+((SAVE.tier|0)?', Peril':''))
   +tBtn('saves','Saves',nm+' · save '+SLOT+' of 4'+(slotLocked(SLOT)?' · password set':''))
   +tBtn('how','How to play','Controls and tips')+(fsNo?'':tBtn('fs',fsOn?'Leave full screen':'Full screen',''))+'</div>'
   +'<div id="tfoot">'+nm+': '+esc(slotSum(SLOT).text)+' · playing on '+DIFN[DIFF]+(TIER?', Peril '+TIER:'')+'</div>'}
 else if(TS.view==='saves'){
  h='<div class="tpanel"><h2>Saves</h2><p>'+(LOCKED?'<b>"'+esc(slotName(SLOT))+'" is locked.</b> Type its password to open it, or pick another save. ':'')+'There are four saves. Each is a whole game of its own, with its own unlocks, equipment and run. A save can have a password, which is then needed to open, change or delete it.</p><div class="sgrid">';
  for(let n=1;n<=4;n++){const s=slotSum(n),lk=slotLocked(n),cur=n===SLOT&&!LOCKED,named=!!(SLOTS.s[n]&&SLOTS.s[n].n);
   h+='<div class="scard'+(cur?' cur':'')+'"><span class="tg">Save '+n+(cur?' · in use':'')+(lk?' · password':'')+'</span><b>'+esc(slotName(n))+'</b><small>'+esc(s.text)+'</small>';
   if(TS.act&&TS.n===n)h+=slotForm(n,lk);
   else h+='<div class="bt">'+(cur?'':'<button data-so="'+n+'" class="go">'+(s.empty&&!lk?'Start here':'Open')+'</button>')+'<button data-sr="'+n+'">Rename</button><button data-sp="'+n+'">'+(lk?'Change password':'Set password')+'</button><button data-sd="'+n+'"'+(s.empty&&!lk&&!named?' disabled':'')+'>Delete</button></div>';
   h+='</div>'}
  h+='</div><p class="tmsg" role="status">'+esc(TS.msg)+'</p><p class="sm">'+PWNOTE+'</p>'+(LOCKED?'':'<div class="bt"><button data-t="back">Back</button></div>')+'</div>'}
 else if(TS.view==='first')h='<div class="tpanel narrow"><h2>Protect this save?</h2><p>You can give "'+esc(slotName(SLOT))+'" a password. It is then asked for to open, change or delete this save. You can also set it later: here under Saves, or in the camp on the Save tab.</p><div class="bt">'+pwIn('t-pw2','Password (optional)',1)+'<button data-t="first-set" class="go">Set it and begin</button><button data-t="first-skip">Begin without a password</button><button data-t="back">Back</button></div><p class="tmsg" role="status">'+esc(TS.msg)+'</p><p class="sm">'+PWNOTE+'</p></div>';
 else if(TS.view==='diff')h='<div class="tpanel narrow"><h2>Choose a difficulty</h2><p><b>Easy:</b> foes have their usual health and damage.<br><b>Normal:</b> 4 times the damage and 2.4 times the health.<br><b>Hard:</b> 10 times the damage and 6 times the health, and foes drop 40% less iron and wood.<br><b>God:</b> 10 times the damage and the health, and foes drop 40% less iron and wood.<br>Count Carmine drops his rapier only on Hard and God.</p><div class="bt">'+DIFN.map((n,i)=>'<button data-dgo="'+i+'"'+(DIFF===i?' class="go"':'')+'>'+(i+1)+' &middot; '+n+'</button>').join('')+'<button data-t="back">Back</button></div><p class="sm">The run starts as soon as you choose. Keys: 1, 2, 3 or 4, or Enter for the highlighted one (the one you played last).</p></div>';
 else h='<div class="tpanel"><h2>How to play</h2><p class="how">'+HOWTX+'</p><div class="bt"><button data-t="back">Back</button></div></div>';
 el.innerHTML=h;
 for(const k in keep){const q=qs('#'+k);if(q)q.value=keep[k]}
 const fo=ids.includes(ae)?qs('#'+ae):(TS.foc?qs('input'):null);TS.foc=0;if(fo)try{fo.focus()}catch(e){}}
/* every new run first asks for its difficulty: the title screen's 'diff' panel. Choosing one starts the run */
function askDiff(){TS.view='diff';TS.act='';TS.ask=0;TS.msg='';TSIG=''}
function beginRun(){TS.ask=0;if(!slotLocked(SLOT)&&!slotOf(SLOT).ask){TS.view='first';TS.foc=1}else askDiff()}
/* d is the pressed button's data: t = a main action, so/sr/sp/sd = open, rename, password, delete for that save, sgo = confirm (1) or cancel (0) the form that is open */
function titleAct(d){
 if(SLEEP||mode!=='title'||menuOpen)return;
 const el=$('title'),val=(id,k)=>{if(d[k]!==undefined)return String(d[k]);const q=el.querySelector?el.querySelector('#'+id):null;return q?String(q.value||''):''},bad='That password is not right.';
 TS.msg='';
 if(d.t!==undefined){const a=d.t;
  if(a==='fs')toggleFs();
  else if(LOCKED){}
  else if(a==='cont'){if(RUN)resumeRun()}
  else if(a==='new'){if(RUN&&!TS.ask)TS.ask=1;else beginRun()}
  else if(a==='camp'){TS.ask=0;openMenu()}
  else if(a==='saves'){TS.view='saves';TS.act='';TS.ask=0}
  else if(a==='how'){TS.view='how';TS.ask=0}
  else if(a==='back'){TS.view='menu';TS.act='';TS.ask=0}
  else if(a==='first-set'){const p=val('t-pw2','pw2');if(!p){TS.msg='Type a password first, or begin without one.';TS.foc=1}else{setPw(SLOT,'',p);askDiff()}}
  else if(a==='first-skip'){const m=slotOf(SLOT);m.ask=1;m.t=Date.now();saveSlots();askDiff()}}
 else if(d.dgo!==undefined){if(TS.view==='diff'&&!LOCKED){const v=clamp(+d.dgo|0,0,DMAX);if(v!==SAVE.dsel){SAVE.dsel=v;DIFF=v;if(SAVE.t)save();else saveRaw()}TS.view='menu';startPlay()}}
 else if(d.so!==undefined){const n=+d.so;if(slotLocked(n)){TS.act='open';TS.n=n;TS.foc=1}else if(openSlot(n,'')){TS.view='menu';TS.act=''}}
 else if(d.sr!==undefined){TS.act='rename';TS.n=+d.sr;TS.foc=1}
 else if(d.sp!==undefined){TS.act='pw';TS.n=+d.sp;TS.foc=1}
 else if(d.sd!==undefined){TS.act='del';TS.n=+d.sd;TS.foc=1}
 else if(d.sgo!==undefined&&TS.act){const n=TS.n,a=TS.act,pw=val('t-pw','pw');
  if(String(d.sgo)==='0')TS.act='';
  else if(a==='open'){if(openSlot(n,pw)){TS.act='';TS.view='menu'}else{TS.msg=bad;TS.foc=1}}
  else if(a==='rename'){if(renameSlot(n,pw,val('t-name','name'))){TS.act='';TS.msg='Renamed.'}else{TS.msg=bad;TS.foc=1}}
  else if(a==='pw'){const p2=val('t-pw2','pw2');if(!slotLocked(n)&&!p2){TS.msg='Type the new password first.';TS.foc=1}else if(setPw(n,pw,p2)){TS.act='';TS.msg=p2?'Password set for "'+slotName(n)+'".':'Password removed.'}else{TS.msg=bad;TS.foc=1}}
  else if(a==='del'){if(deleteSlot(n,pw)){TS.act='';TS.msg='Save '+n+' was deleted.'}else{TS.msg=bad;TS.foc=1}}}
 TSIG=''}
$('title').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.disabled)titleAct(b.dataset)});
$('title').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.tagName==='INPUT'){e.preventDefault();titleAct(TS.view==='first'?{t:'first-set'}:{sgo:'1'})}});
/* full screen is asked for from a click; where the browser refuses, the buttons go away */
function fsBtn(){const b=$('fs');b.hidden=fsNo;b.textContent=fsOn?'Leave full screen':'Full screen'}
function toggleFs(){if(SLEEP)return;const st=$('stage');try{if(document.fullscreenElement)document.exitFullscreen();else if(st.requestFullscreen){const p=st.requestFullscreen();if(p&&p.catch)p.catch(()=>{fsNo=true;TSIG='';fsBtn()})}else fsNo=true}catch(e){fsNo=true}TSIG='';fsBtn()}
fsNo=typeof $('stage').requestFullscreen!=='function'||document.fullscreenEnabled===false;fsBtn();
$('fs').addEventListener('click',toggleFs);
if(typeof document.addEventListener==='function')document.addEventListener('fullscreenchange',()=>{fsOn=!!document.fullscreenElement;TSIG='';fsBtn();fit()});
function panel(title,lines){
 g.fillStyle='rgba(8,4,16,.5)';g.fillRect(0,0,W,H);
 g.fillStyle='rgba(18,10,34,.92)';rr(90,86,620,276,14);g.fill();g.strokeStyle='#ffd24a';g.lineWidth=2;g.stroke();g.strokeStyle='rgba(255,93,122,.6)';g.lineWidth=1;rr(96,92,608,264,10);g.stroke();
 g.textAlign='center';g.fillStyle='#ffd24a';g.font='900 36px '+FD;glow('#ff3b5c',12);g.fillText(title,W/2,140);noGlow();
 g.fillStyle='#ffffff';g.font='14px '+FB;lines.forEach((l,i)=>g.fillText(l,W/2,178+i*24))}
function drawWin(){
 if(castleCv)blit(castleCv,0,0);else{g.fillStyle='#1c1626';g.fillRect(0,0,W,H)}
 const sv=B;B=null;castleLive();B=sv;
 g.fillStyle=lg(0,G,0,H,'#5a5070','#2a2238');g.fillRect(0,G,W,H-G);g.fillStyle=lg(0,G,0,G+10,'#b01c44','#6a0f28');g.fillRect(140,G,W-280,10);
 /* hero seated on the throne */
 g.save();g.translate(400,G-44);g.lineJoin='round';g.strokeStyle=OL;g.lineWidth=1.4;
 g.fillStyle=lg(-30,-40,-6,0,'#8c1230','#d62e4f');g.beginPath();g.moveTo(-9,-36);g.lineTo(-22,6);g.lineTo(22,6);g.lineTo(9,-36);g.closePath();g.fill();g.stroke();
 g.fillStyle='#1f2e66';rr(-12,-6,24,9,3);g.fill();g.stroke();rr(-12,0,8,20,3);g.fill();g.stroke();rr(4,0,8,20,3);g.fill();g.stroke();g.fillStyle='#3a2414';rr(-13,18,11,6,2);g.fill();rr(3,18,11,6,2);g.fill();
 g.fillStyle=lg(0,-40,0,-6,'#4a7af0','#2548a8');rr(-10,-38,20,34,6);g.fill();g.stroke();g.fillStyle='#ffd24a';g.beginPath();g.moveTo(0,-30);g.lineTo(4,-24);g.lineTo(0,-18);g.lineTo(-4,-24);g.closePath();g.fill();
 g.fillStyle='#ffd7b5';circ(0,-48,9.5);g.fill();g.stroke();g.fillStyle='#1a1024';circ(-3.5,-48,1.2);g.fill();circ(3.5,-48,1.2);g.fill();g.beginPath();g.arc(0,-45,3.2,.2,PI-.2);g.stroke();
 g.fillStyle='#ffd24a';g.beginPath();g.moveTo(-9,-55);g.lineTo(-9,-64);g.lineTo(-4.5,-59);g.lineTo(0,-66);g.lineTo(4.5,-59);g.lineTo(9,-64);g.lineTo(9,-55);g.closePath();g.fill();g.stroke();g.fillStyle='#ff5d7a';circ(0,-58,1.6);g.fill();
 g.restore();
 g.save();g.translate(430,G-52);g.rotate(1.25+Math.sin(T*2)*.02);weapon2(0,0,0,P?P.w:0,0,2);g.restore();
 halo(400,G-70,220,'#ffd264',.4);
 fx.forEach(p=>{g.fillStyle=p.c;g.fillRect(p.x,p.y,p.s||4,(p.s||4)*.6)});
 box(14,60,262,268);g.textAlign='left';g.fillStyle='#ffd24a';g.font='700 15px '+FD;g.fillText('Run statistics',28,84);g.fillStyle='#ffffff';g.font='13px '+FB;
 [['Time',fmt(ST.time)],['Enemies defeated',ST.kills],['Damage dealt',Math.round(ST.dealt)],['Damage taken',Math.round(ST.taken)],['Chests opened',ST.chests],['Skill points earned',ST.sp],['Weapon',WP[P.w].n],['Perks',P.pk.length?P.pk.map(k=>PK[k].n).join(', '):'none'],['Relics',P.eq.length?P.eq.map(k=>RL[k].n).join(', '):'none']].forEach((r,i)=>g.fillText(r[0]+': '+r[1],28,110+i*24,236));
 g.textAlign='center';g.fillStyle='#ffd24a';g.font='900 40px '+FD;glow('#ff3b5c',14);g.lineWidth=5;g.strokeStyle='#1a0d2a';g.strokeText('VICTORY',W/2,108);g.fillText('VICTORY',W/2,108);noGlow();
 const pill=(t,y)=>{g.font='700 14px '+FD;const tw=g.measureText(t).width+32;g.fillStyle='rgba(18,10,34,.88)';rr(W/2-tw/2,y,tw,26,13);g.fill();g.strokeStyle='#ffd24a';g.lineWidth=1.4;g.stroke();g.fillStyle='#ffd24a';g.fillText(t,W/2,y+18)};
 let py=H-66;
 if(newRace){pill('New race unlocked: '+RC[newRace].n+'. Choose it in the camp, on the Race tab.',py);py-=32}
 if(newTier){pill('Peril '+newTier+' unlocked. Pick it in the camp on the title screen, on the Run tab.',py);py-=32}
 if(newPerk){pill('Count Carmine dropped the '+PK[newPerk].n+' perk. Equip it in the camp.',py);py-=32}
 if(newWeap)pill('Count Carmine dropped his rapier. Carry it from the Inventory in the camp.',py);else if(!SAVE.wf[5])pill('Beat Count Carmine on Hard or God and he drops his rapier.',py);
 g.fillStyle='rgba(18,10,34,.8)';g.fillRect(0,H-32,W,32);g.fillStyle='#ffffff';g.font='13px '+FB;g.fillText('The Sunlit Spires are yours.  Enter or tap: new run.  E (Attack): carry on into Endless mode.  M: main menu.',W/2,H-12)}

/* ================= frame ================= */
function drawWorld(){
 const crumb=GX0>0;if(crumb){g.save();g.beginPath();g.rect(GX0,-2000,WW+900-GX0,4000);g.clip()}
 if(decorCv)blit(decorCv,0,G-222);
 if(th.ar){brazier(46);brazier(WW-46)}
 PL.forEach(p=>{if(!(p.dead>1.5)&&p.x+p.w>cam-40&&p.x<cam+W+40){g.fillStyle='rgba(0,0,0,.12)';g.beginPath();g.ellipse(p.x+p.w/2,G+3,p.w*.45,4,0,0,TAU);g.fill()}});
 if(groundCv)blit(groundCv,-24,G-14);
 if(grassCv)drawGrass(grassCv,G,0);
 cracks.forEach(k=>{g.globalAlpha=Math.min(1,k.l);g.strokeStyle='#1c100a';g.lineWidth=k.big?4:2.6;g.lineJoin='round';const s=k.big?1.7:1;g.beginPath();
  g.moveTo(k.x,k.y);g.lineTo(k.x-22*s,k.y+7);g.lineTo(k.x-44*s,k.y+3);g.lineTo(k.x-60*s,k.y+9);g.moveTo(k.x,k.y);g.lineTo(k.x+26*s,k.y+8);g.lineTo(k.x+48*s,k.y+2);g.lineTo(k.x+66*s,k.y+8);g.moveTo(k.x,k.y);g.lineTo(k.x-6*s,k.y+12);g.moveTo(k.x-22*s,k.y+7);g.lineTo(k.x-28*s,k.y+13);g.stroke();
  if(k.big){g.fillStyle='rgba(20,10,6,.55)';g.beginPath();g.ellipse(k.x,k.y+3,34,6,0,0,TAU);g.fill()}g.globalAlpha=1});
 if(crumb){g.restore();crumbleEdge()}
 PL.forEach(p=>drawPlat(p,false));stones.forEach(p=>drawPlat(p,true));
 if(exit){const tl=CUR.tall&&gs.top,bx=tl?gs.top.x1-40:WW-64,gy=tl?gs.top.y:G;g.fillStyle='#5a3a1e';g.fillRect(bx-3,gy-58,6,58);g.fillStyle=lg(0,gy-78,0,gy-56,'#c48a4a','#8a5a2c');g.strokeStyle='#2a1608';g.lineWidth=1.4;g.beginPath();g.moveTo(bx-30,gy-78);g.lineTo(bx+22,gy-78);g.lineTo(bx+36,gy-67);g.lineTo(bx+22,gy-56);g.lineTo(bx-30,gy-56);g.closePath();g.fill();g.stroke();
  g.fillStyle='#2a1608';g.font='bold 11px '+FB;g.textAlign='center';g.fillText('NEXT ISLE',bx,gy-63);
  g.fillStyle='#7dff9b';g.strokeStyle='#0c3a1c';g.lineWidth=1.4;g.globalAlpha=.6+.4*Math.sin(T*5);const ax=bx+Math.sin(T*5)*6;g.beginPath();g.moveTo(ax-8,gy-104);g.lineTo(ax+8,gy-96);g.lineTo(ax-8,gy-88);g.closePath();g.fill();g.stroke();g.globalAlpha=1}
 runProps();drawForgeProp();
 chests.forEach(drawChest);drawMats();
 drops.forEach(d=>{g.save();g.translate(d.x,d.y-5);g.rotate(1.2);g.fillStyle='#e8f0ff';g.fillRect(0,-1.4,12,2.8);g.fillStyle='#caa24a';g.fillRect(-2,-4,2.4,8);g.fillStyle='#3a2414';g.fillRect(-8,-1.6,6,3.2);g.restore();
  halo(d.x,d.y-6,16,'#c58bff',.6+.3*Math.sin(T*6))});
 zones.forEach(drawZone);for(const b of blasts){if(b.dl>0)continue;const u=1-b.l/b.m,q=b.r*Math.min(1,.25+.95*(1-(1-u)*(1-u)));g.fillStyle='rgba('+rgbOf(b.c).join(',')+','+(.42*(1-u)).toFixed(2)+')';g.beginPath();g.ellipse(b.x,b.y,q,q*.2,0,0,TAU);g.fill()}
 ghosts.forEach(o=>{g.save();g.globalAlpha=clamp(o.dl/.45,0,1);g.translate(0,-(1-o.dl/.45)*30);drawE(o);g.restore()});
 enemies.forEach(o=>{if(!FLY[o.t]&&!o.dead)drawE(o)});
 if(B)drawB();
 drawCamp(0);
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(P.x,P.y+2,15,4,0,0,TAU);g.fill();
 drawP();
 drawCamp(1);
 if(P.hk&&P.sk0){const bw=46,bx=P.x-bw/2,by=P.y-98;g.fillStyle='rgba(8,4,16,.75)';rr(bx-1,by-1,bw+2,7,3.5);g.fill();g.fillStyle=WP[P.w].lc;rr(bx,by,Math.max(5,bw*clamp(P.hf,0,1)),5,2.5);g.fill()}
 enemies.forEach(o=>{if(FLY[o.t]&&!o.dead)drawE(o)});
 if(P.w===3&&P.lock&&foes().includes(P.lock)){const o=P.lock,s=o===B?46:24*(o.sc||1),y=cy(o);g.strokeStyle='#ff2a2a';g.lineWidth=2.6;g.globalAlpha=.7+.3*Math.sin(T*10);glow('#ff2a2a',8);
  circ(o.x,y,s+3);g.stroke();[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{g.beginPath();g.moveTo(o.x+a*(s+8),y+b*(s+8)-b*10);g.lineTo(o.x+a*(s+8),y+b*(s+8));g.lineTo(o.x+a*(s+8)-a*10,y+b*(s+8));g.stroke()});noGlow();g.globalAlpha=1}
 knives.forEach(drawKnife);
 if(P.shOut){const s=P.shOut;halo(s.x,s.y,26,'#8fdcff',.7);g.globalAlpha=.75;crescent(s.x,s.y,20,s.a-2.4,s.a,'#8fdcff',1,.28);crescent(s.x,s.y,20,s.a-2.4+PI,s.a+PI,'#dff0ff',1,.28);g.globalAlpha=1;drawShield('thr',s.x,s.y,s.a,1.1,true)}
 pw.forEach(w=>{const a=clamp(w.l/.5,0,1),d=sgn(w.vx);g.globalAlpha=a;g.fillStyle=lg(0,G-40,0,G,'#ffe0a0','#ffa040');g.beginPath();g.moveTo(w.x-18*d,G);g.quadraticCurveTo(w.x-4*d,G-44,w.x+14*d,G-30);g.quadraticCurveTo(w.x+6*d,G-14,w.x+20*d,G);g.closePath();g.fill();g.globalAlpha=a*.5;g.fillStyle='#e8c890';g.beginPath();g.ellipse(w.x-12*d,G,30,5,0,0,TAU);g.fill();g.globalAlpha=a*.55;g.fillStyle='#ffe0a0';g.beginPath();g.moveTo(w.x-34*d,G);g.quadraticCurveTo(w.x-26*d,G-24,w.x-14*d,G-16);g.quadraticCurveTo(w.x-18*d,G-8,w.x-10*d,G);g.closePath();g.fill();g.globalAlpha=1});
 eshots.forEach(drawShot);
 g.globalCompositeOperation='lighter';
 rings.forEach(r=>{const u=1-r.l/r.m;g.globalAlpha=Math.max(0,r.l/r.m);g.strokeStyle=r.c;g.lineWidth=5*(1-u)+1;g.beginPath();g.ellipse(r.x,r.y,r.R*u,r.R*u*.5,0,0,TAU);g.stroke();if(r.R>=85){g.globalAlpha*=.65;g.lineWidth=3*(1-u)+.8;g.beginPath();g.ellipse(r.x,r.y,r.R*u*.62,r.R*u*.31,0,0,TAU);g.stroke()}});
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 fx.forEach(p=>{g.globalAlpha=Math.max(0,Math.min(1,p.l*2.5));g.fillStyle=p.c;if(p.gl)g.globalCompositeOperation='lighter';
  /* the trail of a dash or a lunge is a soft body-sized glow, not a block */
  if(p.sf)g.drawImage(haloCv(p.c),p.x-p.s*.75,p.y-7,p.s*2.5,p.hh+14);else if(p.hh)g.fillRect(p.x,p.y,p.s,p.hh);else if(p.rd){g.beginPath();g.arc(p.x,p.y,(p.s||4)*.5,0,TAU);g.fill()}else g.fillRect(p.x,p.y,p.s||4,p.s||4);
  if(p.gl)g.globalCompositeOperation='source-over'});
 g.globalAlpha=1;
 drawBursts();drawStreaks();
 drawBlasts();
 bolts.forEach(b=>{g.globalAlpha=clamp(b.l/.22,0,1);g.strokeStyle='#ffffff';glow('#ffe14a',16);g.lineWidth=3;g.lineJoin='round';g.beginPath();let x=b.x+hsh(1,b.sd)*60-30;const y0=b.y0===undefined?-10:b.y0;g.moveTo(x,y0);const n=8;for(let i=1;i<=n;i++){const u=i/n;x=lerp(x,b.x,.35)+(i<n?(hsh(i,b.sd)-.5)*36:0);g.lineTo(i===n?b.x:x,y0+(b.y-y0)*u)}g.strokeStyle='#ffe14a';g.lineWidth=10;g.globalAlpha*=.35;g.stroke();g.globalAlpha/=.35;g.strokeStyle='#ffffff';g.lineWidth=3;g.stroke();halo(b.x,b.y,44,'#ffe14a',.8);g.globalAlpha=1});
 pops.forEach(p=>{const m=p.big?1:.8,u=clamp(1-p.l/m,0,1);g.globalAlpha=Math.min(1,p.l*2.5);g.fillStyle=p.c;g.strokeStyle='#000000';g.lineWidth=3;g.font='bold '+(p.big?19:14)+'px '+FB;g.textAlign='center';g.strokeText(p.t,p.x,p.y-u*34);g.fillText(p.t,p.x,p.y-u*34)});
 g.globalAlpha=1;
 if(mode==='play'&&!cut){
  const ch=chests.find(c=>!c.open&&Math.abs(P.x-c.x)<46&&Math.abs(P.y-c.y)<52);
  if(ch)prompt(ch.x,ch.y-34,'E  open');
  else if(P.dg<2){const t=allFoes().find(o=>o.stuck>0&&Math.abs(o.x-P.x)<64&&Math.abs(cy(o)-(P.y-26))<80);if(t)prompt(t.x,cy(t)-60*(t.sc||1),'E  pull dagger')}}}
let VIG=null;
/* edge darkening and the red low-health warning are painted once and copied each frame */
function vignette(){
 if(!VIG||VIG.s!==S){const mk=d=>{const p=mkCv(168,H);onto(p[1],()=>{g.fillStyle=lg(d>0?0:168,0,d>0?168:0,0,'rgba(0,0,0,.4)','rgba(0,0,0,.17)','rgba(0,0,0,.05)','rgba(0,0,0,0)');g.fillRect(0,0,168,H)});return p[0]};
  const pr=mkCv(W,H);onto(pr[1],()=>{g.fillStyle=radg(W/2,H/2,H*.35,H*.95,'rgba(255,0,30,0)','rgba(255,0,30,.6)');g.fillRect(0,0,W,H)});VIG={s:S,l:mk(1),r:mk(-1),red:pr[0]}}
 blit(VIG.l,0,0);blit(VIG.r,W-168,0)}
function drawFront(){
 if(th.amb==='rain'&&Math.sin(T*.7)>.985){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,0,W,H)}
 drawAmb();runFront();
 vignette();
 const low=P&&mode==='play'&&P.hp<P.mh*.3?.25+.15*Math.sin(T*6):0,hv=Math.max(hurtV*2,low);
 if(hv>0){g.globalAlpha=Math.min(.6,hv)/.6;blit(VIG.red,0,0);g.globalAlpha=1}
 if(flash>0){g.fillStyle='rgba(255,255,255,'+Math.min(.8,flash).toFixed(2)+')';g.fillRect(0,0,W,H)}
 if(fade>0){g.fillStyle='rgba(10,5,25,'+Math.min(1,fade).toFixed(2)+')';g.fillRect(0,0,W,H)}}
/* the HUD is redrawn 30 times a second into six small pictures (status, island or boss bar, weapons, frame rate, message, save notice); a frame only copies them */
const HUDP=[[0,0,264,156],[344,0,456,76],[316,400,252,52],[0,428,96,24],[40,148,720,40],[676,420,124,32]];
let hudC=[],hudOn=[],hudT=-1,hudS=0,HDT=0,shx=0,shy=0,shT=0;
function hudLayer(){
 if(hudS!==S){hudC=HUDP.map(r=>mkCv(r[2],r[3]));hudS=S;hudT=-1}
 if(hudT<0||T-hudT>=1/30||T<hudT){HDT=hudT<0?0:Math.min(.1,T-hudT);hudT=T;hudOn=[1,1,mode==='play',1,msg.l>0,svT>0];
  HUDP.forEach((r,i)=>{if(!hudOn[i])return;const x=hudC[i][1];x.setTransform(S,0,0,S,-r[0]*S,-r[1]*S);x.clearRect(r[0],r[1],r[2],r[3]);x.globalAlpha=1;onto(x,()=>hud(i))})}
 HUDP.forEach((r,i)=>{if(hudOn[i])g.drawImage(hudC[i][0],r[0],r[1],r[2],r[3])})}
function draw(){
 /* wiping the whole canvas first lets the browser drop any frame it has not shown yet, so drawing faster than the screen costs little */
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);
 if(dirty)buildCaches();
 if(mode==='win'){drawWin();camP=cam;return}
 if(jnOn()){jnDraw();camP=cam;return}
 g.save();
 if(shake>.5){if(T-shT>=1/60||T<shT){shT=T;shx=Math.round((rnd()-.5)*shake*S)/S;shy=Math.round((rnd()-.5)*shake*S)/S}g.translate(shx,shy)}
 drawBg();if(mode==='title')titleSky();
 g.save();g.translate(-Math.round(cam*S)/S,-Math.round(camY*S)/S);drawWorld();if(mode==='title')titleCount();g.restore();
 g.restore();
 drawFront();
 if(mode!=='title')hudLayer();
 if(cut){g.textAlign='center';g.font='11px '+FB;g.fillStyle='rgba(255,255,255,.7)';g.fillText('Enter skips',W/2,H-52)}
 if(mode==='title')drawTitle();
 if(mode==='lose')panel('Defeated',[B?'The Count bows with a flourish.':'The Sunlit Spires claim another knight.','',(wv>NS+1?'Reached endless isle '+depth():'Isle reached: '+wv+' of '+(NS+1))+'     Kills: '+ST.kills+'     Time: '+fmt(ST.time),'Perks, relics, shields and their upgrades are kept. Skills and boons start over.','','Enter or tap the screen: try again.     M or Tab: main menu']);
 camP=cam}

/* ================= simulation step and loop ================= */
function step(dt){
 ST.time+=dt;SS.time+=dt;
 if(cut){upCut(dt);return}
 if(FG){forgeStep(dt);return}
 {const cw=carried();for(let i=0;i<2;i++)if(tap(''+(i+1))&&!P.act&&!P.sk0&&cw[i]!==undefined&&P.w!==cw[i]){P.w=cw[i];P.wsw=.3;stats()}}
 upP(dt);platStep(dt);matStep(dt);
 enemies.forEach(o=>{if(!o.dead)upE(o,dt)});
 if(B)upB(dt);
 if(mode!=='play')return;
 touchFoes(dt);
 const due=[];timers=timers.filter(t=>{t.t-=dt;if(t.t<=0){due.push(t.fn);return false}return true});due.forEach(f=>f());
 enemies=enemies.filter(o=>{if(o.dead&&o.stuck>0){for(let i=0;i<o.stuck;i++)dropDagger(o.x,cy(o));o.stuck=0}
  if(o.dead&&o.loot>0){if(o.y>H){P.dg=Math.min(2,P.dg+o.loot);pops.push({x:P.x,y:P.y-66,t:'Dagger back',l:.8,c:'#c58bff'})}else for(let i=0;i<o.loot;i++)dropDagger(o.x,cy(o));o.loot=0}
  return!o.dead});
 knives=knives.filter(k=>{
  if(k.lk&&!k.lk.dead&&foes().includes(k.lk)){const sp=Math.hypot(k.vx,k.vy),ta=Math.atan2(cy(k.lk)-k.y,k.lk.x-k.x);let ca=Math.atan2(k.vy,k.vx);const d=((ta-ca+PI*3)%TAU)-PI;ca+=d*Math.min(1,dt*5);k.vx=Math.cos(ca)*sp;k.vy=Math.sin(ca)*sp}
  k.x+=k.vx*dt;k.y+=(k.vy||0)*dt;k.a+=dt*20;k.tr+=Math.hypot(k.vx,k.vy||0)*dt;
  if(k.sky){let ly=k.y>=G-2?G:0;if(!ly)for(const p of PL)if(!p.dead&&k.vy>0&&k.x>p.x-4&&k.x<p.x+p.w+4&&k.y>=p.y&&k.y-k.vy*dt<=p.y+2){ly=p.y;break}if(ly){skyBurst(k.x,ly,null);return false}}
  /* crescents of the rapier turn back at the end of their reach, strike again and are caught */
  if(k.boom!==undefined){k.boom-=dt;if(!k.back&&(k.boom<=0||k.x<14||k.x>WW-14)){k.back=1;k.vx=-k.vx;k.hit=[]}else if(k.back&&(Math.abs(k.x-P.x)<24||k.x<8||k.x>WW-8))return false}
  const out=k.x<-20||k.x>WW+20||k.y<(CUR.tall?-1500:-40)||k.y>G+4;
  if(k.dag&&(out||k.tr>560)){dropDagger(k.x,k.y);return false}
  if(out||k.tr>1500)return false;
  for(const o of foes()){
   if(k.hit.includes(o)||(o.t==='wraith'&&o.phz))continue;const big=(o.sc||1)>1;
   if(Math.abs(o.x-k.x)<18+(big?10:0)&&Math.abs(cy(o)-k.y)<28+(big?14*o.sc:0)){
    k.hit.push(o);const ok=hurtFoe(o,k.dfl===o?Math.max(k.d,(o.hp+1)/P.mul):k.d,k.k);spark(k.x,k.y,'#dfe8ff',5);if(k.sky){skyBurst(k.x,k.y,o);return false}
    if(k.dag){if(ok&&!o.dead&&o.hp>0){o.stuck=(o.stuck||0)+1;o.bl=6;o.bld=(4+P.sk.kni*.6)*o.stuck}else dropDagger(k.x,k.y);return false}
    if(!k.pierce)return false}}
  return true});
 pw=pw.filter(w=>{w.x+=w.vx*dt;w.l-=dt;if(rnd()<dt*70)debris(w.x,G,th.dirt[0],1);
  foes().forEach(o=>{if(!w.hit.includes(o)&&Math.abs(o.x-w.x)<28&&fy(o)>G-30){w.hit.push(o);if(hurtFoe(o,w.d,'Q'))stun(o,.8)}});
  return w.l>0&&w.x>0&&w.x<WW});
 eshots=eshots.filter(a=>{
  /* Blood Brand: follows the hero for fol seconds, holds still for fix seconds, then erupts as a pillar of blood from the floor to the top of the hall: no block, no parry */
  if(a.kind==='brand'){if(a.fol>0){a.fol-=dt;a.x=clamp(a.x+(P.x-a.x)*Math.min(1,dt*7),30,WW-30);if(a.fol<=0){ring(a.x,G-4,a.r*1.5,TELC.s);spark(a.x,G-8,TELC.s,10)}return true}
   if((a.fix-=dt)>0)return true;blast(a.x,a.r,TELC.s);streak(a.x,G,a.x,0,TELC.s,a.r*.6,.35);shake=Math.max(shake,12);if(Math.abs(P.x-a.x)<a.r)hurtP(a.d,a.pc);return false}
  if(a.dl>0&&a.kind==='lance'){a.dl-=dt;if(B){a.x=B.x+a.ox;a.y=B.y+a.oy}a.aim=Math.atan2(P.y-26-a.y,P.x-a.x);if(a.dl<=0){a.vx=Math.cos(a.aim)*620;a.vy=Math.sin(a.aim)*620;spark(a.x,a.y,'#ff2d55',6)}return true}
  if(a.dl>0){a.dl-=dt;a.an+=dt*4;if(B){a.x=B.x+Math.cos(a.an)*55;a.y=B.y-20+Math.sin(a.an)*35}
   if(a.dl<=0){const ox=P.x-a.x,oy=P.y-26-a.y,od=Math.hypot(ox,oy)||1;a.vx=ox/od*400;a.vy=oy/od*400}return true}
  a.vy=(a.vy||0)+(a.gy||0)*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.rot=(a.rot||0)+dt*9;
  if(a.boom!==undefined){a.boom-=dt;if(!a.back&&(a.boom<=0||a.x<12||a.x>WW-12)){a.back=1;a.vx=-a.vx*1.1}else if(a.back&&B&&Math.abs(a.x-B.x)<24)return false}
  if(MSK[a.kind]&&MSK[a.kind].up){const r=MSK[a.kind].up(a,dt);if(r!==undefined)return r}   /* mini boss shots with their own flight or hit */
  if(a.kind==='drop'){if(a.y>=G-10){zones.push({x:a.x,r:a.zr||70,t:0,m:1,d:a.d,c:a.c});return false}return true}
  if(a.kind==='boulder'&&a.y>=G-10){zones.push({x:a.x,r:75,t:0,m:1,d:a.d,c:'#c8b89a',pc:a.pc});debris(a.x,G,'#777777',10);return false}
  if(a.kind==='lance'&&a.y>=G-6){blasts.push({x:a.x,y:G,r:34,c:'#ff2d55',l:.4,m:.4,dl:0});return false}
  if(a.x<-30||a.x>WW+30||a.y>G+8||a.y<(CUR.tall?-1500:-500))return false;
  if(P.hurt>0)return true;
  if(a.kind==='wave'){if(Math.abs(a.x-P.x)<18&&P.y>G-30){if(P.blk&&P.bt<=pwin()&&smax())parryFx(a.x,G-20);else hurtP(a.d,a.pc);return false}return true}
  if(Math.abs(a.x-P.x)<14*(a.sz||1)&&Math.abs(a.y-(P.y-26))<30*(a.sz||1)){
   if(P.blk&&P.bt<=pwin()){parryFx(a.x,a.y);if(a.kind==='snipe')deflect(a);return false}
   if(P.blk){P.st=Math.max(0,P.st-(a.kind==='snipe'?35:10)*sm());spark(a.x,a.y,'#8fdcff',6);return false}
   if(ducks())return true;
   hurtP(a.d,a.pc);return false}
  return true});
 zones=zones.filter(z=>{
  if(!z.done){z.t-=dt;if(z.t<=0){z.done=1;z.fl=.3;shake=Math.max(shake,z.r>300?16:10);
    if(z.bolt){bolts.push({x:z.x,y:G,y0:Math.min(-10,P.y-460),l:.22,sd:rnd()*100});ring(z.x,G,60,'#ffe14a');spark(z.x,G-8,'#fff3a0',14);for(let i=0;i<12;i++)spark(z.x+(rnd()-.5)*z.r*1.6,G-6,'#fff3a0',1);blasts.push({x:z.x,y:G,r:z.r,c:'#ffe14a',l:.4,m:.4,dl:0});flash=Math.max(flash,.2);
     if(Math.abs(P.x-z.x)<z.r&&P.hurt<=0)hurtP(z.d);for(const o of foes())if(o!==B&&!o.mini&&Math.abs(o.x-z.x)<z.r)hurtFoe(o,22,'X')}
    else if(z.tide){if(P.y<G-36&&P.hurt<=0)hurtP(z.d,z.pc)}
    else if(z.air){airBurst(z);if(airHit(z)&&P.hurt<=0){if(P.blk&&P.bt<=pwin()&&smax())parryFx(P.x,P.y-30);else hurtP(z.d,z.pc)}}
    else{blast(z.x,z.r,z.c);
     if(P.y>G-36&&Math.abs(P.x-z.x)<z.r&&P.hurt<=0){if(P.blk&&P.bt<=pwin()&&smax())parryFx(P.x,P.y-30);else hurtP(z.d,z.pc)}}}}
  else z.fl-=dt;
  return!z.done||z.fl>0});
 chests.forEach(c=>{land(c,dt);if(c.open)c.open+=dt});
 drops=drops.filter(d=>{land(d,dt);if(P.dg<2&&Math.abs(P.x-d.x)<26&&Math.abs(P.y-d.y)<44){P.dg++;spark(d.x,d.y-6,'#c58bff',8);pops.push({x:P.x,y:P.y-66,t:'Dagger back',l:.8,c:'#c58bff'});return false}return true});
 PL.forEach(p=>{if(p.dead>0){p.dead-=dt;if(p.dead<=0)p.dead=0}if(p.warn>0)p.warn-=dt});
 const lt=later;later=[];lt.forEach(f=>f());
 if(mode!=='play')return;
 hazStep(dt);evStep(dt);goalStep(dt);
 if(mode==='play')exitStep()}
fit();if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(cv);else addEventListener('resize',fit);
init();preview();cloudInit();
/* ---------- frame pacing: follow the screen, or run flat out (up to 250 frames a second) while you play ---------- */
let DEV={fps:'',q:'auto'};
try{const d=JSON.parse(localStorage.getItem('cc_dev')||'null');if(d&&typeof d==='object'){if(d.fps==='fast'||d.fps==='screen')DEV.fps=d.fps;if(d.q==='auto'||d.q==='full')DEV.q=d.q}}catch(e){}
if(!DEV.fps)DEV.fps=typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches?'screen':'fast';
function saveDev(){try{localStorage.setItem('cc_dev',JSON.stringify(DEV))}catch(e){}}
const FMIN=1000/250,MC=typeof MessageChannel==='function'&&typeof performance==='object'&&typeof document.visibilityState==='string'?new MessageChannel():null;
let last=0,FPS=0,fpsN=0,fpsT0=0,lowN=0,lastF=0,mcOn=false,rafOn=false;
const fastOK=()=>!!MC&&DEV.fps==='fast'&&!window.__noFast&&mode==='play'&&!menuOpen&&document.visibilityState==='visible';
function frame(ts){
 const dt=Math.min(.033,Math.max(0,(ts-last)/1000)||0);last=ts;T+=dt;DT=dt;
 fpsN++;if(ts-fpsT0>=500||ts<fpsT0){FPS=Math.round(fpsN*1000/Math.max(1,ts-fpsT0));fpsN=0;fpsT0=ts;
  /* sharpness gives way to speed: if 200 frames a second cannot be held for a second, draw a step less sharp (two steps if far short) */
  if(fastOK()&&DEV.q==='auto'&&S>1&&FPS<200&&hst<=0){if(++lowN>=2){lowN=0;SCAP=Math.max(1,S-(FPS<150?.5:.25));fit()}}
  /* following the screen: only a picture that cannot even hold 45 a second for three seconds is drawn less sharp */
  else if(!fastOK()&&mode==='play'&&!menuOpen&&DEV.q==='auto'&&S>1.5&&FPS>0&&FPS<45&&hst<=0){if(++lowN>=6){lowN=0;SCAP=Math.max(1.5,S-.5);fit()}}else lowN=0}
 if(campBusy()){CAMPA.t+=dt;P.f=CAMPA.t<.44?-CAMPA.f:CAMPA.f;P.lt=CAMPA.t>.5?.12:0;P.mv=false;
  if(CAMPA.t>=CAMPD||tap('tab')||tap('i')||tap('enter')||tap('e')){CAMPA.t=CAMPD;P.f=CAMPA.f;showMenu()}}
 else if(mode==='title'){
  if(menuOpen){if(tap('tab'))toggleMenu();else if(tap('i'))toggleMenu('inv')}
  else if(!LOCKED&&TS.view==='menu'){if(tap('tab'))openMenu();else if(tap('i'))openMenu('inv');else if(tap('n'))titleAct({t:'new'});else if(tap('enter')||tap('e'))titleAct({t:RUN?'cont':'new'})}
  else if(!LOCKED&&TS.view==='diff'){if(tap('1'))titleAct({dgo:0});else if(tap('2'))titleAct({dgo:1});else if(tap('3'))titleAct({dgo:2});else if(tap('4'))titleAct({dgo:3});else if(tap('enter')||tap('e'))titleAct({dgo:DIFF});else if(tap('tab')){TS.view='menu';TSIG=''}D.n=D.i=0}
  else{if(!LOCKED&&tap('tab')){TS.view='menu';TS.act='';TS.msg='';TSIG=''}
   /* a key pressed while a panel is open must not fire later, when the main menu is back */
   D.enter=D.e=D.n=D.i=D.tab=0}}
 else if(mode==='play'){
  if(!cut&&!FG){if(tap('tab'))toggleMenu();else if(tap('i'))toggleMenu('inv')}
  if(menuOpen&&pending&&mtab==='next')for(let i=1;i<=3;i++)if(tap(''+i)){if(BOFF&&!BOFF.done){pickBoon(BOFF.ids[i-1]);render()}else pickRoute(i-1);break}
  if(!menuOpen){if(hst>0)hst-=dt;else step(dt);msg.l-=dt}}
 else{if(mode==='win'&&rnd()<dt*30)fx.push({x:rnd()*W,y:-5,vx:(rnd()-.5)*60,vy:60+rnd()*60,l:4,c:['#ffd24a','#ff4d6d','#6fd0ff','#7dff9b'][Math.floor(rnd()*4)],s:6,nog:1});
  if(tap('enter')){toTitle();askDiff()}else if(mode==='win'&&tap('e'))startEndless();else if(tap('m')||tap('tab'))toTitle()}
 if(mode!==lastMode){if(mode==='lose')runOver(false);else if(mode==='win')runOver(true);
  /* a key pressed during the fight must not act on the victory or defeat screen that just came up */
  if(mode==='lose'||mode==='win')for(const k in D)D[k]=0;lastMode=mode}
 if(svT>0)svT-=dt;autoStep(dt);
 {const tv=mode==='title'&&!menuOpen,te=$('title');if(te.hidden!==!tv)te.hidden=!tv;if(tv){const sig=titleSig();if(sig!==TSIG){TSIG=sig;renderTitle()}}}
 const tc=cut?(th.castle?0:clamp(P.x-W/2,-520,WW-W+520)):clamp(P.x-W/2,0,Math.max(0,WW-W));
 cam+=(tc-cam)*Math.min(1,dt*8);camY+=((CUR.tall&&mode==='play'?Math.min(0,P.y-270):0)-camY)*Math.min(1,dt*6);
 for(let i=fx.length-1;i>=0;i--){const p=fx[i];p.l-=dt;if(p.l<=0){fx.splice(i,1);continue}if(!p.nog)p.vy+=600*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
 ghosts=ghosts.filter(o=>(o.dl-=dt)>0);bursts=bursts.filter(b=>(b.l-=dt)>0);pops=pops.filter(p=>(p.l-=dt)>0);cracks=cracks.filter(k=>(k.l-=dt)>0);rings=rings.filter(r=>(r.l-=dt)>0);bolts=bolts.filter(b=>(b.l-=dt)>0);fxStep(dt);
 shake*=Math.pow(.85,dt*60);flash=Math.max(0,flash-dt*1.8);hurtV=Math.max(0,hurtV-dt);fade=Math.max(0,fade-dt*1.6);
 draw();
 for(const k in D)if(D[k]>0)D[k]-=dt}
function sched(){if(SLEEP)return;if(fastOK()){if(!mcOn){mcOn=true;MC.port2.postMessage(0)}}else if(!rafOn){rafOn=true;requestAnimationFrame(rafTick)}}
function rafTick(ts){rafOn=false;if(!fastOK())frame(ts);sched()}
if(MC)MC.port1.onmessage=()=>{mcOn=false;if(fastOK()){const now=performance.now();if(now-lastF>=FMIN-.06){lastF=now;frame(now)}}sched()};
if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',sched);
sched();
