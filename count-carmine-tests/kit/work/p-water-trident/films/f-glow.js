window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[6]=1;SAVE.wl=[6,0];save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'sunset',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;P.w=6;stats();P.hp=P.mh;fade=0;
const calm=()=>{for(const o of enemies){if(o.s!=='stagger')o.s='idle';o.tm=Math.max(o.tm||0,9);o.cd=9;o.hp=Math.max(o.hp,50)}P.st=P.ms};
enemies=[];P.f=1;
for(let st=0;st<=5;st++){P.en={6:st};FILM.play(.3);g.save();g.setTransform(cv.width/W,0,0,cv.width/W,0,0);g.fillStyle='rgba(20,14,30,.8)';g.fillRect(150,50,500,130);weapon2(250,115,0,6,0,2,st);g.restore();FILM.zoom(null);FILM.crop('glow stage '+st,150,50,500,130)}
FILM.zoom(P.x-cam,G-60,200);for(const st of [0,3,5]){P.en={6:st};FILM.play(.3);FILM.grab('in hand, stage '+st)}
P.w=0;stats();P.wsw=0;P.en={6:5};FILM.play(.4);FILM.grab('on the back, stage 5');
P.w=6;stats();
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'sunset',name:'Test',haz:'',chest:false,forge:true});cut=null;enemies=[];clearStage();SAVE.wf={};SAVE.wl=[0];SAVE.mat.iron=30;SAVE.mat.wood=30;P.w=0;stats();P.en={};
FILM.play(.2);startForge(6);FILM.zoom(gs.fx-cam,G-80,320);
for(let i=0;i<40;i++){press('e');FILM.play(.06);rel('e');FILM.play(.04);if(i%8===7)FILM.grab('forging p='+(FG?FG.p.toFixed(2):'done'))}
FILM.play(1);FILM.grab('forged');FILM.play(2.5);
gs.fu=0;SAVE.wl=[6,0];P.w=6;stats();startForge(6,1);for(let i=0;i<40;i++){press('e');FILM.play(.06);rel('e');FILM.play(.04);if(i%10===9)FILM.grab('honing p='+(FG?FG.p.toFixed(2):'done'))}
FILM.play(.6);FILM.grab('honed');
FILM.done(4);
