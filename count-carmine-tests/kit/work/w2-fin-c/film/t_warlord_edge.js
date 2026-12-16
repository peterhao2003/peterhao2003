window.__W=6;window.__B='warlord';window.__X=150;window.__HD=-110;
/* films one finisher twice: the whole screen, then zoomed on the boss. Set before: window.__W (weapon), __B (boss type or 'count'), __E (every, s), __ZW (zoom width) */
const W0=window.__W,B0=window.__B,EV=window.__E||.2,ZW=window.__ZW||300;
function setup(){window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
 let o;
 if(B0==='count'){SAVE.dsel=2;DIFF=2;setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;P.x=430;o=B}
 else{const s=+Object.keys(MINI).find(k=>MINI[k]===B0);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=window.__X||500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;eshots=[];zones=[];P.x=o.x-(window.__HD||130)}
 P.y=G;P.on=true;P.vy=0;P.f=1;SAVE.wf[W0]=1;P.w=W0;stats();fade=0;FILM.play(.4);o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');return o}
let o=setup();FILM.size(360);FILM.shoot(B0==='count'?4.1:3.45,EV,'');
window.__noCamp=1;FILM.play(.6);FILM.grab('after the scene');
o=setup();FILM.size(360);const bx=(o===B?B.x:o.x)-cam;FILM.zoom(bx-(window.__ZO||40),G-camY-(window.__ZY||70),ZW);FILM.shoot(B0==='count'?4.1:3.45,EV,'zoom');
FILM.done(4);
