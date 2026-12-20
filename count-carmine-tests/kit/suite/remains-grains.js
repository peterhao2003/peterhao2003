/* the remains' grains (rmMake), checked against the rule rather than against an older build: a cell is a grain if a pixel in it is more than
   faint (alpha over 48), coloured by those pixels, charred; a cell with nothing but faint pixels is cleared at once; every other pixel stays as
   drawn. For drawn shapes (a soft glow, thin lines, stripes out to the edges), every mini boss and the Count, small and big, at scales 1, 1.75,
   2 and 2.75 (1.75 and 2.75 leave cells cut short at the right edge, and most leave some at the bottom). Each body is drawn once and that
   picture replayed into rmMake, so random numbers in a draw cannot make the picture and the remains differ */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;
 localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;arrived();
 /* the first call draws the body and keeps its picture; later calls draw that picture again, pixel for pixel */
 const replay=draw=>{let P=null;const f=()=>{if(!P){draw();const c=g.canvas;P=document.createElement('canvas');P.width=c.width;P.height=c.height;P.getContext('2d').drawImage(c,0,0)}
  else{g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(P,0,0);g.restore()}};f.pic=()=>P;return f};
 /* what the rule asks for, from the picture: the grains (cell -> colour), and the picture with the faint-only cells cleared */
 const want=(P,cs)=>{const W2=P.width,H2=P.height,d=P.getContext('2d').getImageData(0,0,W2,H2).data,px=new Uint8ClampedArray(d),gr=new Map();
  let faint=0,empty=0,edge=0;
  for(let gy=0;gy<H2;gy+=cs)for(let gx=0;gx<W2;gx+=cs){let n=0,a=0,r=0,gg=0,b=0;const ye=Math.min(H2,gy+cs),xe=Math.min(W2,gx+cs);
   for(let yy=gy;yy<ye;yy++)for(let xx=gx;xx<xe;xx++){const i=(yy*W2+xx)*4;if(d[i+3]>48){n++;r+=d[i];gg+=d[i+1];b+=d[i+2]}if(d[i+3])a++}
   if((xe-gx<cs||ye-gy<cs)&&a)edge++;
   if(n)gr.set(gx+','+gy,'rgb('+Math.round(r/n*.55+14)+','+Math.round(gg/n*.5+10)+','+Math.round(b/n*.5+14)+')');
   else if(a){faint++;for(let yy=gy;yy<ye;yy++)px.fill(0,(yy*W2+gx)*4,(yy*W2+xe)*4)}else empty++}
  return{gr,px,faint,empty,edge}};
 const C0={x:400,y:370,top:250,h:120},BD=[];
 BD.push({name:'a block',c:C0,draw:()=>{g.fillStyle='#a33';g.fillRect(360,250,80,120);g.beginPath();g.arc(400,228,30,0,7);g.fill();g.fillStyle='#222';g.fillRect(330,300,140,18)}});
 BD.push({name:'a soft glow',c:C0,draw:()=>{g.shadowColor='rgba(120,200,255,.9)';g.shadowBlur=18;g.fillStyle='#9cf';g.fillRect(380,300,40,12);g.shadowBlur=0;
  const rg=g.createRadialGradient(300,300,4,300,300,70);rg.addColorStop(0,'rgba(255,240,200,.3)');rg.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=rg;g.fillRect(220,220,160,160)}});
 BD.push({name:'thin lines',c:C0,draw:()=>{g.strokeStyle='#ddd';for(const [lw,a] of [[.5,.3],[.8,1.1],[1.3,2.2],[.6,-.4]]){g.lineWidth=lw;g.beginPath();g.moveTo(400,330);g.lineTo(400+Math.cos(a)*200,330-Math.sin(a)*120);g.stroke()}
  for(const al of [.08,.12,.17,.19,.21]){g.globalAlpha=al;g.fillStyle='#fff';g.fillRect(500+al*400,260,3,3)}g.globalAlpha=1}});
 BD.push({name:'stripes out to the edges',c:C0,draw:()=>{g.fillStyle='#c84';g.fillRect(-2000,300,6000,7);g.globalAlpha=.12;g.fillRect(-2000,320,6000,9);
  for(let i=0,x=-60;x<1400;i++,x+=3.3){g.globalAlpha=i%2?.1:1;g.fillRect(x,362,1.1,900)}g.globalAlpha=1}});
 for(const k of Object.keys(MINI))BD.push({name:'the '+MINI[k],setup:()=>{setupStage(+k);cut=null;gs.ev=null;const e=enemies.find(o=>o.mini);if(!e)return null;T=1.234;
  return{c:{x:e.x,y:e.y,top:e.y-150,h:150},draw:()=>drawE(e)}}});
 BD.push({name:'the Count',setup:()=>{setupStage(NS,routeOpts(NS)[0]);cut=null;gs.ev=null;if(!B)return null;T=1.234;return{c:{x:B.x,y:B.y,top:B.y-200,h:200},draw:()=>drawB()}}});
 const S0=S,bad=[],miss=[],tot={cases:0,grains:0,faint:0,empty:0,edge:0},t0=RM.t*RM.still,t1=RM.t*(RM.still+RM.go);let csBad=[],tBad=[];
 for(const bd of BD){let c=bd.c,draw=bd.draw;if(bd.setup){let s=null;try{s=bd.setup()}catch(e){miss.push(bd.name+': '+e);continue}if(!s){miss.push(bd.name+': not found');continue}c=s.c;draw=s.draw}
  for(const q of [1,1.75,2,2.75])for(const big of [0,1]){S=q;const tag=bd.name+' at '+q+(big?' big':'');try{
   const rp=replay(draw);rmMake(c,rp,RM.t,big);const P=rp.pic(),r=P&&rmMake(c,rp,RM.t,big);
   if(!r){miss.push(tag+': no remains');continue}
   if(r.q!==q||r.cs!==Math.max(2,Math.round(RM.g*q)))csBad.push(tag+': q '+r.q+' cs '+r.cs);
   const w=want(P,r.cs),got=r.cv.getContext('2d').getImageData(0,0,r.cv.width,r.cv.height).data;tot.cases++;tot.grains+=w.gr.size;tot.faint+=w.faint;tot.empty+=w.empty;tot.edge+=w.edge;
   let px=0,first=null;for(let i=0;i<got.length;i++)if(got[i]!==w.px[i]){px++;if(!first){const p=i>>2;first={x:p%r.cv.width,y:Math.floor(p/r.cv.width),got:Array.from(got.slice(p*4,p*4+4)),want:Array.from(w.px.slice(p*4,p*4+4))}}}
   const gm=new Map(r.gr.map(k=>[k.x+','+k.y,k.c]));let gb=0,gf=null;
   if(gm.size!==r.gr.length)gb++;
   for(const [k,v] of w.gr)if(gm.get(k)!==v){gb++;gf=gf||{cell:k,got:gm.get(k),want:v}}
   for(const k of gm.keys())if(!w.gr.has(k)){gb++;gf=gf||{cell:k,got:gm.get(k),want:'no grain'}}
   if(px||gb)bad.push({tag,px,first,grains:gb,gf,size:[r.cv.width,r.cv.height,r.cs]});
   for(let i=0;i<r.gr.length;i++){const k=r.gr[i];if(!(k.t>=t0-1e-9&&k.t<=t1+1e-9)||(i&&k.t<r.gr[i-1].t)){tBad.push(tag);break}}
  }catch(e){bad.push({tag,err:String(e&&e.stack||e)})}}}
 S=S0;out.data.tot=tot;
 rec('every body at every scale, small and big: a grain for each cell with a pixel more than faint, coloured by those pixels (charred)',tot.cases>=80&&!bad.some(b=>b.grains||b.err)&&!miss.length,{bad:bad.filter(b=>b.grains||b.err).slice(0,6),miss});
 rec('and the picture as drawn, but for the cells with nothing but faint pixels, which are cleared',tot.cases>=80&&!bad.some(b=>b.px||b.err)&&!miss.length,{bad:bad.filter(b=>b.px||b.err).slice(0,6),miss});
 rec('the grains are the right size for the scale (RM.g at scale 1)',!csBad.length,{csBad});
 rec('each grain goes between '+t0.toFixed(2)+' s and '+t1.toFixed(2)+' s, in the order they go',!tBad.length,{tBad});
 rec('each kind of cell was there: grains, faint pixels only, empty, and cells cut short at an edge holding something',tot.grains>0&&tot.faint>0&&tot.empty>0&&tot.edge>0,tot);
 /* nothing to crumble: the caller keeps its old ending */
 const se=scErr;S=1;
 const none=[rmMake(C0,()=>{},RM.t,0),rmMake(C0,()=>{g.globalAlpha=.15;g.fillStyle='#fff';g.fillRect(360,250,80,120);g.globalAlpha=1},RM.t,1),rmMake(C0,()=>{throw new Error('test')},RM.t,0)];
 S=S0;scErr=se;
 rec('no remains for a body with nothing drawn, only faint pixels, or a draw that fails',none.every(r=>r===null),{none:none.map(r=>r===null)});
 /* for the record, not checked: how long one call takes here (this browser has no GPU) */
 S=2;{const rp=replay(BD[0].draw);rmMake(C0,rp,RM.t,1);const ms=[];for(let i=0;i<5;i++){const t=performance.now();const r=rmMake(C0,rp,RM.t,1);r.cv.getContext('2d').getImageData(0,0,1,1);ms.push(+(performance.now()-t).toFixed(2))}out.data.msBigAt2=ms}S=S0;
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
