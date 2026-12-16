window.__boss='golem';window.__pre=2.0;window.__len=1.1;window.__ev=.07;window.__zw=300;window.__zy=250;
/* the sword finisher on a boss: set window.__boss before (a mini type or 'count') */
const BT=window.__boss||'golem';
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;
let o;
if(BT==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;o=B;P.x=470}
else{const s=+Object.keys(MINI).find(k=>MINI[k]===BT);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=560;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;P.x=480}
P.y=G;P.on=true;P.f=1;P.w=0;stats();fade=0;eshots=[];zones=[];
FILM.play(.6);window.__noCamp=0;o.hp=1;hurtFoe(o,999,'H');
if(window.__pre)FILM.play(window.__pre);FILM.zoom(window.__zx||400,window.__zy||270,window.__zw||460);FILM.shoot(window.__len||(BT==="count"?4.2:3.6),window.__ev||.2,BT,window.__each);
FILM.done(4);
