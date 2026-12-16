window.__boss='count';window.__w='fists';window.__zb=1;window.__zw=420;window.__hx=-60;window.__dg=o=>{B.stuck=1;knives.push({x:B.x-300,y:G-60,vx:-900,vy:0,a:0,d:16,k:'D',dag:1,hit:[],tr:0})};window.__pre=2.1;window.__len=1.9;window.__ev=.1;
/* a finisher on a boss: window.__boss (a mini type or 'count'), window.__w (3, 4 or 'fists'), __hx hero x offset, __bx boss x */
const BT=window.__boss||'golem',WK=window.__w===undefined?3:window.__w;
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;
let o;const bx=window.__bx||560;
if(BT==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=bx;B.y=G-34;B.ph=3;B.guard=0;o=B}
else{const s=+Object.keys(MINI).find(k=>MINI[k]===BT);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=bx;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;if(window.__ph)o.ph=window.__ph}
P.x=bx+(window.__hx||-80);P.y=G;P.on=true;P.f=P.x<bx?1:-1;
if(WK==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0;if(window.__dg)window.__dg(o)}else{SAVE.wf[WK]=1;P.w=WK;if(WK===4)P.dg=2}
stats();fade=0;eshots=[];zones=[];if(WK==='fists')P.dg=0;
FILM.play(.5);window.__noCamp=0;o.hp=1;hurtFoe(o,999,'H');
const ok=!!SCN;
if(window.__zb){const zx=o.x-cam,zy=G-camY-60;if(window.__pre)FILM.play(window.__pre);FILM.zoom(zx+(window.__zb-1)*(P.x<o.x?-1:1)*0,zy,window.__zw||300)}else FILM.zoom(window.__zx||400,window.__zy||250,window.__zw||520);FILM.shoot(window.__len||(BT==='count'?4.1:3.5),window.__ev||.2,BT+' '+(ok?'':'NO SCENE '+scErr.slice(0,80)),window.__each);
if(scErr)window.__errs.push('scErr '+scErr.slice(0,400));
FILM.done(4);
