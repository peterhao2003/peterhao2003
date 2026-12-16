/* film: a flooded lagoon with the trident: the surface, going in, swimming, air running out, then a fight under water (swings, bubble, throw, burst, tide) */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[6]=1;SAVE.wl=[6,0];save();startPlay();cut=null;
setupStage(6,{s:6,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:true,forge:false});cut=null;gs.ev=null;fade=0;P.w=6;stats();P.hp=P.mh;
PL.forEach(p=>{p.bo=0;p.mvx=0;p.cr=0});
const calm=()=>{for(const o of enemies){if(o.s!=='stagger')o.s='idle';o.tm=Math.max(o.tm||0,9);o.cd=9;o.hp=Math.max(o.hp,50)}P.st=P.ms};
const lp=PL.filter(p=>p.y>=280).sort((a,b)=>a.x-b.x)[0];
enemies=[mk('zombie',WW-40,G,{tm:1e9})];
P.x=lp.x+lp.w-30;P.y=lp.y;P.on=true;P.f=1;cam=clamp(P.x-W/2,0,WW-W);
const hz=(lb,w)=>{w=w||340;const h=w*9/16;FILM.crop(lb,clamp(P.x-cam-w/2,0,W-w),clamp(P.y-camY-60-h/2,0,H-h),w,h)};
FILM.play(.6);FILM.grab('the lagoon, the hero on a dry ledge');
press('d');let t=0;FILM.play(1,()=>{t+=1/60;if(P.x>lp.x+lp.w+30)rel('d');if(t>.15&&t<.5&&Math.round(t*60)%8===0)hz('going in, t='+t.toFixed(2))});rel('d');
hz('on the sea floor');press('w');FILM.play(1/60);rel('w');FILM.play(.15);hz('a stroke');
K.w=1;FILM.play(1);hz('holding W: head out');K.w=0;FILM.play(1.2);hz('sinking back');
/* air running out: fast-forward 9 s */
for(let i=0;i<9*60;i++){step(1/60);P.x=clamp(P.x,40,WW-40)}FILM.play(.1);hz('air '+P.wtAir.toFixed(1)+' s');
for(let i=0;i<2*60;i++)step(1/60);FILM.play(.1);hz('air '+P.wtAir.toFixed(1)+' s');
for(let i=0;i<1.6*60;i++)step(1/60);FILM.play(.1);hz('no air: health '+Math.round(P.hp));
K.w=1;FILM.play(1);K.w=0;P.hp=P.mh;
/* the fight on the sea floor */
FILM.play(1.5);P.x=clamp(P.x,200,WW-400);enemies=[mk('zombie',P.x+70,G,{tm:99}),mk('knight',P.x+200,G,{tm:99}),mk('zombie',P.x-90,G,{tm:99})];P.f=1;P.trQ=0;P.cds[6]=0;P.acd=0;
FILM.play(.8,calm);hz('the fight under water',380);
press('e');FILM.play(.1,calm);hz('thrust under water',380);rel('e');FILM.play(.3,calm);
press('e');FILM.play(.1,calm);hz('twirl under water',380);rel('e');FILM.play(.5,calm);
press('g');FILM.play(.03,calm);rel('g');FILM.play(.25,calm);hz('the bubble under water',380);FILM.play(.4,calm);hz('the bubble',380);FILM.play(1.6,calm);P.cds[6]=0;
press('q');FILM.play(.2,calm);rel('q');hz('throw under water',460);FILM.play(.25,calm);hz('throw',460);FILM.play(.35,calm);hz('coming back',460);FILM.play(1,calm);
P.cds[6]=0;press('g');FILM.play(1.15,calm);hz('swelling',460);FILM.play(.12,calm);rel('g');FILM.play(.1,calm);hz('the burst under water',460);FILM.play(.15,calm);hz('the burst',460);FILM.play(.8,calm);
enemies=[mk('zombie',P.x+170,G,{tm:99}),mk('zombie',P.x+280,G,{tm:99})];P.acd=0;K.w=1;FILM.play(1.2,calm);K.w=0;
press('r');FILM.play(.05,calm);rel('r');FILM.play(.3,()=>{calm();return P.on});hz('air smash lands',460);FILM.play(.15,calm);hz('the tide',460);FILM.play(.2,calm);hz('the tide',460);
FILM.play(.4,calm);FILM.grab('whole screen');
FILM.done(4);
