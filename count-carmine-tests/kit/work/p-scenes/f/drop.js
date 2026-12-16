/* p-scenes film: the weapon the hero drops in the Count's execution, at rest on the floor, for every weapon: one zoomed picture each at scene time 2.6 */
FILM.size(400);
for(const w of [0,1,2,4,5,6,3])for(const f of [1,-1]){
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;
 setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=f>0?620:300;B.y=G-34;
 const hx=f>0?470:450;P.x=hx;P.y=G;P.on=true;P.vy=0;P.f=f;SAVE.wf[w]=1;P.w=w;stats();fade=0;eshots=[];zones=[];P.hurt=0;
 FILM.play(.3,()=>{B.s='idle';B.t=9;P.x=hx;P.f=f});
 window.__noCamp=0;P.hp=1;P.hurt=0;P.sw=0;hurtP(30);if(!SCN){FILM.grab('NO SCENE '+scErr);continue}
 FILM.play(9,()=>!SCN||SCN.t>=2.6);const td=hx<WW/2?1:-1;FILM.zoom(hx-cam+td*30,G-camY-20,230);FILM.grab('w'+w+' f'+f+' t '+(SCN?SCN.t.toFixed(2):'-'));FILM.zoom(null);
 window.__noCamp=1;FILM.play(6,()=>!SCN)}
FILM.done(4);
