window.__boss='warlord';window.__bx=500;window.__by=210;window.__hx=380;window.__len=4.4;window.__zw=0;window.__ev=.25;
/* a finisher filmed: window.__boss (mini type or 'count'), __w weapon (default 2), __bx/__hx/__by positions, __of boss facing, __len seconds,
   __ev seconds between pictures, __zw zoom window width (0 = whole screen only), __pair 1 = each moment twice (whole screen, then zoomed on the focus) */
const BT=window.__boss||'warlord';
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;
let o;const BX=window.__bx||560,HX=window.__hx||480;
if(BT==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=BX;B.y=window.__by||G-34;B.ph=3;B.guard=0;o=B;P.x=HX}
else{const s=+Object.keys(MINI).find(k=>MINI[k]===BT);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=BX;o.y=window.__by||G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;if(window.__of)o.f=window.__of;P.x=HX}
P.y=window.__hy||G;P.on=P.y===G;P.f=window.__hf||1;const w=window.__w===undefined?2:window.__w;SAVE.wf[w]=1;P.w=w;stats();fade=0;eshots=[];zones=[];
FILM.play(.6);if(window.__by&&BT!=='count'){o.y=window.__by;o.x=BX;o.vy=0}if(window.__hy0){P.y=window.__hy0;P.on=false;P.vy=0}window.__noCamp=0;o.hp=1;hurtFoe(o,999,'H');
const len=window.__len||(BT==='count'?5.4:4.4),ev=window.__ev||.2,zw=window.__zw===undefined?400:window.__zw;
let t=0,next=window.__from||0,hs=0;const tl=()=>(SCN?SCN.t:-1);
/* the screen point of world point X,Y through the scene's zoom (as scCam does) */
const scr=(X,Y)=>{const s=SCN;if(!s)return[X-cam,Y-camY];const z=1+(s.zs-1)*clamp((s.d-s.t)/.4,0,1);if(z<=1.002)return[X-cam,Y-camY];
 const qx=clamp(s.fxs-cam,W/2/z,W-W/2/z),qy=clamp(s.fys-camY,H/2/z,H-H/2/z);return[(X-cam-qx)*z+W/2,(Y-camY-qy)*z+H/2]};
const zx0=(P.x+o.x)/2,zy0=(BT==='count'?G:o.y)-(window.__zup||50);
while(t<len){if(window.__each)window.__each(t);FILM.play(1/60);t+=1/60;if(hst>0)hs++;
 if(t>=next-1e-9){const L=BT+' '+t.toFixed(2)+' sc='+tl().toFixed(2)+(hst>0?' HST':'')+(shake>3?' sh'+Math.round(shake):'')+(flash>.05?' fl'+flash.toFixed(2):'');
  if(!zw)FILM.grab(L);
  else{const z=SCN?1+(SCN.zs-1)*clamp((SCN.d-SCN.t)/.4,0,1):1,q=SCN&&!window.__fixz?scr(SCN.fxs,SCN.fys+(window.__zdy||0)):scr(zx0,zy0),w=zw*z;FILM.crop(L,clamp(q[0]-w/2,0,W-w),clamp(q[1]-w*9/32,0,H-w*9/16),w,w*9/16)}
  next+=ev}}
if(typeof scErr!=='undefined'&&scErr)window.__errs.push('scErr '+scErr);
window.__errs.push('info: SCN '+(SCN?'still on':'null')+' PZ '+(PZ?'set':'null')+' hstFrames '+hs);
FILM.done(window.__cols||4);
