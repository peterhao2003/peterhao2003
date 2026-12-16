/* pr films: 4x canvas, LOOK(race,armour,wl,shield,theme,flood) puts the hero on an empty island; POSES grabs stand/walk/jump/attack; SWIM grabs swimming poses */
DEV.q='full';SCAP=4;fit=function(){if(S!==4){S=4;cv.width=W*S;cv.height=H*S;dirty=true}};fit();
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
function LOOK(race,arm,wl,she,th,fl){
 SAVE.races=['vampire','wolfkin','goblin','sylph','fish'];SAVE.race=race;SAVE.ar={helm:1,chest:1,legs:1,boots:1};SAVE.aw=arm.slice();
 SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=wl.slice();SAVE.shs={std:1};SAVE.she=she?'std':'';
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:fl?'lagoon':(th||'meadow'),name:'Test',haz:fl?'flood':'',chest:false,forge:false});cut=null;gs.ev=null;
 enemies=[mk('zombie',-5000,G,{tm:1e9,s:'stagger'})];zones=[];eshots=[];chests=[];
 for(const k in K)K[k]=0;for(const k in D)D[k]=0;
 P.w=wl[0];stats();P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;fade=0;msg.l=0;P.wsw=0;FILM.play(.4);msg.l=0}
function Z(label,w){FILM.zoom(P.x-cam,P.y-34-camY,w||150);FILM.grab(label);FILM.zoom(null)}
function POSES(label){
 FILM.play(.5);Z(label+' stand');
 press('d');FILM.play(.37);Z(label+' walk');rel('d');FILM.play(.3);
 press('w');FILM.play(.16);Z(label+' jump');rel('w');FILM.play(.9);
 press('e');FILM.play(.12);Z(label+' attack');rel('e');FILM.play(.8)}
function SWIM(label){
 P.y=G;P.on=true;FILM.play(.6);msg.l=0;Z(label+' floor');
 press('d');FILM.play(.4);Z(label+' walk in water');rel('d');
 press('w');FILM.play(.05);rel('w');press('d');FILM.play(.3);Z(label+' stroke');FILM.play(.2);
 press('w');FILM.play(1.2);Z(label+' float');rel('w');rel('d');FILM.play(.3);
 press('e');FILM.play(.12);Z(label+' attack in water');rel('e');FILM.play(.8)}
FILM.size(220);
for(const a of [[],['helm'],['chest'],['legs'],['boots'],['helm','chest','legs','boots']])for(const r of ['fish','human']){LOOK(r,a,[0],false,'meadow');POSES(r[0]+' '+(a.join('+')||'bare'))}
FILM.done(8);
