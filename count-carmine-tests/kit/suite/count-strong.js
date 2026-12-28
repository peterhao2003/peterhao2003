/* The owner (2026-12-28): "make count's chest and legs more buff". Checked on his own painters, each alone on an empty picture: the body of his coat is widest at the chest, more than twice as wide as the waist
   (it was 1.6 times); thighs and calves are thick; his shoulders and upper arms are round and strong; closed, his cloak is no wider at the floor than a little more than at the shoulders (a bell looks fat, above
   all when he is a shadow); and he did not grow: his height is what it was */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];for(let i=0;i<400&&B.s==='intro';i++)step(1/120);
 const q=8,c=document.createElement('canvas');c.width=160*q;c.height=130*q;const x=c.getContext('2d',{willReadFrequently:true}),p={C:k=>k,m:0,t:1,fl:1,ex:0,dz:0,dr:1,wr:0};
 /* paints f, then says how wide the painted part is at height y (in the measure f draws in) */
 const on=f=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,c.width,c.height);x.setTransform(q,0,0,q,80*q,70*q);onto(x,()=>{g.lineWidth=1.5;g.lineJoin='round';f()});const d=x.getImageData(0,0,c.width,c.height).data;
  return y=>{const Y=Math.round((70+y)*q);let a=1e9,b=-1;for(let X=0;X<c.width;X++)if(d[(Y*c.width+X)*4+3]>200){a=Math.min(a,X);b=Math.max(b,X)}return b<0?0:Math.round((b-a)/q*10)/10}};
 const kn=cnKn([-.1,.06,.17,.05],CNLK,1,0,34),co=on(()=>cnCoat(p,0,0,0,kn)),ch=Math.max(...[-30,-28,-26,-24].map(co)),wa=co(-10.4),th=co(5);out.data.coat={chest:ch,waist:wa,thighs:th};
 rec('his chest is more than twice as wide as his waist, and wider than his legs',ch>31&&ch>wa*2&&th<ch,out.data.coat);
 const lg=on(()=>cnLegH(p,0,1,0,0,0,0)),lh=on(()=>cnLeg(p,0,1,0,0,0,0)),L={thigh:lg(6),calf:lg(20),hoverThigh:lh(6),hoverCalf:lh(17)};out.data.legs=L;rec('strong thighs and calves, standing and hovering',L.thigh>12.5&&L.calf>10.5&&L.hoverThigh>11.5&&L.hoverCalf>9.5,L);
 const ar=on(()=>cnArm(p,0,0,0,22,9,0,0)),A={shoulder:Math.max(ar(0),ar(1),ar(2)),forearm:ar(14)};out.data.arm=A;rec('round shoulders, thick arms',A.shoulder>9&&A.forearm>5.5,A);
 const W1={cw:0,cw2:0,lift:0,wr:1,tr:0},cl=on(()=>{cnCloak(Object.assign({},p,{wr:1}),W1);cnDrape(Object.assign({},p,{wr:1}),W1)}),K={shoulders:Math.max(cl(-28),cl(-26),cl(-24)),floor:cl(22)};out.data.cloak=K;rec('closed, the cloak hangs nearly straight from his shoulders',K.floor<K.shoulders*1.3&&K.shoulders>32,K);
 /* all of him: as tall as ever. The top of his hair is measured without the points of the collar */
 const all=(()=>{const k=Object.assign({},B),T0=T,on0=typeof CNSH==='object'?CNSH.on:0;if(typeof CNSH==='object')CNSH.on=0;const f0=cnCollar;cnCollar=()=>{};let r;try{r=on(()=>{Object.assign(B,{s:'scx',t:1,ph:1,x:0,y:0,base:0,f:1,hf:0,guard:0,stuck:0});T=1;drawB.gh=1;drawB.nb=1;CBG=null;drawB()});let top=0;for(let y=-60;y<0;y+=.25)if(r(y)>4){top=y;break}let sole=0;for(let y=45;y>0;y-=.25)if(r(y)>4){sole=y;break}return[top,sole]}finally{cnCollar=f0;drawB.gh=0;drawB.nb=0;T=T0;for(const n in B)if(!(n in k))delete B[n];Object.assign(B,k);if(typeof CNSH==='object')CNSH.on=on0}})();
 out.data.tall=all;rec('he did not grow: about 71 units from his hair to his soles',all[1]-all[0]>66&&all[1]-all[0]<76,all);
}catch(e){rec('test ran without throwing',false,String(e&&e.stack||e))}
finish()})();
