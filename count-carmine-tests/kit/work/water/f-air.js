/* film: the air runs out on the sea floor (bubbles pop one by one, red in the last 3 s), drowning hurts 8% a second, then the hero swims up and the air refills */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false});cut=null;gs.ev=null;fade=0;
PL.forEach(p=>{p.bo=0;p.mvx=0;p.cr=0});enemies=[mk('zombie',WW-30,G,{tm:1e9})];
P.x=640;P.y=G;P.on=true;P.f=1;cam=clamp(P.x-W/2,0,WW-W);
const hz=lb=>{const w=300,h=w*9/16;FILM.crop(lb,clamp(P.x-cam-w/2,0,W-w),clamp(P.y-camY-70-h/2,0,H-h),w,h)};
for(let i=0;i<8;i++){FILM.play(i?1.5:.3);hz('air '+(P.wtAir||0).toFixed(1)+' s, health '+Math.round(P.hp))}
for(let i=0;i<4;i++){FILM.play(i?.5:.55);hz('no air: health '+Math.round(P.hp)+' of '+P.mh)}
K.w=1;FILM.play(.8);hz('swim up: head out, air '+P.wtAir.toFixed(1));FILM.play(1);hz('refilling, air '+P.wtAir.toFixed(1));FILM.play(1.3);hz('full again, air '+P.wtAir.toFixed(1)+' (hidden)');K.w=0;
FILM.done(4);
