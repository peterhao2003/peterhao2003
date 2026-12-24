/* ocean-hydra-hall: the Hydra's massive hall (the owner, 2026-12-21: "see the whole hydra", "the arena to be massive", heads that match the body).
   The level is 2,000 wide; the whole beast is painted (nothing cut by an edge) and stands in the last screen; its body is solid while it lives;
   it sleeps until the hero comes into the hall; the sweep reaches as far as the neck; the camera looks ahead. And all three sea bosses, redrawn
   to look more menacing, draw through a whole fight and its end without an error. A beaten head drops off its neck (the owner: "the heads drop
   off and only a small part of the neck remains"): it sinks to the sea floor, lies there, dissolves, and attacks no more. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQF_ON!=='undefined')OQF_ON=0;   /* the beast's own death, without the hero's finishing move that comes before it since 2026-12-22 (ocean-finishers.js) */
 if(typeof OQ_PW!=='undefined'){OQ_PW.hp=[1,1];OQ_PW.d=[1,1]}   /* at the strength these checks were written for: the bosses' health and damage are 5 and 3.5 times that since 2026-12-22 (God 6 and 4.5; ocean-strength.js) */
 window.__oqOn=1;window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ocean=(L,quiet,x)=>{window.__noCamp=1;fresh(2);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=x||400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const kill=o=>{o.hp=1;hurtFoe(o,5,'X')};
 /* ---- 1. the hall and the picture of the whole beast ---- */
 let b=ocean(3,1),st=b.st;
 rec('the hall is 2,000 wide, the chest stands at '+OQH.BX+', five pillars, the last one beside the resting Biter',WW===2000&&OQH.W===2000&&OQH.BX===1480&&gs.oqPil.length===5&&OQH.HOME[0][0]-gs.oqPil[4].x>60&&OQH.HOME[0][0]-gs.oqPil[4].x<120,{WW,pil:gs.oqPil.map(p=>p.x)});
 {const c=oqhBodyCv(),x=c.getContext('2d'),w=c.width,h=c.height,d=x.getImageData(0,0,w,h).data;let x0=w,x1=-1,y0=h,edge=0;
  for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++)if(d[(yy*w+xx)*4+3]>40){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(xx===0||xx===w-1||yy===0)edge++}
  const q=w/c.lw;out.data.body={w:c.lw,h:c.lh,x0:x0/q,x1:x1/q,y0:y0/q};
  rec('the whole beast is painted: a picture '+c.lw+' wide, nothing cut by its left, right or top edge (painted from x '+(x0/q).toFixed(0)+' to '+(x1/q).toFixed(0)+', top '+(y0/q).toFixed(0)+')',c.lw===540&&edge===0&&x0/q>2&&x1/q>395&&x1/q<538&&y0/q>2,{edge,x0,x1,y0,q});
  {const c=hbTailCv(),x=c.getContext('2d'),w=c.width,h=c.height,d=x.getImageData(0,0,w,h).data;let n=0,e=0;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++)if(d[(yy*w+xx)*4+3]>40){n++;if(yy===0||xx===w-1)e++}
   rec('its tail is a picture of its own (since 2026-12-22 it can dive into the sand): painted, not cut at its top or right',n>w*h*.1&&e===0,{n,e,w,h})}
  rec('it stands in the last screen of the hall: from the chest to the wall is less than one screen ('+(OQH.W-OQH.BX)+' px), and the resting heads are in it too',OQH.W-OQH.BX<W-200&&OQH.HOME.every(p=>p[0]>OQH.W-W+40),{})}
 rec('heads and necks are drawn '+OQH.HS+' times larger, and a head can be hit as large as it looks (radius '+b.tg[0].oqr+')',OQH.HS===1.5&&OQH.R===44&&b.tg.every(o=>o.oqr===44),{r:b.tg.map(o=>o.oqr)});
 /* ---- 2. the body is solid while it lives ---- */
 b=ocean(3,1,OQH.XR-40);keys();K.d=1;run(2.5);const xs=P.x;keys();
 rec('swimming right, the hero stops at the body (x '+xs.toFixed(0)+', the bound is '+OQH.XR+')',xs<=OQH.XR+.01&&xs>OQH.XR-6,{xs});
 {const d0=P.dcd;P.x=OQH.XR-20;P.dcd=0;K.d=1;D.c=.15;run(.8);keys();rec('a dash does not carry the hero into it either',P.x<=OQH.XR+.01,{x:P.x})}
 for(const o of b.tg)kill(o);run(.1);P.x=OQH.XR-10;keys();K.d=1;run(3);keys();
 rec('beaten (scenes off): the way to the right edge is free (x '+P.x.toFixed(0)+')',cleared&&P.x>OQH.XR+150,{x:P.x,cleared});
 /* ---- 3. it sleeps until the hero has come into the hall ---- */
 b=ocean(3,0,400);st=b.st;const T0=gs.oqT;run(20,()=>{P.x=400;P.hp=P.mh});
 rec('the hero waits at x 400 for 20 s: no attack, the Hydra has not woken, the air clock runs',gs.oqW.length===0&&!st.in&&st.cd>=3.19&&Math.abs(T0-gs.oqT-20)<.1,{n:gs.oqW.length,in:st.in,cd:st.cd,dt:T0-gs.oqT});
 P.x=OQH.SEE+4;step(DT);const woke=st.in===1,said=/The Hydra!/.test(msg.t);let t1=null;run(5,t=>{P.x=OQH.SEE+4;P.hp=P.mh;if(gs.oqW.length){t1=t;return true}});
 rec('at x '+OQH.SEE+' it wakes (the banner names it) and its first attack starts '+(t1===null?'never':t1.toFixed(2))+' s later (3.2)',woke&&said&&t1!==null&&t1>3&&t1<3.4,{woke,said,t1});
 {let n=0;run(12,()=>{P.x=300;P.hp=P.mh;n=Math.max(n,gs.oqW.length)});rec('once awake it stays awake when the hero flees to the far end',n>0&&st.in===1,{n})}
 /* ---- 4. the sweep reaches as far as the neck ---- */
 b=ocean(3,1,400);   /* a new fight: she stands at the wall again (she walks, see ocean-hydra-walk) */
 for(const [x,hit] of [[OQH.BX-OQH.SWP-30,0],[OQH.BX-OQH.SWP+30,1],[OQH.BX-200,1],[OQH.XR,1]]){b=ocean(3,1,x);st=b.st;P.hurt=0;oqhGo(b,st.hd[0],'sweep');const w=gs.oqW[0],x0=w.x,w0=w.w;run(3,()=>{P.x=x;P.y=G;P.vy=0;return !!w.done&&!(w.last>0)});
  rec('sweep: a hero on the floor at x '+x+' is '+(hit?'hit':'out of its reach'),w.done&&w.res===hit&&x0===OQH.BX-OQH.SWP&&w0===OQH.SWP+40,{res:w.res,x0,w0})}
 /* ---- 5. the camera looks ahead in this hall only ---- */
 {b=ocean(3,1);const at=x=>{P.x=x;return oqLead()};let mono=1,last=-1;for(let x=30;x<=OQH.XR;x+=10){const v=at(x)+x;if(v<last)mono=0;last=v}
  const tc=x=>{P.x=x;return clamp(P.x-W/2+oqLead(),0,WW-W)};
  rec('no look ahead in the far half (x 400: '+at(400)+'), 250 px near the beast (x 1000: '+at(1000)+'), and the camera never moves back as the hero swims on',at(400)===0&&at(500)===0&&at(1000)===250&&at(OQH.XR)===250&&mono===1,{a:at(400),b:at(1000),mono});
  rec('from x 1,350 on the camera shows the last screen: the whole beast (target '+tc(1350)+' of '+(WW-W)+'); at the pillar before it the tail is all but in ('+tc(1310)+')',tc(1350)===WW-W&&tc(OQH.XR)===WW-W&&tc(1310)>=WW-W-45,{a:tc(1350),b:tc(1310)});
  mode='pause';const pz=at(1200);mode='play';ocean(1,1);const l1=at(900);fresh(2);keys();setupStage(3,{s:3,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;const land=at(900);
  rec('none of it outside play, in sea level 1, or on land',pz===0&&l1===0&&land===0,{pz,l1,land})}
 /* ---- 6. a part of the trident never drops inside the body ---- */
 {b=ocean(3,1,1300);st=b.st;const h=st.hd[0];h.x=OQH.BX+60;h.o.x=h.o.oqx=OQH.BX+60;kill(b.tg[0]);const d=gs.oqDr[0];
  rec('a head beaten while it is back over the chest drops its part where the hero can reach it (x '+(d&&d.x)+')',!!d&&d.x<=OQH.XR-12,{x:d&&d.x})}
 /* ---- 7. the defeat scene: the heads fall in front of the chest ---- */
 {b=ocean(3,1,1300);st=b.st;kill(b.tg[0]);kill(b.tg[1]);st.cd=1e9;run(.3);window.__noCamp=0;kill(b.tg[2]);const on=!!SCN;run(2.25);const hs=st.hd.map(h=>[Math.round(h.x),Math.round(h.y)]);
  rec('scene: the three heads lie on the sea floor before the chest ('+hs.map(q=>q.join(',')).join(' / ')+')',on&&hs.every(q=>q[0]>OQH.BX-200&&q[0]<OQH.BX+40&&q[1]>G-50&&q[1]<=G)&&!oqErr&&!scErr,{on,hs,oqErr,scErr});
  run(8,()=>!SCN);run(.1);window.__noCamp=1}
 /* ---- 8. the three bosses in their new looks: a fight, the second half of it, and the end, drawn without an error ---- */
 for(const L of [1,2,3]){b=ocean(L,0,L===3?1250:400);let n=0;const dr=()=>{if(n++%6===0){fade=0;draw()}};
  run(7,()=>{P.hp=P.mh;if(L===3)P.x=1250;dr()});
  for(const o of b.tg)if(!o.dead&&!o.inv)o.hp=Math.max(1,Math.round(o.mh*.35));run(.2,dr);if(L===3){kill(b.tg[0]);run(.3,dr);kill(b.tg[1])}
  run(7,()=>{P.hp=P.mh;if(L===3)P.x=1250;dr()});
  window.__noCamp=0;for(const o of b.tg)if(!o.dead)kill(o);const on=!!SCN;run(9,()=>{dr();return !SCN});run(2,dr);window.__noCamp=1;cut=null;
  rec('sea level '+L+' ('+b.nm+'): '+n+' steps of a fight and its defeat scene drawn, no error',on&&n>1500&&!oqErr&&!scErr&&!(window.__errs&&window.__errs.length),{on,n,oqErr,scErr,errs:window.__errs})}
 /* ---- 9. a beaten head drops off its neck; a stump stays; it attacks no more ---- */
 {b=ocean(3,1,1300);st=b.st;const h=st.hd[0],y0=h.y,hold=()=>{P.x=1300;P.y=G;P.hp=P.mh};kill(b.tg[0]);
  rec('a beaten head is off its neck at once, and the next head wakes',h.m===2&&!h.att&&st.hd[1].m===1&&st.stg===2,{m:h.m,att:h.att,stg:st.stg});
  let tl=null;run(3,t=>{hold();if(h.ld&&tl===null){tl=t;return true}});
  rec('it sinks to the sea floor in front of the chest (down after '+(tl===null?'never':tl.toFixed(2))+' s, at x '+h.x.toFixed(0)+')',tl!==null&&tl<2&&Math.abs(h.y-(G-HBLIE[0]))<.01&&h.x<=OQH.BX-40+.01&&h.y>y0,{tl,x:h.x,y:h.y,y0});
  run(OQH.LIE-.1,hold);const lying=!h.gone&&h.al===1;run(OQH.FADE+.3,hold);
  rec('it lies there '+OQH.LIE+' s, then dissolves within '+OQH.FADE+' s',lying&&h.gone===1,{lying,gone:h.gone,al:h.al});
  st.cd=0;const hs=new Set();run(40,()=>{hold();for(const q of st.hd)if(q.a)hs.add(q.i)});
  rec('in the next 40 s only the awake head attacks: a head that has dropped off attacks no more',hs.size===1&&hs.has(1),{hs:[...hs]});
  fade=0;let err='';try{draw()}catch(e){err=String(e)}rec('the stump and the other heads draw without an error',!err&&!oqErr,{err,oqErr});
  st.cd=1e9;gs.oqW=[];kill(b.tg[1]);run(.2,hold);kill(b.tg[2]);run(.1,hold);
  rec('scenes off: the last head stays on its neck as the beast is beaten, so it crumbles as it stands',st.hd[2].m===2&&st.hd[2].att===1&&st.hd[1].att===0&&cleared,{att:st.hd[2].att,cleared});
  rec('no attack of a wounded head is left in the game',!OQH.A.wbite&&!OQH.A.bolt&&!OQH.WPAT&&!OQH.BACK,{})}
 out.data.oqErr=oqErr||undefined;out.data.scErr=scErr||undefined;rec('no error inside an oq hook or a scene',!oqErr&&!scErr,oqErr+scErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
