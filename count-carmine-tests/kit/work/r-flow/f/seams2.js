localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;startPlay();FILM.play(2.5);
poofAll();clearStage();P.x=WW-90;press('d');FILM.play(1.5);rel('d');FILM.play(1.2);press('1');FILM.play(.05);rel('1');FILM.play(.1);press('1');FILM.play(.05);rel('1');
FILM.size(300);FILM.shoot(2.4,.4,'hop+jn');press('enter');FILM.play(.03);rel('enter');FILM.shoot(2.2,.25,'after skip');
/* same tick: the hero falls and the mini boss dies in one tick */
setupStage(4);FILM.play(2.6);const o=enemies.find(e=>e.mini);o.x=520;o.s='idle';o.tm=9;P.x=450;const u0=upE;let dn=0;
upE=function(e,dt){if(!dn&&e===o){dn=1;P.hurt=0;P.hp=1;o.hp=1;hurtP(999);hurtFoe(o,999,'H')}return u0(e,dt)};FILM.play(.05);upE=u0;
FILM.shoot(4.6,.6,'same tick');FILM.done(4);
