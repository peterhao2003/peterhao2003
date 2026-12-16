window.C={"k":"castle","g":"boss","w":0,"r":"vampire","z":"hero","zw":240,"t0":1.5,"t1":8};
/* film one journey. Config in window.C: k journey, t theme, g goal, w weapon, r race, a armour (1 = all worn), n pictures, z 'hero' = crop
   around the hero, zw crop width, t0/t1 time window, s stage, mini */
const C=Object.assign({k:'bridge',t:'snow',g:'clear',w:0,r:'human',a:0,n:16,z:'',zw:300,t0:0,t1:0,s:11},window.C||{});
localStorage.clear();readSave(1);cleanSave();SAVE.dsel=0;
if(C.r!=='human'){SAVE.races=[C.r];SAVE.race=C.r}
if(C.a){for(const k in AR){SAVE.ar[k]=1;if(!SAVE.aw.includes(k))SAVE.aw.push(k)}}
save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;stats();P.w=C.w;
const from=CUR;let d={s:C.s,kind:'normal',goal:C.g,th:C.t,name:(TNAMES[C.t]||['Test'])[0],haz:C.t==='snow'?'ice':'',chest:false,forge:false};
if(C.mini)d={s:C.s,kind:'mini',goal:'mini',mini:C.mini,th:MTH[C.mini],name:MNM[C.mini],haz:''};
if(C.g==='boss')d=routeOpts(NS)[0],setupStage(NS,d);else setupStage(C.s,d);
P.w=C.w;jnBegin(from,C.k);
/* remember where the hero was drawn on screen (feet), for the zoomed crops */
let HX=400,HY=300;const jh=jnHero;jnHero=function(x,y,o){const m=g.getTransform(),k=cv.width/W;HX=(m.a*x+m.c*y+m.e)/k;HY=(m.b*x+m.d*y+m.f)/k;return jh(x,y,o)};
const dur=cut.dur,t1=C.t1||dur+.6,t0=C.t0;if(t0>0)FILM.play(t0);
const ev=(t1-t0)/C.n;let tt=t0,next=t0+ev*.5;
FILM.play(t1-t0,t=>{const T0=t0+t;if(T0>=next){next+=ev;const lab=C.k+'/'+C.t+' t='+T0.toFixed(2);
 if(C.z==='hero'){const w=C.zw,h=w*9/16;FILM.crop(lab,clamp(HX-w/2,0,W-w),clamp(HY-h*.7,0,H-h),w,h)}else FILM.grab(lab)}});
FILM.done(4);
