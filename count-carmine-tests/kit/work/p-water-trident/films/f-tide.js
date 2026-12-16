/* film: the Air Smash tide, close, on dry land and on the sea floor; then the throw out and back, close */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[6]=1;SAVE.wl=[6,0];save();startPlay();cut=null;
const calm=()=>{for(const o of enemies){if(o.s!=='stagger')o.s='idle';o.tm=Math.max(o.tm||0,9);o.cd=9;o.hp=Math.max(o.hp,50)}P.st=P.ms};
for(const fl of [0,1]){
 setupStage(6,{s:6,kind:'normal',goal:'clear',th:fl?'lagoon':'meadow',name:'T',haz:fl?'flood':'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;P.w=6;stats();P.hp=P.mh;PL=[];
 P.x=300;P.f=1;enemies=[mk('zombie',480,G,{tm:99}),mk('zombie',600,G,{tm:99})];P.y=G-(fl?60:130);P.on=false;P.vy=0;P.acd=0;FILM.play(.05,calm);
 FILM.zoom(P.x-cam+140,G-camY-50,400);press('r');FILM.play(.03,calm);rel('r');FILM.play(1,()=>{calm();return P.on});FILM.shoot(.6,.1,(fl?'sea':'dry')+' tide',calm);FILM.play(.5,calm)}
P.x=200;P.f=1;P.trQ=0;enemies=[mk('zombie',330,G,{tm:99}),mk('knight',450,G,{tm:99,guard:1})];FILM.play(.3,calm);FILM.zoom(P.x-cam+180,G-camY-50,460);
press('q');FILM.play(.03,calm);rel('q');FILM.shoot(1.2,.1,'throw',calm);
FILM.done(4);
