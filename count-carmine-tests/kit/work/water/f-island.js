/* film: a flooded lagoon island; the hero walks off a low ledge into the water (splash), swims with strokes, floats with the head out, climbs back out */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:false});cut=null;gs.ev=null;fade=0;
PL.forEach(p=>{p.bo=0;p.mvx=0;p.cr=0});
const lp=PL.filter(p=>p.y>=280).sort((a,b)=>a.x-b.x)[0];
enemies=[mk('zombie',lp.x+lp.w+260,G,{tm:99}),mk('knight',lp.x+lp.w+420,G,{tm:99}),mk('archer',lp.x+lp.w+560,G,{tm:99})];
P.x=lp.x+lp.w-30;P.y=lp.y;P.on=true;P.f=1;cam=clamp(P.x-W/2,0,WW-W);
const hz=(lb,w)=>{w=w||340;const h=w*9/16;FILM.crop(lb,clamp(P.x-cam-w/2,0,W-w),clamp(P.y-camY-60-h/2,0,H-h),w,h)};
FILM.play(.6);FILM.grab('the lagoon: the hero on a dry ledge');
press('d');let t=0;FILM.play(1,()=>{t+=1/60;if(P.x>lp.x+lp.w+30)rel('d');if(t>.1&&t<.5&&Math.round(t*60)%6===0)hz('walking off, t='+t.toFixed(2))});rel('d');
hz('on the sea floor: bubbles of air over the head');
press('w');FILM.play(1/60);rel('w');FILM.play(.1);hz('a stroke from the sea floor');FILM.play(.2);hz('rising');
K.w=1;FILM.play(.9);hz('holding W: floating, head out');FILM.play(.5);hz('still floating: air refills');K.w=0;
FILM.play(.5);hz('let go: sinking slowly, cape adrift, legs kicking');FILM.play(.4);hz('sinking');
K.w=1;FILM.play(.6);press('w');FILM.play(1/60);rel('w');K.w=0;FILM.play(.12);hz('a stroke at the surface leaps out');FILM.play(.2);hz('out of the water');FILM.play(.4);hz('back in or on a ledge');
FILM.play(.6);FILM.grab('whole screen, under water');
FILM.done(4);
