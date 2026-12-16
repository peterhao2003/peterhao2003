window.__boss='archmage';window.__pre=2.85;window.__zx=330;window.__zy=320;window.__zw=300;window.__ev=.1;window.__len=1.8;window.__bx=470;window.__w=2;
/* films an execution: window.__boss (archmage|necro), __bx/__px boss and hero x, __air hero height, __ev picture interval, __zx/__zy/__zw zoom window */
const BT=window.__boss||'archmage';
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;
const s=+Object.keys(MINI).find(k=>MINI[k]===BT);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
o.x=window.__bx||640;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;P.x=window.__px||400;P.y=G-(window.__air||0);P.on=!window.__air;P.f=1;P.w=window.__w||0;stats();fade=0;eshots=[];zones=[];
FILM.play(.5,()=>{o.tm=9;P.hp=P.mh});window.__noCamp=0;P.hp=1;P.hurt=0;hurtP(30);
if(window.__pre)FILM.play(window.__pre);
if(window.__zw)FILM.zoom(window.__zx||400,window.__zy||250,window.__zw);
FILM.shoot(window.__len||4.7,window.__ev||.25,BT,()=>{});
FILM.zoom(null);FILM.play(.3);FILM.grab('panel, err='+(scErr?scErr.slice(0,80):'none'));
FILM.done(4);
