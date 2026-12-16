window.__B='archmage';
/* the trident's flight up close: 0.8 to 2.1 s every 0.065 s, zoomed on the space between the hero and the boss. Set before: __B */
const B0=window.__B;window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;let o;
if(B0==='count'){SAVE.dsel=2;DIFF=2;setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;P.x=430;o=B}
else{const s=+Object.keys(MINI).find(k=>MINI[k]===B0);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;eshots=[];zones=[];P.x=370}
P.y=G;P.on=true;P.vy=0;P.f=1;SAVE.wf[6]=1;P.w=6;stats();fade=0;FILM.play(.4);o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');
FILM.size(360);FILM.play(.8);FILM.zoom(o.x-cam-90,G-camY-(B0==='count'?90:150),B0==='count'?380:480);FILM.shoot(1.3,.065,'');FILM.done(4);
