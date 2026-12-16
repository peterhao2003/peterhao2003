/* scenes meet the trident and the thrown shield: (1) the thrown trident kills a mini boss -> finisher; (2) the hero dies to the Count while the trident flies -> execution; (3) bubble up when the finisher starts */
window.__noCamp=1;
const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;SAVE.wf[6]=1;SAVE.wl=[6,0];SAVE.shs.thr=3;SAVE.she='thr';save();startPlay();cut=null};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const mini=(t)=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;P.w=6;stats();fade=0;return enemies.find(e=>e.mini)};
FILM.size(360);
/* 1 */
let o=mini('warlord');P.x=300;o.x=560;o.tm=99;o.s='idle';o.hp=1;o.ph=3;FILM.play(.2);window.__noCamp=0;
press('q');FILM.play(.05);rel('q');
FILM.shoot(1.6,.2,'1 throw kill',()=>{});FILM.grab('1 SCN='+(!!SCN)+' trO='+(!!P.trO));
FILM.shoot(1.2,.3,'1 later');
/* 2 */
window.__noCamp=1;fresh(0);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;P.w=6;stats();fade=0;B.s='idle';B.t=99;B.x=650;P.x=250;FILM.play(.3);window.__noCamp=0;
press('q');FILM.play(.05);rel('q');FILM.play(.25);P.hp=1;hurtP(999);
FILM.shoot(1.8,.3,'2 exe trO='+(!!P.trO));
/* 3: bubble + shield out when a melee blow finishes the mini */
o=mini('golem');P.x=400;o.x=470;o.tm=99;o.s='idle';o.hp=1;o.ph=3;FILM.play(.2);
press('x');FILM.play(.05);rel('x');press('g');FILM.play(.05);rel('g');FILM.play(.35);window.__noCamp=0;o.hp=1;press('e');FILM.play(.05);rel('e');
FILM.shoot(1.5,.25,'3 bubble+shield',()=>{});
FILM.done(4);
