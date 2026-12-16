/* the seams of the flow: a mini finisher into the walk to the exit and the camp; a journey skipped into the arrival hop; the same-tick death */
localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;startPlay();cut=null;
setupStage(4);FILM.play(2.6);let o=enemies.find(e=>e.mini);SAVE.wf[1]=1;P.w=1;stats();o.x=520;o.s='idle';o.tm=9;P.x=450;o.hp=1;hurtFoe(o,999,'H');
FILM.size(300);const d=SCN?SCN.d:3;FILM.shoot(d+.6,(d+.6)/7,'fin');
press('d');FILM.shoot(2.4,.6,'walk');rel('d');P.x=WW-90;press('d');FILM.shoot(1.2,.4,'camp');rel('d');
FILM.done(4);
