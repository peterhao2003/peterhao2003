window.C={w:2,T:[.6,2.56,5.72,6.02],n:8};
/* consecutive frames (60 fps) around the hero, tall enough for cape and weapon: C={k,w,r,T:[t0,...],n} */
const C=window.C;localStorage.clear();readSave(1);cleanSave();if(C.r){SAVE.races=[C.r];SAVE.race=C.r}save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;FILM.size(200);
const from=CUR;setupStage(NS,routeOpts(NS)[0]);P.w=C.w||0;jnBegin(from,'castle');
let HX=0,HY=0;const jh=jnHero;jnHero=function(x,y,o){const m=g.getTransform(),k=cv.width/W;HX=(m.a*x+m.c*y+m.e)/k;HY=(m.b*x+m.d*y+m.f)/k;return jh(x,y,o)};
for(const t0 of C.T){FILM.play(t0-cut.t);for(let i=0;i<(C.n||8);i++){FILM.play(1/60);FILM.crop('t='+cut.t.toFixed(3),HX-70,HY-75,140,90)}}
FILM.done(8);
