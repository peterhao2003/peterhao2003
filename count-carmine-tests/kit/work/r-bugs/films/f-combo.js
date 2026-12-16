/* features together under water: a vampire with the trident heals from blood while swimming, bubble up, a sniper's arrow, the shield thrown; then a fish in a bolts event */
window.__noCamp=1;
const fresh=(race)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.wf[6]=1;SAVE.wl=[6,0];SAVE.races=[race];SAVE.race=race;SAVE.shs.thr=3;SAVE.she='thr';save();startPlay();cut=null};
FILM.size(400);
fresh('vampire');setupStage(6,{s:6,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false});cut=null;gs.ev=null;fade=0;
enemies=[mk('zombie',560,G,{tm:9999}),mk('skeleton',700,G,{tm:9999}),mk('bat',620,200)];P.x=420;P.y=G;P.w=6;stats();P.bd=.8;P.hp=P.mh*.15;FILM.play(.5);
FILM.zoom(P.x-cam+80,P.y-60,420);
FILM.shoot(.6,.2,'vamp heal under water');press('g');FILM.play(.05);rel('g');FILM.shoot(.6,.2,'bubble');
press('x');FILM.play(.05);rel('x');FILM.shoot(.6,.2,'shield');press('q');FILM.play(.05);rel('q');FILM.shoot(.8,.2,'throw');
press('w');FILM.shoot(.8,.2,'float');rel('w');
fresh('fish');setupStage(6,{s:6,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false});cut=null;fade=0;gs.ev={k:'bolts',t:.4,ph:0,on:0,dir:1,w:0,list:null};
enemies=[mk('zombie',560,G,{tm:9999}),mk('archer',760,G,{tm:.5})];P.x=420;P.y=G;P.w=6;stats();FILM.play(.3);FILM.zoom(P.x-cam+80,P.y-60,420);
FILM.shoot(1.2,.2,'fish bolts');press('c');FILM.play(.03);rel('c');FILM.shoot(.4,.1,'fish dash');press('e');FILM.play(.05);rel('e');FILM.shoot(.4,.1,'fish thrust');
FILM.done(4);
