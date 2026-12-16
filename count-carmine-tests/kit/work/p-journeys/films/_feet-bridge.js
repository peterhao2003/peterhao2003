window.C={k:'bridge',t0:1.5};
/* consecutive frames (60 fps) cropped around the feet: does a planted foot stay put on the ground? C={k,t0,dx} */
const C=window.C;localStorage.clear();readSave(1);cleanSave();save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;FILM.size(300);
const from=CUR;if(C.k==='castle')setupStage(NS,routeOpts(NS)[0]);else setupStage(11,{s:11,kind:'normal',goal:'clear',th:C.t||'meadow',name:'Sunlit Meadow',haz:'',chest:false,forge:false});jnBegin(from,C.k);
let HX=0,HY=0;const jh=jnHero;jnHero=function(x,y,o){const m=g.getTransform(),k=cv.width/W;HX=(m.a*x+m.c*y+m.e)/k;HY=(m.b*x+m.d*y+m.f)/k;return jh(x,y,o)};
FILM.play(C.t0);const x0=HX,y0=HY;
for(let i=0;i<16;i++){FILM.play(1/60);FILM.crop('f'+i+' t='+cut.t.toFixed(3),x0-50+(C.dx||0)*i/60,y0-35,100,56)}
FILM.done(8);
