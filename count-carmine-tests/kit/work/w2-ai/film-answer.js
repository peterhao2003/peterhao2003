/* film: the Champion answers a hero who jumped (his punisher, Sky Rend), warned long enough to land; the hero lands and blocks it */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;
setupStage(21,routeOpts(21)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();P.hp=P.mh;fade=0;
const m=enemies.find(e=>e.mini);P.x=330;P.y=G;P.on=true;m.x=560;m.s='idle';m.tm=99;
FILM.play(.4);const k=m.maK;k.b.fill(.1);k.js=[0,.5,1,1.5,2,2.5].map(x=>k.t-x);m.ai2N=0;
const M0=maPick;window.maPick=function(o,ad){window.maPick=M0;const kk=o.maK;kk.cw=1;kk.cj=0;kk.ch=0;kk.fp=1;kk.pn=2;return MAP[o.t]};
press('w');FILM.play(1/30);rel('w');m.s='idle';m.tm=0;
let began=0;FILM.shoot(2.1,.12,'answer',t=>{if(t>.95&&!K.f)press('f');if(m.s!=='idle')began=1;if(began&&m.s==='idle')m.tm=99});
rel('f');
rel('f');P.x=clamp(m.x-170,40,WW-40);P.y=G;P.on=true;P.vy=0;FILM.play(.3,()=>{m.s='idle';m.tm=99});FILM.zoom(P.x+80-cam,G-90,380);m.s='idle';m.tm=0;window.maPick=function(o,ad){window.maPick=M0;const kk=o.maK;kk.cw=1;kk.cj=0;kk.ch=0;kk.fp=1;kk.pn=2;return MAP[o.t]};k.b.fill(.1);
P.on=false;P.vy=-560;P.y=G-4;P.jc=1;began=0;FILM.shoot(1.6,.2,'zoom',t=>{if(t>.9&&!K.f)press('f');if(m.s!=='idle')began=1;if(began&&m.s==='idle')m.tm=99});
FILM.done(4);
