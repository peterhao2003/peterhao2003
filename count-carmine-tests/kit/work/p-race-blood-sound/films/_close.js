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
/* prototype: bigger fins (ear, crest, dorsal, tail) */
fiEar=function(hy){fiFan(-1.2,hy+2.4,PI-.62,PI+.58,[7.6,9.8,8.4],.05,fiSp,0,.7)};
fiCrest=function(hy,cs,lift){const b=[],t=[],H=[3.2,4.6,5.4,4.6],sw=cs*.06;
 for(let i=0;i<4;i++){const a=PI*(1.83-i*.08),x=.9+Math.cos(a)*6.9,y=hy-.8+Math.sin(a)*6.9,h=H[i]*fiSp;b.push(x,y);t.push(x+Math.cos(a)*h-1.8-sw*(i/3),y+Math.sin(a)*h-lift*.02*i)}
 fiFin(b,t,0,1.5)};
fiBack=function(by,cs,cw){fiSp=wetP()?1.12:1;
 const s=fiSp,sw=cs*.1+cw*.15,b=[],t=[],L=[7.4,7,6,4.6,3];
 for(let i=0;i<5;i++){const y=-40+i*2.7+by;b.push(-7.6-i*.12,y);t.push(-7.6-L[i]*.82*s-sw*(.4+i*.15),y-L[i]*.5*s+i*.4)}fiFin(b,t,0,.3);
 const tx=-11.4-cs*.2,ty=-23.4+by+cw*.3;
 g.fillStyle=fiCol.sk;g.lineWidth=1.1;g.beginPath();g.moveTo(-5.6,-26.6+by);g.quadraticCurveTo(-8.6,-25.6+by,tx,ty-1.4);g.lineTo(tx,ty+1.4);g.quadraticCurveTo(-8.6,-21+by,-5.6,-21.4+by);g.closePath();g.fill();g.stroke();
 fiFan(tx+.5,ty,PI-.8,PI+.8,[9.4,6.4,4.6,6.4,9.4],.05,s,0,1.1)};
FILM.size(300);fiCol.fin='rgba(255,138,106,.95)';fiCol.ray='#a83c26';
function ZC(l){FILM.zoom(P.x-cam,P.y-38-camY,100);FILM.grab(l);FILM.zoom(null)}
for(const a of [[],['helm','chest','legs','boots']]){LOOK('fish',a,[0],false,'meadow');FILM.play(.5);ZC((a.length?'full':'bare')+' stand');
 press('d');FILM.play(.37);ZC('walk');rel('d');FILM.play(.3);press('w');FILM.play(.16);ZC('jump');rel('w');FILM.play(.9);press('e');FILM.play(.12);ZC('attack');rel('e');FILM.play(.8)}
FILM.done(4);
