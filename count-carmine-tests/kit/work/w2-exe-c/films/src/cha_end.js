/* film: duelist executes the hero (cha) */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;

setupStage(+Object.keys(MINI).find(k=>MINI[k]==='champion'));cut=null;gs.ev=null;fade=0;
const o=enemies.find(e=>e.mini);const X=600;P.x=X;P.y=G;P.on=true;P.f=1;o.x=X+90;o.px=o.x;o.y=G;o.s='idle';o.tm=99;o.f=-1;
FILM.play(1.2,()=>{o.tm=99;o.s='idle';o.x=X+90;o.px=o.x;o.f=-1;P.x=X;P.vx=0;P.f=1;P.hp=P.mh;P.hurt=0});msg.t='';

window.__noCamp=0;P.hurt=0;P.hp=1;hurtP(30);
FILM.play(3.0);FILM.zoom(400,300,200);FILM.shoot(1.6,.1,'');FILM.play(.4);FILM.zoom(null);FILM.crop('panel: hero',P.x-cam-80,G-(typeof camY==='number'?camY:0)-70,160,90);FILM.crop('panel wide',P.x-cam-200,G-(typeof camY==='number'?camY:0)-150,400,225)
FILM.done(4);
