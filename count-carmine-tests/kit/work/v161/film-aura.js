window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[6]=1;SAVE.wl=[6];save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'dusk',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;enemies=[];P.w=6;stats();P.x=400;P.y=G;P.on=true;
for(const en of [0,1,3,5]){P.en=P.en||{};P.en[6]=en;FILM.play(.5);FILM.zoom(P.x-cam+30,G-45,240);FILM.grab('held, enhancement '+en);FILM.play(.21);FILM.grab('enh '+en+' a moment later');FILM.zoom(null)}
P.en[6]=5;press('d');FILM.play(.4);FILM.zoom(P.x-cam+30,G-45,240);FILM.grab('walking, enh 5');rel('d');FILM.zoom(null);
press('e');FILM.play(.12);FILM.zoom(P.x-cam+40,G-45,280);FILM.grab('thrust, enh 5');rel('e');FILM.done(4);
