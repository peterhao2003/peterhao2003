/* The owner (2026-12-25): "for the title animatio, make sure that the enemies eye glows match their current eye possiton". The glow of the eyes on the title page and at a mini boss's gate came from a
   table of fixed points, while the bodies breathe, nod and sway: it hung beside the eyes on all six. Now the painter of the face reports where the eyes are in this very picture (tlE), and the fire
   (eyeFire) is laid there. Checked: what the painters report is really the colour of the eyes in the picture they paint, for all six in many poses (idle, wind-up, walking, second phase); on the title
   page every guest's fire burns on as many eyes as he has, on a spot that the body itself has painted, all through his turn; at the gate the same */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);
 const N={warlord:1,archmage:2,golem:2,necro:2,duelist:1,champion:1};let ts=1e6;const frames=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
 rec('the painters report (tlE, foeEyes, eyeFire)',typeof tlE==='function'&&typeof foeEyes==='function'&&typeof eyeFire==='function');
 /* 1. the reported place has the colour of the eye */
 const z=8,c=document.createElement('canvas');c.width=200*z;c.height=160*z;const x=c.getContext('2d',{willReadFrequently:true});const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const T0=T,far={};let n=0;const bad=[];
 for(const k in N){for(const [s,ph,tel] of [['idle',1,''],['idle',2,''],['wind',1,'r'],['run',1,'']])for(const t of [3.1,3.6,4.2,5.05,6.4]){T=t;const C=rgb(k==='golem'&&ph>1?'#ff8a3a':MB[k].col);   /* the golem's core and eyes change their colour in the second phase */
   const o={t:k,x:0,y:0,vy:0,hp:1,mh:1,f:1,s,tm:.5,guard:0,a:1.7,cd:0,on:true,d:0,sc:1,mini:1,ph,phz:0,stuck:0,reach:80,ng:.6,hf:0,af:0,tel,sv:null,px:0,inv:0};
   x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.setTransform(z,0,0,z,100*z,140*z);onto(x,()=>eBody(o));const E=foeEyes(o);n++;if(E.length!==N[k]){bad.push([k,s,ph,t,'eyes '+E.length]);continue}
   for(const e of E){let best=1e9;for(let dx=-.6;dx<=.6;dx+=.3)for(let dy=-.6;dy<=.6;dy+=.3){const d=x.getImageData(Math.round((100+e[0]+dx)*z),Math.round((140+e[1]+dy)*z),1,1).data;best=Math.min(best,Math.hypot(d[0]-C[0],d[1]-C[1],d[2]-C[2]),Math.hypot(d[0]-255,d[1]-255,d[2]-255))}if(best>70)bad.push([k,s,ph,t,Math.round(best)])}}}T=T0;
 out.data.poses=n;rec('in '+n+' pictures of the six mini bosses every reported eye is the colour of the eye',!bad.length,bad.slice(0,14));
 /* 2. the title page */
 toTitle();frames(20);tlBuild();const f0=eyeFire;let L=[];eyeFire=function(ex,ey,w,r,col,q){const m=g.getTransform();L.push([m.a*ex+m.c*ey+m.e,m.b*ex+m.d*ey+m.f,g.canvas]);return f0.apply(this,arguments)};const want={count:2};Object.assign(want,N);const b2=[];let k2=0,dark=0;   /* dark: the Count comes up with his eyes shut and blinks once (2.7.0) */
 try{for(let i=0;i<TLN.length;i++){const k=TLN[i];if(k==='hydra')continue;let pr=null;for(let u=2.4;u<5.6;u+=.1){if(k==='count'&&tlCoEy(u)<.95){pr=null;dark++;continue}L=[];g.setTransform(S,0,0,S,0,0);tlScene(i*TLD+u,1);k2++;if(L.length!==want[k]){b2.push([k,+u.toFixed(1),'fires '+L.length]);continue}
   for(const [X,Y,cv2] of L){if(cv2!==TLS.L.c){b2.push([k,'elsewhere']);break}const d=cv2.getContext('2d').getImageData(Math.round(X),Math.round(Y),1,1).data;if(d[3]<250||d[0]+d[1]+d[2]<330)b2.push([k,+u.toFixed(1),Array.from(d)])}
   if(pr&&L.length===pr.length)L.forEach((p,j)=>{const m=Math.hypot(p[0]-pr[j][0],p[1]-pr[j][1])/TLS.L.q;if(m>26)b2.push([k,+u.toFixed(1),'jump '+m.toFixed(1)])});pr=L}}}finally{eyeFire=f0}
 out.data.title=k2;out.data.dark=dark;rec('on the title page every guest\'s fire burns on his own eyes in '+k2+' moments, and moves with them',!b2.length&&k2>200&&dark<9&&!TLS.err,{b2:b2.slice(0,12),err:TLS.err});
 /* 3. the gate */
 const g3=[];for(const [m,i] of [['warlord',4],['archmage',8],['golem',12],['necro',15],['duelist',18],['champion',21]]){readRun(1);startPlay();cut=null;const from={s:i-1,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false};setupStage(i-1,from);cut=null;setupStage(i,routeOpts(i)[0]);cut=null;window.__noCamp=0;scErr='';jnBegin(from,'jcGate');window.__noCamp=1;const e=cut&&cut.ey;if(!e||e.length!==N[m]||!e.every(q=>q.length===4&&Math.abs(q[0])<14&&q[1]<-34&&q[1]>-62))g3.push([m,e,scErr]);cut=null}
 rec('at the gates the silhouettes have as many eyes as their owners, in their faces',!g3.length,g3);
}catch(e){rec('test ran without throwing',false,String(e&&e.stack||e))}
finish()})();
