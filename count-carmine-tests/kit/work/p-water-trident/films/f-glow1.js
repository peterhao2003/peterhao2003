/* film: the trident in hand at each enhancement stage, close, on a dusk island and in the lagoon */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[6]=1;SAVE.wl=[6,0];save();startPlay();cut=null;
for(const th of ['dusk','lagoon']){
 setupStage(5,{s:5,kind:'normal',goal:'clear',th,name:'T',haz:th==='lagoon'?'flood':'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;P.w=6;stats();PL=[];enemies=[mk('zombie',WW-30,G,{tm:1e9})];P.x=400;P.f=1;
 for(let st=0;st<=5;st++){P.en={6:st};FILM.play(.4);FILM.zoom(P.x-cam+30,P.y-camY-50,220);FILM.grab(th+' stage '+st)}}
FILM.done(6);
