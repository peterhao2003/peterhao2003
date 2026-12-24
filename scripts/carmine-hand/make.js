/* make.js: turns the pen strokes of glyphs.js into a TrueType font, drawn with a broad nib on rough paper; every letter in VAR versions that take turns (calt) */
function hgRng(seed){let a=(seed*2654435761)>>>0||1;return()=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return a/4294967296}}
function hgFont(o){   // o: {w nib width, t nib thickness, ang nib angle, slant, vars, name, rough}
 const UPM=1000,ASC=860,DSC=-280,K=.6,PADX=260,CW=1500,CH=1260,OY=880;   /* canvas dots per unit K; the pen's 0,0 lies at PADX,OY (units) */
 const cv=document.createElement('canvas');cv.width=CW*K;cv.height=CH*K;const x=cv.getContext('2d',{willReadFrequently:true});
 const noise=(()=>{const N=256,T=new Float32Array(N*N),r=hgRng(77);for(let i=0;i<N*N;i++)T[i]=r()*2-1;const g=(i,j)=>T[(i&255)+(j&255)*N],s=t=>t*t*(3-2*t);
  return(u,v)=>{const i=Math.floor(u),j=Math.floor(v),a=s(u-i),b=s(v-j);return(g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b}})();
 const spline=P=>{const R=[];if(P.length<2)return P;const q=[[2*P[0][0]-P[1][0],2*P[0][1]-P[1][1]],...P,[2*P[P.length-1][0]-P[P.length-2][0],2*P[P.length-1][1]-P[P.length-2][1]]];
  for(let i=1;i<q.length-2;i++){const p0=q[i-1],p1=q[i],p2=q[i+1],p3=q[i+2],n=Math.max(6,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/5));
   for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;R.push([0,1].map(d=>.5*((2*p1[d])+(-p0[d]+p2[d])*t+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*t2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*t3)))}}
  R.push(P[P.length-1]);return R};
 function draw(def,sd){const r=hgRng(sd),j=(m)=>(r()+r()-1)*m,tl=j(.02),sc=1+j(.022),sy=1+j(.02),dy=j(7);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.fillStyle='#000';
  for(const part of def.split('|')){const press=.96+j(.1);let first=true;const sub=part.split('/');
   sub.forEach((st,si)=>{let P=st.trim().split(/\s+/).map(q=>q.split(',').map(Number)).map(q=>[q[0]+(si===0||1?j(9):0),q[1]+j(9)]);if(P.length===1)P.push([P[0][0]+6,P[0][1]-4]);
    const C=spline(P),n=C.length;
    for(let i=0;i<n;i++){let[a,b]=C[i];b=b*sy+dy;a=a*sc+b*(o.slant+tl);const u=i/(n-1||1),pr=press*(.93+.1*Math.sin(u*3.1+sd%5))*(si===sub.length-1&&u>.86?1-(u-.86)*2.2:1)*(si===0&&u<.06?1.06:1);
     x.setTransform(K,0,0,-K,PADX*K,OY*K);x.translate(a,b);x.rotate(o.ang);x.beginPath();x.ellipse(0,0,o.w/2*pr,o.t/2*(.9+.1*pr),0,0,7);x.fill()}})}
  x.setTransform(1,0,0,1,0,0);return x.getImageData(0,0,cv.width,cv.height)}
 function trace(im,sd){const w=im.width,h=im.height,d=im.data,F=new Float32Array(w*h),R=2;
  /* a soft edge first (box blur twice), then the grain of the paper moves it */
  const A=new Float32Array(w*h);for(let i=0;i<w*h;i++)A[i]=d[i*4+3]/255;const B=new Float32Array(w*h);
  for(let pass=0;pass<2;pass++){for(let y=0;y<h;y++){let s=0;for(let q=-R;q<=R;q++)s+=A[y*w+Math.min(w-1,Math.max(0,q))];for(let q=0;q<w;q++){B[y*w+q]=s/(2*R+1);s+=A[y*w+Math.min(w-1,q+R+1)]-A[y*w+Math.max(0,q-R)]}}
   for(let q=0;q<w;q++){let s=0;for(let y=-R;y<=R;y++)s+=B[Math.min(h-1,Math.max(0,y))*w+q];for(let y=0;y<h;y++){A[y*w+q]=s/(2*R+1);s+=B[Math.min(h-1,y+R+1)*w+q]-B[Math.max(0,y-R)*w+q]}}}
  for(let y=0;y<h;y++)for(let q=0;q<w;q++){const a=A[y*w+q];F[y*w+q]=a<=0?-.5:a-.5+(a>0&&a<1?o.rough*(noise(q/9+sd*3.1,y/9)*.6+noise(q/4+7,y/4+sd)*.4):0)}
  const at=(i,j)=>i<0||j<0||i>=w||j>=h?-.5:F[j*w+i],E=new Map(),key=(a,b)=>a+','+b;
  /* marching squares; ink on the left of the way */
  const add=(p,q)=>{E.set(p,(E.get(p)||[]).concat([q]))};
  const ex={};const pt=(i,j,s)=>{const k=s===0?'h'+i+'_'+j:'v'+i+'_'+j;if(!ex[k]){const a=at(i,j),b=s===0?at(i+1,j):at(i,j+1),t=a/(a-b);ex[k]=s===0?[i+t,j]:[i,j+t]}return k};
  for(let j=-1;j<h;j++)for(let i=-1;i<w;i++){const a=at(i,j)>0,b=at(i+1,j)>0,c=at(i+1,j+1)>0,e=at(i,j+1)>0,m=(a?1:0)|(b?2:0)|(c?4:0)|(e?8:0);if(m===0||m===15)continue;
   const T=()=>pt(i,j,0),Rr=()=>pt(i+1,j,1),Bb=()=>pt(i,j+1,0),L=()=>pt(i,j,1);
   if(m===1)add(T(),L());else if(m===2)add(Rr(),T());else if(m===3)add(Rr(),L());else if(m===4)add(Bb(),Rr());else if(m===5){add(T(),Rr());add(Bb(),L())}else if(m===6)add(Bb(),T());else if(m===7)add(Bb(),L());
   else if(m===8)add(L(),Bb());else if(m===9)add(T(),Bb());else if(m===10){add(L(),T());add(Rr(),Bb())}else if(m===11)add(Rr(),Bb());else if(m===12)add(L(),Rr());else if(m===13)add(T(),Rr());else if(m===14)add(L(),T())}
  const out=[];while(E.size){const s=E.keys().next().value;let k=s;const P=[];let g=0;while(g++<99999){const l=E.get(k);if(!l)break;const n=l.shift();if(!l.length)E.delete(k);P.push(ex[k]);k=n;if(k===s)break}
   if(P.length<8)continue;let ar=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];ar+=a[0]*b[1]-b[0]*a[1]}if(Math.abs(ar/2)<40)continue;out.push(P)}
  return out.map(P=>simp(P.map(q=>[q[0]/K-PADX,OY-q[1]/K])))}
 function simp(P){   /* Douglas-Peucker on a closed line */
  const n=P.length;let a=0,b=0,m=0;for(let i=0;i<n;i++){const d=Math.hypot(P[i][0]-P[0][0],P[i][1]-P[0][1]);if(d>m){m=d;b=i}}
  const keep=new Uint8Array(n);keep[a]=keep[b]=1;const run=(s,e)=>{const st=[[s,e]];while(st.length){const[i0,i1]=st.pop();if(i1-i0<2)continue;const p=P[i0%n],q=P[i1%n],L=Math.hypot(q[0]-p[0],q[1]-p[1])||1;let mx=0,mi=0;for(let i=i0+1;i<i1;i++){const r=P[i%n],d=Math.abs((q[0]-p[0])*(p[1]-r[1])-(p[0]-r[0])*(q[1]-p[1]))/L;if(d>mx){mx=d;mi=i}}if(mx>o.tol){keep[mi%n]=1;st.push([i0,mi],[mi,i1])}}};run(a,b);run(b,n);
  return P.filter((q,i)=>keep[i]).map(q=>[Math.round(q[0]),Math.round(q[1])])}
 /* ---- all letters ---- */
 const chars=Object.keys(HG),glyphs=[{n:'.notdef',c:[],adv:400},{n:'space',c:[],adv:250,u:32}],sets=[];
 const small='abcdefghijklmnopqrstuvwxyz';
 for(let v=0;v<o.vars;v++){sets.push([]);chars.forEach((ch,ci)=>{const im=draw(HG[ch],1000+ci*37+v*7919+(o.seed||0)),C=trace(im,ci+v*101);
   /* room on both sides: the mean distance of the ink from its own edge counts half */
   let x0=1e9,x1=-1e9;for(const P of C)for(const q of P){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0])}
   const lo=0,hi=small.includes(ch)?480:680,rows=24,side=s=>{let sum=0,n=0;for(let i=0;i<rows;i++){const y=lo+(hi-lo)*(i+.5)/rows;let e=null;for(const P of C)for(let k=0;k<P.length;k++){const a=P[k],b=P[(k+1)%P.length];if((a[1]<=y)!==(b[1]<=y)){const xx=a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]);if(e===null||(s<0?xx<e:xx>e))e=xx}}const d=e===null?150:Math.min(150,s<0?e-x0:x1-e);sum+=d;n++}return sum/n};
   const pu=!/[A-Za-z0-9%&#@$]/.test(ch),dl=side(-1),dr=side(1),lsb=pu?46:Math.round(o.sp-dl*.62),rsb=pu?50:Math.round(o.sp-dr*.62),dx=lsb-x0;
   const dig=/[0-9]/.test(ch)?1:0;
   for(const P of C)for(const q of P)q[0]=Math.round(q[0]+dx);let adv=Math.round(x1-x0+lsb+rsb);if(dig&&adv<o.dig){const e=Math.round((o.dig-adv)/2);for(const P of C)for(const q of P)q[0]+=e;adv=o.dig}
   sets[v].push(glyphs.length);glyphs.push({n:'g'+ci+'_'+v,c:C,adv,u:v===0?ch.codePointAt(0):undefined})})}
 return{ttf:ttf(glyphs,sets,o),glyphs,sets,chars};
 /* ---- the file ---- */
 function ttf(G,sets,o){const W=()=>{const b=[];return{b,u8:v=>b.push(v&255),u16:v=>b.push(v>>8&255,v&255),i16(v){this.u16(v<0?v+65536:v)},u32:v=>b.push(v>>>24&255,v>>>16&255,v>>>8&255,v&255),s:t=>{for(const c of t)b.push(c.charCodeAt(0))},pad(n){while(b.length%n)b.push(0)}}};
  let X0=0,Y0=0,X1=0,Y1=0,mp=0,mc=0,maxA=0,minL=1e9,minR=1e9,maxE=0;const glyf=W(),loca=[];
  for(const q of G){loca.push(glyf.b.length);if(!q.c.length)continue;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,np=0;for(const P of q.c)for(const p of P){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);np++}
   q.b=[x0,y0,x1,y1];X0=Math.min(X0,x0);Y0=Math.min(Y0,y0);X1=Math.max(X1,x1);Y1=Math.max(Y1,y1);mp=Math.max(mp,np);mc=Math.max(mc,q.c.length);minL=Math.min(minL,x0);minR=Math.min(minR,q.adv-x1);maxE=Math.max(maxE,x1);
   glyf.i16(q.c.length);glyf.i16(x0);glyf.i16(y0);glyf.i16(x1);glyf.i16(y1);let e=-1;for(const P of q.c){e+=P.length;glyf.u16(e)}glyf.u16(0);
   const F=[],XX=[],YY=[];let px=0,py=0;for(const P of q.c)for(const p of P){const dx=p[0]-px,dy=p[1]-py;px=p[0];py=p[1];let f=1;if(dx===0)f|=16;else if(Math.abs(dx)<256){f|=2;if(dx>0)f|=16;XX.push(Math.abs(dx))}else{const u=dx<0?dx+65536:dx;XX.push(u>>8,u&255)}if(dy===0)f|=32;else if(Math.abs(dy)<256){f|=4;if(dy>0)f|=32;YY.push(Math.abs(dy))}else{const u=dy<0?dy+65536:dy;YY.push(u>>8,u&255)}F.push(f)}
   for(let i=0;i<F.length;){let n=1;while(i+n<F.length&&F[i+n]===F[i]&&n<256)n++;if(n>1){glyf.u8(F[i]|8);glyf.u8(n-1)}else glyf.u8(F[i]);i+=n}
   XX.forEach(v=>glyf.u8(v));YY.forEach(v=>glyf.u8(v));glyf.pad(4)}
  loca.push(glyf.b.length);const T={};let w;
  for(const q of G)maxA=Math.max(maxA,q.adv);
  w=W();w.u32(0x10000);w.u32(0x10000);w.u32(0);w.u32(0x5F0F3CF5);w.u16(3);w.u16(1000);w.u32(0);w.u32(0xE0000000);w.u32(0);w.u32(0xE0000000);w.i16(X0);w.i16(Y0);w.i16(X1);w.i16(Y1);w.u16(o.bold?1:0);w.u16(8);w.i16(2);w.i16(1);w.i16(0);T.head=w.b;
  w=W();w.u32(0x10000);w.i16(ASC);w.i16(DSC);w.i16(0);w.u16(maxA);w.i16(minL);w.i16(minR);w.i16(maxE);w.i16(1);w.i16(0);w.i16(0);for(let i=0;i<4;i++)w.i16(0);w.i16(0);w.u16(G.length);T.hhea=w.b;
  w=W();for(const q of G){w.u16(q.adv);w.i16(q.b?q.b[0]:0)}T.hmtx=w.b;
  w=W();w.u32(0x10000);w.u16(G.length);w.u16(mp);w.u16(mc);w.u16(0);w.u16(0);w.u16(2);for(let i=0;i<8;i++)w.u16(0);T.maxp=w.b;
  w=W();for(const l of loca)w.u32(l);T.loca=w.b;T.glyf=glyf.b;
  /* cmap 4 */
  const map=G.map((q,i)=>[q.u,i]).filter(q=>q[0]!==undefined).sort((a,b)=>a[0]-b[0]),seg=[];for(const[u,i]of map){const s=seg[seg.length-1];if(s&&u===s.e+1&&i-u===s.d)s.e=u;else seg.push({s:u,e:u,d:i-u})}seg.push({s:0xffff,e:0xffff,d:1});
  w=W();w.u16(0);w.u16(1);w.u16(3);w.u16(1);w.u32(12);const n=seg.length,sr=2*Math.pow(2,Math.floor(Math.log2(n)));w.u16(4);w.u16(16+8*n);w.u16(0);w.u16(2*n);w.u16(sr);w.u16(Math.floor(Math.log2(n)));w.u16(2*n-sr);seg.forEach(s=>w.u16(s.e));w.u16(0);seg.forEach(s=>w.u16(s.s));seg.forEach(s=>w.i16(((s.d%65536)+65536)%65536>32767?((s.d%65536)+65536)%65536-65536:((s.d%65536)+65536)%65536));seg.forEach(()=>w.u16(0));T.cmap=w.b;
  /* names */
  const nm=[[1,o.name],[2,o.bold?'Bold':'Regular'],[3,o.name+(o.bold?' Bold':'')+' 1'],[4,o.name+(o.bold?' Bold':'')],[5,'Version 1.000'],[6,o.name.replace(/ /g,'')+(o.bold?'-Bold':'-Regular')]];w=W();w.u16(0);w.u16(nm.length);w.u16(6+12*nm.length);let off=0;for(const[i,t]of nm){w.u16(3);w.u16(1);w.u16(0x409);w.u16(i);w.u16(t.length*2);w.u16(off);off+=t.length*2}for(const[,t]of nm)for(const c of t)w.u16(c.charCodeAt(0));T.name=w.b;
  w=W();w.u32(0x30000);w.u32(0);w.i16(-100);w.i16(50);w.u32(0);for(let i=0;i<4;i++)w.u32(0);T.post=w.b;
  w=W();w.u16(4);w.i16(Math.round(G.reduce((a,q)=>a+q.adv,0)/G.length));w.u16(o.bold?700:400);w.u16(5);w.u16(0);for(const v of [650,600,0,75,650,600,0,350,50,250])w.i16(v);w.i16(0);for(let i=0;i<10;i++)w.u8(0);w.u32(1);w.u32(0);w.u32(0);w.u32(0);w.s('NONE');w.u16(o.bold?0x20:0x40);w.u16(32);w.u16(0x201d);w.i16(ASC);w.i16(DSC);w.i16(0);w.u16(ASC);w.u16(-DSC);w.u32(1);w.u32(0);w.i16(480);w.i16(690);w.u16(0);w.u16(32);w.u16(3);T['OS/2']=w.b;
  /* GSUB: calt. A letter that follows one of version k is written in version k+1 */
  if(sets.length>1){w=W();const L=sets.length,cov=l=>{const c=W();c.u16(1);c.u16(l.length);l.slice().sort((a,b)=>a-b).forEach(v=>c.u16(v));return c.b};
   const subs=[];for(let k=1;k<L;k++){const c=cov(sets[0]),s=W();s.u16(2);s.u16(6+2*sets[0].length);s.u16(sets[0].length);sets[k].forEach(v=>s.u16(v));subs.push(s.b.concat(c))}
   const chain=[];for(let k=0;k<L-1;k++){const cb=cov(sets[k]),ci=cov(sets[0]),s=W();const hd=2+2+2+2+2+2+2+4;s.u16(3);s.u16(1);s.u16(hd);s.u16(1);s.u16(hd+cb.length);s.u16(0);s.u16(1);s.u16(0);s.u16(k+1);chain.push(s.b.concat(cb,ci))}
   const lk=(type,tabs)=>{const s=W();s.u16(type);s.u16(0);s.u16(tabs.length);let q=6+2*tabs.length;for(const t of tabs){s.u16(q);q+=t.length}return tabs.reduce((a,t)=>a.concat(t),s.b)};
   const looks=[lk(6,chain),...subs.map(s=>lk(1,[s]))];
   const ll=W();ll.u16(looks.length);let q=2+2*looks.length;for(const l of looks){ll.u16(q);q+=l.length}const LL=looks.reduce((a,l)=>a.concat(l),ll.b);
   const sl=W();sl.u16(1);sl.s('DFLT');sl.u16(8);sl.u16(4);sl.u16(0);sl.u16(0);sl.u16(0xffff);sl.u16(1);sl.u16(0);
   const fl=W();fl.u16(1);fl.s('calt');fl.u16(8);fl.u16(0);fl.u16(1);fl.u16(0);
   w.u16(1);w.u16(0);w.u16(10);w.u16(10+sl.b.length);w.u16(10+sl.b.length+fl.b.length);T.GSUB=w.b.concat(sl.b,fl.b,LL)}
  /* put together */
  const tags=Object.keys(T).sort(),nT=tags.length,es=Math.floor(Math.log2(nT));w=W();w.u32(0x10000);w.u16(nT);w.u16(16*Math.pow(2,es));w.u16(es);w.u16(16*nT-16*Math.pow(2,es));let pos=12+16*nT;const sum=b=>{let s=0;for(let i=0;i<b.length;i+=4)s=(s+(((b[i]||0)<<24|(b[i+1]||0)<<16|(b[i+2]||0)<<8|(b[i+3]||0))>>>0))>>>0;return s};
  let body=[];for(const t of tags){w.s(t);w.u32(sum(T[t]));w.u32(pos);w.u32(T[t].length);T[t].__o=pos;const b=T[t].slice();while(b.length%4)b.push(0);body.push(b);pos+=b.length}
  const all=new Uint8Array(pos);all.set(w.b,0);let p=w.b.length,hp=0;tags.forEach((t,i)=>{if(t==='head')hp=p;all.set(body[i],p);p+=body[i].length});
  let s=0;for(let i=0;i<all.length;i+=4)s=(s+((all[i]<<24|all[i+1]<<16|all[i+2]<<8|all[i+3])>>>0))>>>0;const adj=(0xB1B0AFBA-s)>>>0;all[hp+8]=adj>>>24;all[hp+9]=adj>>>16&255;all[hp+10]=adj>>>8&255;all[hp+11]=adj&255;return all}
}
