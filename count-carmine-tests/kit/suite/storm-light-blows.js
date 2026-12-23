/* the light attacks of Storm's Rage (the owner, 2026-12-24: "can you make stomr rage's light atks more intense"): stronger lightning, the floor takes it too, the game holds its breath
   and jolts when a blow bites. Only the look, the shake and the sound changed: damage, reach and time are the old ones, a blow that misses holds nothing, and nothing of it is left behind */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;window.__srOn=1;const DT=1/60,keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0},SND=[],sfx0=sfx;sfx=function(n,o){SND.push(n);return sfx0(n,o)};
 const fresh=(haz)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[7,0];SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;
  setupStage(9,{s:9,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:haz||'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;enemies=[];chests=[];zones=[];eshots=[];PL=[];P.w=7;P.bo={};stats();P.crit=0;P.mh=P.hp=5000;P.x=800;P.y=G;P.on=true;P.vx=P.vy=0;P.f=1;P.cds=P.cds.map(()=>0);P.hurt=0;P.lat=9;P.srX=null;P.dg=2;goalStep=()=>{};keys();SLF.length=0;hst=shake=0;SND.length=0};
 const foe=x=>{const o=mk('zombie',x,G,{});o.hp=o.mh=1e5;o.rev=1;o.guard=0;o.s='idle';o.tm=99;enemies.push(o);return o};
 let ts=1e6;const fr=()=>{P.hp=P.mh;ts+=1000/60;frame(ts)};
 /* one light blow, sv 0..2; f looks at the game after each picture. hst is let go by itself */
 const blow=(sv,f)=>{P.cmb=sv-1;P.lat=sv?0:9;swingStart('L');let n=0,did=-1,t0=T;for(;n<90&&P.act;n++){fr();if(P.did&&did<0)did=P.e;if(f)f(did>=0)}return{t:+(T-t0).toFixed(3),did:+did.toFixed(3),sv:P.sv}};
 /* 1. the numbers */
 {const w=WP[7].L;fresh();const at=[-40,-10,50,99,106],F=at.map(d=>foe(P.x+d)),h=F.map(o=>o.hp);const b=blow(0,()=>{for(const [i,o] of F.entries()){o.x=P.x+at[i];o.s='idle';o.tm=99}});const d=F.map((o,i)=>+((h[i]-o.hp)/P.mul).toFixed(2));out.data.num={w:[w.d,w.t,w.h,w.r],d,b};
  rec('a light blow still does 13 to whoever stands from a little behind him to 100 ahead, and takes the old time',w.d===13&&w.t===.4&&w.h===.15&&w.r===80&&d.join()==='0,13,13,13,0',out.data.num)}
 /* 2. it holds and jolts only when it bites, more with every blow */
 {const H=[],M=[];for(let sv=0;sv<3;sv++){fresh();const o=foe(P.x+55);let hs=0,sh=0;blow(sv,did=>{if(did){hs=Math.max(hs,hst);sh=Math.max(sh,shake)}});H.push([+hs.toFixed(3),+sh.toFixed(1),SND.includes('sr_crack')]);
   fresh();hs=sh=0;blow(sv,did=>{if(did){hs=Math.max(hs,hst);sh=Math.max(sh,shake)}});M.push([+hs.toFixed(3),+sh.toFixed(1),SND.includes('sr_crack')])}out.data.jolt={H,M};
  rec('when a blow bites the game stands still for a moment, the picture shakes and it cracks, the third most of all',H.every(q=>q[0]>=.02&&q[0]<=.07&&q[1]>=3&&q[1]<=10&&q[2])&&H[2][1]>H[0][1],H);rec('a blow into the air holds nothing and does not crack',M.every(q=>q[0]===0&&q[1]<1&&!q[2]),M)}
 /* 3. lightning in the floor: on a floor only, on the spot it was drawn, and gone soon */
 {const L=[];for(let sv=0;sv<3;sv++){fresh();let n=0,ok=1;blow(sv,()=>{n=Math.max(n,SLF.length);for(const f of SLF)if(zbOn(f.x,f.y)!==f.y||Math.abs(f.x-P.x)>100)ok=0});L.push([n,ok])}for(let i=0;i<30;i++)fr();const left=SLF.length;
  fresh();P.y=G-190;P.on=false;P.vy=-60;let air=0;blow(0,()=>{air=Math.max(air,SLF.length)});fresh();GX0=0;P.x=16;P.f=-1;let edge=0;blow(0,()=>{for(const f of SLF)if(zbOn(f.x,f.y)===null)edge++});out.data.floor={L,left,air,edge};
  rec('the first and the third blow send lightning into the floor, both sides at the third; it lies on a floor and is gone within half a second',L[0].join()==='1,1'&&L[2].join()==='2,1'&&L[1][1]===1&&left===0&&edge===0,out.data.floor);rec('high in the air there is no floor to take it',air===0,air)}
 /* 4. the same picture twice, no dice in the painters, nothing left in the pen */
 {const src=[slArc,slBolt,slHead,slBlow,slLand,slFoot].map(String).join('\n');rec('its painters throw no dice',!/\brnd\(|Math\.random/.test(src));fresh();foe(P.x+55);P.cmb=1;P.lat=0;swingStart('L');for(let i=0;i<60&&!P.did;i++)fr();fr();const nu={};for(const k in P)if(typeof P[k]==='number')nu[k]=P[k];
  const pic=()=>{const [c,x]=mkCv(W,H);let st=null;onto(x,()=>{Object.assign(P,nu);g.save();g.translate(-cam,0);drawP();slFoot();st=[g.globalAlpha,g.globalCompositeOperation];g.restore()});const d=x.getImageData(0,0,c.width,c.height).data;let h=0,m=0;for(let i=0;i<d.length;i++){h=(h*31+d[i])>>>0;if(d[i])m++}return[h,m,st.join()]};const n0=SLF.length,a=pic(),b=pic();out.data.pic=[a,b];rec('one moment painted twice is one picture, and the pen is as it was',a[0]===b[0]&&a[1]>2000&&a[2]==='1,source-over'&&SLF.length===n0,[a,b])}
 /* 5. not for his fists while the axe is away */
 {fresh();P.srX={x:P.x+400,y:G-40,vx:0,vy:0,s:'floor',t:0,a:0};foe(P.x+30);let n=0;const w0=mvW();P.cmb=-1;P.lat=9;swingStart('L');for(let i=0;i<40&&P.act;i++){step(DT);n=Math.max(n,SLF.length)}rec('while the axe is away his punches have no lightning',w0===4&&n===0&&!SND.includes('sr_crack')&&!(P.srLit>0),{w0,n})}
 rec('no error',!window.__errs.length&&!scErr,[window.__errs,scErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
