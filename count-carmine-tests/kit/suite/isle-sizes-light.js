/* things in their right size, and the scenery's light (the owner, 2026-12-23: "these trees are super small which makes no sense. either remove them or make them big or swap the plants",
   of the frames on the bridge: "maybe swap for tourches or lanterns on sticks", "on top"; "can you make the overall lighting slighty darker so it is easier to see the moves").
   Checked on every theme and with several layouts of ledges: no tree stands at the path that is smaller than a tree, lamps and torches are half as tall again as the hero and no ledge
   hangs over them; only the scenery is shaded, the brighter it is the more, never the sun, the hero, the foes */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;const near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6),keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.oq=4;SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;keys();
 const isle=(t,s,def)=>{setupStage(s,Object.assign({s,kind:'normal',goal:'clear',th:t,name:t,haz:'',chest:false,forge:false},def));cut=null;gs.ev=null;fade=0;enemies=[];keys()};
 const TH=Object.keys(IZT);
 /* 1. sizes: every painter of a tree, a stump, a lamp or a torch is watched while the ground is painted */
 {const LOG=[],names=['jxPine','jxDead','izLamp','izTorch','izSnag','izFence','izWBush','izWGrass'],old={};let on=0;for(const n of names){old[n]=window[n];const f=window[n];window[n]=function(a,b,c,d,e){if(on){const M=typeof a==='object';LOG.push([n,M?b:a,M?c:b,M?(n==='izSnag'?e:d):c])}return f.apply(this,arguments)}}
  const small=[],over=[],cnt={},where={};try{for(const t of TH)for(const s of [2,5,9,14])for(const k of ['normal','rest']){if(k==='rest'&&s!==5)continue;isle(t,s,k==='rest'?{kind:'rest',goal:'rest'}:{});LOG.length=0;on=1;try{izGround()}finally{on=0}
    for(const [n,x,y,h] of LOG){cnt[n]=(cnt[n]||0)+1;(where[n]=where[n]||{})[t]=1;if((n==='jxPine'||n==='jxDead')&&h<150)small.push([t,s,n,Math.round(h)]);if(n==='izSnag'&&(h<34||h>72))small.push([t,s,n,Math.round(h)]);
     if(n==='izLamp'||n==='izTorch'){if(h<84&&k!=='rest')small.push([t,s,n,Math.round(h)]);if(h>70)for(const p of PL)if(p.y>G-h-14&&p.y<G-4&&x>p.x-20&&x<p.x+p.w+20)over.push([t,s,n,Math.round(x),p.x,p.y-G])}}}}
  finally{for(const n of names)window[n]=old[n]}
  out.data.things=cnt;for(const n in where)where[n]=Object.keys(where[n]).join(' ');out.data.where=where;rec('no small tree, lamp or torch stands at the path of any island ('+Object.values(cnt).reduce((a,b)=>a+b,0)+' things looked at)',!small.length&&(cnt.izLamp||0)>10&&(cnt.izTorch||0)>2,{small:small.slice(0,10),cnt});rec('no lamp or torch runs into a ledge that hangs over it',!over.length,over.slice(0,8))}
 {const bad=[];for(const t of ['quarry','volcano','castle']){isle(t,9);draw();for(const l of IZL)if(l.length>6&&!(l[6]>4&&l[7]>8&&l[1]<=0))bad.push([t,l.slice(0,3)])}rec('every torch has a flame of its own size that is painted while you play',!bad.length,bad)}
 /* 2. light */
 {const no=TH.filter(t=>!(ZLB[t]>=0)),lv=[1,2,3].filter(l=>!(ZLO[l]>0)),K0=[];for(const t of TH){isle(t,5);draw();const s=zlShade();K0.push([t,ZLB[t],s?+s.k.toFixed(3):0])}K0.sort((a,b)=>a[1]-b[1]);let up=1;for(let i=1;i<K0.length;i++)if(K0[i][1]>K0[i-1][1]+6&&K0[i][2]<K0[i-1][2]-.03)up=0;out.data.shade=K0;
  rec('every theme and every sea level has its number, the castle gets no shade, the brighter an island the more',!no.length&&!lv.length&&up===1&&K0[0][0]==='castle'&&K0[0][2]===0&&K0.slice(1).every(q=>q[2]>0&&q[2]<=.5),{no,lv,K0})}
 {const lum=(X,Y,w,h)=>{const d=cv.getContext('2d').getImageData(X*S,Y*S,w*S,h*S).data;let a=0,n=0;for(let i=0;i<d.length;i+=16){a+=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];n++}return a/n/2.55},S0=zlShade,R={},bad=[];
  const look=(t,off)=>{if(off)zlShade=()=>null;try{isle(t,9);PL=[];P.x=-400;cam=300;for(const c of ['far','m1','mi'])if(BGC&&BGC[c])BGC[c]=null;izBg();izGround();draw();return[lum(120,120,560,210),lum(120,386,560,40)]}finally{zlShade=S0}};
  for(const t of ['snow','meadow','night','grave']){const a=look(t,1),b=look(t,0);R[t]=[a.map(Math.round),b.map(Math.round)];const q=b[0]/a[0];if(!(t==='grave'?q>.9&&q<=1.001:t==='night'?q>.8&&q<.97:q>.66&&q<.86)||b[1]>a[1]+.5)bad.push([t,+q.toFixed(2)])}out.data.light=R;
  rec('a bright island has about a quarter less light behind the fighters, a dark one hardly less',!bad.length,{bad,R})}
 {const S0=zlShade,far=(t,off)=>{if(off)zlShade=()=>null;try{isle(t,9);if(BGC)BGC.far=null;izBg();const c=BGC.far.cv,u=BGC.su,x=document.createElement('canvas');x.width=c.width;x.height=c.height;const q=x.getContext('2d',{willReadFrequently:true});q.drawImage(c,0,0);const l=(a,b)=>{const d=q.getImageData(clamp(a*c.width,0,c.width-3)|0,clamp(b*c.height,0,c.height-3)|0,3,3).data;return(d[0]+d[1]+d[2])/3};return{u:u&&u.slice(),sun:u?l(u[0],u[1]):0,sky:l(u&&u[0]>.5?.12:.88,.3)}}finally{zlShade=S0}},bad=[],R={};
  for(const t of TH){const a=far(t,1);if(!a.u||!(a.u[1]>0))continue;const b=far(t,0);R[t]=[a.sun|0,b.sun|0,a.sky|0,b.sky|0];if(b.sun<a.sun-6||!(b.sky<a.sky))bad.push(t)}out.data.sun=R;rec('sun and moon keep their full light, the sky beside them does not',Object.keys(R).length>4&&!bad.length,{bad,R})}
 {const S0=zlShade,da=drawAmb,shot=off=>{if(off)zlShade=()=>null;drawAmb=()=>{};/* a snowflake in front of him, in one try of ten, was taken for another colour */try{isle('snow',9);PL=[];SAVE.race='human';P.x=700;P.y=G;P.on=true;cam=300;const o=mk('zombie',790,G,{});enemies=[o];o.gxn=1;T=50;izBg();izGround();draw();const d=cv.getContext('2d'),q=(X,Y,w,h)=>Array.from(d.getImageData(X*S,Y*S,w*S,h*S).data);return[q(P.x-cam-6,G-36,12,14),q(790-cam-5,G-40,10,12)]}finally{zlShade=S0;drawAmb=da}},a=shot(1),b=shot(0),same=(p,q)=>{let n=0;for(let i=0;i<p.length;i+=4)if(Math.abs(p[i]-q[i])+Math.abs(p[i+1]-q[i+1])+Math.abs(p[i+2]-q[i+2])<9)n++;return n*4/p.length},R=[same(a[0],b[0]),same(a[1],b[1])];
  rec('the hero and the foes keep their colours',R[0]>.95&&R[1]>.95,R)}
 rec('nothing broke',!scErr&&!window.__errs.length,[scErr,window.__errs]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
