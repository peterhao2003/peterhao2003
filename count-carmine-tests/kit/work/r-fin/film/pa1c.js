window.__PG=1;window.__W=1;window.__B="champion";window.__T0=2.6;window.__E=.1;window.__ZW=260;
/* tight crops on the boss's body: __W, __B, __T0 (start s), __N frames every __E s, __ZW width, __ZY above floor, __HD hero offset */
const W0=window.__W,B0=window.__B;
function setup(){window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;let o;const hd=window.__HD===undefined?110:window.__HD;
 if(window.__SH)SAVE.sh=window.__SH;if(window.__RACE)SAVE.race=window.__RACE;
 if(B0==='count'){SAVE.dsel=2;DIFF=2;setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;P.x=B.x-hd;o=B}
 else{const s=+Object.keys(MINI).find(k=>MINI[k]===B0);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=o.x-hd}
 P.y=G;P.on=true;P.vy=0;P.f=hd>0?1:-1;
 if(W0==='fists'){SAVE.wf[4]=1;P.w=4;stats();P.dg=0;if(o===B){B.stuck=1;knives.push({x:B.x+300,y:G-40,vx:900,vy:0,a:0,tr:0,d:16,k:'D',dag:1,hit:[]})}else{o.stuck=1;drops.push({x:o.x+300,y:G-2,vy:0,on:true})}}
 else{SAVE.wf[W0]=1;P.w=W0;stats();if(W0===4)P.dg=2}
 fade=0;FILM.play(.4);o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');return o}
const o=setup();FILM.size(400);let st=0;
FILM.play(9,()=>{if(SCN&&SCN.t>=window.__T0)return true});
FILM.zoom((o===B?B.x:o.x)+(window.__ZO||0)-cam,G-camY-(window.__ZY||30),window.__ZW||200);
for(let i=0;i<(window.__N||10);i++){FILM.play(9,()=>{if(!SCN||SCN.t>=window.__T0+i*(window.__E||.08))return true});FILM.grab('t='+(SCN?SCN.t.toFixed(2):'end'))}
FILM.done(5);
