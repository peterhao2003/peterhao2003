/* film: the sea race (P.fish): no air meter, faster swimming among foes on the sea floor; a stroke, then the arrive hop onto a flooded island */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'Coral Steps',haz:'flood',chest:true,forge:false});cut=null;gs.ev=null;fade=0;
PL.forEach(p=>{p.bo=0;p.mvx=0;p.cr=0});
enemies=[mk('zombie',700,G,{tm:99}),mk('archer',900,G,{tm:.5}),mk('harpy',820,120,{tm:99})];
P.x=420;P.y=G;P.on=true;P.f=1;P.fish=true;cam=clamp(P.x-W/2,0,WW-W);
FILM.play(.5);FILM.grab('sea race: no air meter');
press('d');FILM.shoot(1.2,.4,'sea race swims 30% faster than it runs');rel('d');
press('w');FILM.play(1/60);rel('w');FILM.shoot(.6,.3,'a stroke');
FILM.play(2.5);FILM.grab('the archer\'s arrows are slow in the water');
/* the arrive hop onto a flooded island */
window.__noCamp=0;setupStage(7,{s:7,kind:'normal',goal:'survive',th:'lagoon',name:'Drowned Colonnade',haz:'flood',chest:false,forge:true});window.__noCamp=1;
FILM.shoot(3,.5,'arriving at a flooded island');
FILM.done(4);
