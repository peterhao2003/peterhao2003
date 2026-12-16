window.__w=2;window.__boss='champion';window.__bx=WW-60;window.__hx=WW-140;window.__ev=.2;window.__zx=400;window.__zy=270;window.__zw=800;window.__len=3.45;
/* a finisher on a boss: window.__boss (mini type or 'count'), window.__w weapon, __zx/__zy/__zw zoom window, __len, __ev */
const BT=window.__boss||'warlord';
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;
let o;const BX=window.__bx||560,HX=window.__hx||480;
if(BT==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=BX;B.y=window.__by||G-34;B.ph=3;B.guard=0;o=B;P.x=HX}
else{const s=+Object.keys(MINI).find(k=>MINI[k]===BT);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=BX;o.y=window.__by||G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;if(window.__of)o.f=window.__of;P.x=HX}
P.y=G;P.on=true;P.f=1;const w=window.__w===undefined?1:window.__w;SAVE.wf[w]=1;P.w=w;stats();fade=0;eshots=[];zones=[];
FILM.play(.6);window.__noCamp=0;o.hp=1;hurtFoe(o,999,'H');
if(window.__pre)FILM.play(window.__pre);FILM.zoom(window.__zx||400,window.__zy||270,window.__zw||460);FILM.shoot(window.__len||(BT==="count"?4.1:3.5),window.__ev||.2,BT,window.__each);
if(typeof scErr!=='undefined'&&scErr)window.__errs.push('scErr '+scErr);
FILM.done(4);
