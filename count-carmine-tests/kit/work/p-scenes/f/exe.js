/* p-scenes film: a boss executes the hero. Options (window.__o): b 'count' or a mini type; hx the hero's x (negative: from the right wall); bx the boss's x
   (negative: from the right wall); f the hero's facing; air 1 = the hero dies in the air; race; arm 1 = all armour; w weapon; t0 skip; len; ev; zw/zx/zy zoom */
const O=Object.assign({b:'count',sz:400,hx:470,bx:560,f:1,air:0,race:'human',arm:0,w:0,t0:0,len:5,ev:.25,zw:0,zx:400,zy:250,cols:4,th:''},window.__o||{});
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;
SAVE.race=O.race;if(O.arm){for(const k in AR){SAVE.ar[k]=1}SAVE.aw=Object.keys(AR).filter(k=>k!=='helm')}save();startPlay();cut=null;
let o;
if(O.b==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=O.bx<0?WW+O.bx:O.bx;B.y=G-34;if(O.ph)B.ph=O.ph;o=B}
else{const s=+Object.keys(MINI).find(k=>MINI[k]===O.b);const d=Object.assign({},routeOpts(s)[0]);if(O.th)d.th=O.th;setupStage(s,d);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=O.bx<0?WW+O.bx:O.bx;o.y=G;o.s='idle';o.tm=9}
const hx=O.hx<0?WW+O.hx:O.hx;P.x=hx;P.y=O.air?G-70:G;P.on=!O.air;P.vy=0;P.f=O.f;SAVE.wf[O.w]=1;P.w=O.w;stats();fade=0;eshots=[];zones=[];P.hurt=0;
FILM.play(.5,()=>{if(o===B){B.s='idle';B.t=9}else{o.s='idle';o.tm=9}P.x=hx;P.f=O.f;if(O.air){P.y=G-70;P.vy=0;P.on=false}});
window.__noCamp=0;P.hp=1;P.hurt=0;P.sw=0;hurtP(30);
if(!SCN)FILM.grab('NO SCENE '+scErr+' mode '+mode);
if(O.t0)FILM.play(O.t0);
FILM.size(O.sz);if(O.zw)FILM.zoom(O.zx,O.zy,O.zw);
FILM.shoot(O.len,O.ev,O.b+(O.race!=='human'?' '+O.race:'')+(O.air?' air':''));
FILM.done(O.cols);
