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
FILM.size(400);
function Zb(l){FILM.zoom(P.x-cam,P.y-30-camY,80);FILM.grab(l);FILM.zoom(null)}
for(const r of ['fish','human']){LOOK(r,[],[3,0],true,'meadow');FILM.play(.5);Zb(r+' bow+sword+shield stand');press('d');FILM.play(.3);Zb(r+' walk');rel('d');FILM.play(.3)}
LOOK('fish',['helm','chest','legs','boots'],[4],false,'night');FILM.play(.5);Zb('fish full daggers night');
press('a');FILM.play(.3);Zb('fish facing left walk');rel('a');FILM.play(.3);
const wp=wetP;window.wetP=()=>true;FILM.play(.2);Zb('fish wetP true (fins spread)');window.wetP=wp;FILM.play(.2);Zb('fish wetP false');
/* the camp pictures, side by side */
const im=[];for(const k of Object.keys(RC)){const i=new Image();i.src=icon('race',k);im.push(i)}
setTimeout(()=>{FILM.play(.05);g.setTransform(S,0,0,S,0,0);im.forEach((i,n)=>g.drawImage(i,20+n*128,100,120,120));FILM.crop('race pictures',10,90,780,140);FILM.done(4)},300);
