/* sharp close-ups: draw the game at 4x */
DEV.q='full';SCAP=4;fit=function(){if(S!==4){S=4;cv.width=W*S;cv.height=H*S;dirty=true}};fit();
/* shared by the fish race films: LOOK(race,armour,wl,shield,theme) sets the hero up on an empty island; POSES(label) grabs stand / walk / jump / attack zoomed on the hero */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
function LOOK(race,arm,wl,she,th){
 SAVE.races=['vampire','wolfkin','goblin','sylph','fish'];SAVE.race=race;SAVE.ar={helm:1,chest:1,legs:1,boots:1};SAVE.aw=arm.slice();
 SAVE.wf={1:1,2:1,3:1,4:1};SAVE.wl=wl.slice();SAVE.shs={std:1};SAVE.she=she?'std':'';
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:th||'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];
 for(const k in K)K[k]=0;for(const k in D)D[k]=0;
 P.w=wl[0];stats();P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;fade=0;msg.l=0;P.wsw=0;FILM.play(.4)}
function Z(label){FILM.zoom(P.x-cam,P.y-34-camY,150);FILM.grab(label);FILM.zoom(null)}
function POSES(label){
 FILM.play(.5);Z(label+' stand');
 press('d');FILM.play(.37);Z(label+' walk');rel('d');FILM.play(.3);
 press('w');FILM.play(.16);Z(label+' jump');rel('w');FILM.play(.9);
 press('e');FILM.play(.12);Z(label+' attack');rel('e');FILM.play(.8)}
/* bow, daggers, sword+shield, two weapons carried, on a dark island; fish then human */
FILM.size(220);
for(const [wl,she,th] of [[[3],false,'night'],[[4],false,'night'],[[0],true,'grave'],[[3,4],true,'night']])for(const r of ['fish','human']){LOOK(r,['helm'],wl,she,th);POSES(r[0]+' w'+wl.join('/')+(she?' sh':'')+' '+th)}
FILM.done(8);
