localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;startPlay();
const s=+Object.keys(MINI).find(k=>MINI[k]==='duelist');setupStage(s);FILM.play(2.5);
const o=enemies.find(e=>e.mini);o.x=560;o.y=G;o.s='idle';o.tm=9;P.x=420;P.hurt=0;P.hp=1;hurtP(999);
FILM.size(300);FILM.shoot(4.4,.4,'exe');FILM.shoot(1,.5,'panel');FILM.done(4);
