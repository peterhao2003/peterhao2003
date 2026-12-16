delete FIN[1];delete FIN[3];
/* p-scenes film: the hero's finisher on a boss. Options (window.__o): b boss type or 'count'; w weapon (0 sword); side -1 hero left of the boss, 1 right;
   bx the boss's x; th theme (minis); race; arm 1 = all armour worn; t0 seconds to skip; len seconds; ev seconds between pictures; zw zoom width (0 = whole screen);
   zx,zy zoom centre on screen; air 1 = the hero is in the air at the blow */
const O=Object.assign({sz:400,b:'golem',w:0,side:-1,bx:560,th:'',race:'human',arm:0,t0:0,len:3.6,ev:.2,zw:0,zx:400,zy:250,air:0,cols:4},window.__o||{});
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;
SAVE.race=O.race;if(O.arm){for(const k in AR){SAVE.ar[k]=1}SAVE.aw=Object.keys(AR)}save();startPlay();cut=null;
let o;
if(O.b==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=O.bx;B.y=G-34;B.ph=3;B.guard=0;o=B}
else{const s=+Object.keys(MINI).find(k=>MINI[k]===O.b);const d=Object.assign({},routeOpts(s)[0]);if(O.th)d.th=O.th;setupStage(s,d);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=O.bx<0?WW+O.bx:O.bx;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0}
let BX=O.bx<0?WW+O.bx:O.bx;const PQ=O.plat?PL.filter(q=>!q.dead&&q.y<G-20).sort((a,b)=>b.y-a.y)[0]:null;if(PQ){BX=O.side<0?PQ.x+14:PQ.x+PQ.w-14;o.x=BX;o.y=PQ.y}P.x=clamp(BX+O.side*80,20,WW-20);P.y=O.air?G-60:G;P.on=!O.air;P.vy=0;P.f=-O.side;SAVE.wf[O.w]=1;P.w=O.w;stats();fade=0;eshots=[];zones=[];
FILM.play(.6,()=>{o.tm=9;if(o!==B){o.s='idle';if(O.by){o.y=G-O.by;o.vy=0}if(PQ){o.x=BX;o.y=PQ.y;o.vy=0}}else{B.s='idle';B.t=9}if(O.air){P.y=G-60;P.vy=0;P.on=false}});
window.__noCamp=0;o.hp=1;hurtFoe(o,999,'H');
if(!SCN)FILM.grab('NO SCENE '+scErr);
if(O.t0)FILM.play(O.t0);
FILM.size(O.sz);if(O.zw)FILM.zoom(O.zx,O.zy,O.zw);
FILM.shoot(O.len,O.ev,O.b+' w'+O.w+(O.th?' '+O.th:''));
FILM.done(O.cols);
