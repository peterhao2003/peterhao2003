/* fix 1: hero and mini boss fall in one tick (hero first): the execution ends at once in the defeat; how does the hero lie under the panel? */
for(const t of ['warlord','golem','duelist']){
localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;startPlay();cut=null;
setupStage(+Object.keys(MINI).find(k=>MINI[k]===t));FILM.play(2.6);const o=enemies.find(e=>e.mini);o.x=520;o.s='idle';o.tm=9;P.x=450;const u0=upE;let dn=0;
upE=function(e,dt){if(!dn&&e===o){dn=1;P.hurt=0;P.hp=1;o.hp=1;hurtP(999);hurtFoe(o,999,'H')}return u0(e,dt)};FILM.play(.05);upE=u0;
FILM.size(300);FILM.zoom(P.x-cam,G-camY-40,300);FILM.shoot(1.6,.4,t);FILM.zoom(null)}
FILM.done(4);
