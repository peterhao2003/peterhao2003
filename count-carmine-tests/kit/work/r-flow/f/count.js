/* the castle seams: the Count executes the hero (played) -> Defeated panel -> Enter; then his finisher skipped mid-way -> the win screen */
localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;startPlay();cut=null;
setupStage(NS,routeOpts(NS)[0]);FILM.play(3);B.s='idle';B.t=9;P.hurt=0;P.hp=1;hurtP(999);
FILM.size(300);const d=SCN?SCN.d:4;FILM.shoot(d+.8,(d+.8)/9,'count exe');press('enter');FILM.play(.03);rel('enter');FILM.shoot(.6,.3,'enter');
localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;startPlay();cut=null;
setupStage(NS,routeOpts(NS)[0]);FILM.play(3);SAVE.wf[2]=1;P.w=2;stats();B.s='idle';B.t=9;B.x=P.x+70;B.hp=1;hurtFoe(B,999,'H');
FILM.shoot(1.2,.3,'fin');press('enter');FILM.play(.03);rel('enter');FILM.shoot(4.2,.35,'after skip');
FILM.done(4);
