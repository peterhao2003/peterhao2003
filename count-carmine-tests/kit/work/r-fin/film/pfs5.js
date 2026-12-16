window.__W=5;window.__B="champion";window.__E=.3;
/* r-fin film: one finisher, zoomed on the fight. Set before: __W weapon (0..6 or 'fists'), __B boss type or 'count', __X boss x, __HD hero x = boss x - __HD,
   __E every (s), __ZW crop width, __ZY crop centre above the floor, __WIDE 1: also one whole-screen sequence first */
const W0=window.__W,B0=window.__B,EV=window.__E||.2,ZW=window.__ZW||380;
function setup(){window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.race='fish';(SAVE.shs=SAVE.shs||{}).lng=1;SAVE.she='lng';save();startPlay();cut=null;
 let o;const hd=window.__HD===undefined?110:window.__HD;
 if(B0==='count'){SAVE.dsel=2;DIFF=2;setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=window.__X||560;B.y=G-34;B.ph=3;B.guard=0;P.x=B.x-hd;o=B}
 else{const s=+Object.keys(MINI).find(k=>MINI[k]===B0);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=window.__X||500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=o.x-hd}
 P.y=G;P.on=true;P.vy=0;P.f=hd>0?1:-1;
 if(W0==='fists'){SAVE.wf[4]=1;P.w=4;stats();P.dg=0;if(o===B){B.stuck=1;knives.push({x:B.x+300,y:G-40,vx:900,vy:0,a:0,tr:0,d:16,k:'D',dag:1,hit:[]})}else{o.stuck=1;drops.push({x:o.x-150,y:G-2,vy:0,on:true})}}else{SAVE.wf[W0]=1;P.w=W0;stats();if(W0===4)P.dg=2}
 fade=0;FILM.play(.4);o.hp=1;window.__fists=fists();window.__noCamp=0;hurtFoe(o,999,'H');return o}
const DUR=B0==='count'?4.2:3.6;
let o;
if(window.__WIDE){o=setup();FILM.size(360);FILM.shoot(DUR,.4,'wide');window.__noCamp=1}
o=setup();FILM.size(400);const bx=(o===B?B.x:o.x),mx=(bx+P.x)/2-cam;FILM.zoom(mx,G-camY-(window.__ZY||60),ZW);
FILM.shoot(DUR,EV,W0==='fists'?'fists='+window.__fists:'');window.__noCamp=1;FILM.shoot(.9,.3,'after',()=>{});FILM.zoom(null);FILM.grab('after, whole screen');
FILM.done(5);
