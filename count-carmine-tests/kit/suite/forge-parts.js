/* a weapon in two parts at the forge (the owner, 2026-12-24, on the spear's step "Drive the shaft in!": "this animtion is kinda bugged"; the finished spear's picture had been cut through, so shaft, tassel
   and head ended in straight lines): the shaft has its own end, a peg, the head its open socket, the tassel comes when the spear is whole; the bow gets its string in the last step */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{let ts=1e6;const fr=()=>{ts+=1000/60;frame(ts)};
 const go=w=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;readRun(1);delete SAVE.wf[w];SAVE.wl=[0];SAVE.mat.iron=40;SAVE.mat.wood=40;save();scErr='';startPlay();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:true});cut=null;fade=0;gs.ev=null;enemies=[];cleared=true;P.w=0;P.en={};stats();P.x=gs.fx-50;P.y=G;P.on=true;P.vy=0;lastMode=mode;window.__noCamp=0;startForge(w,false)};
 /* the bare pictures: weapon w, part p, lying along +x with its grip at 0; 4 dots a unit */
 const Z=4,ox=50,oy=40,wide=170,high=80;const pic=(w,p,tl)=>{const c=document.createElement('canvas');c.width=wide*Z;c.height=high*Z;const x=c.getContext('2d'),t0=T;T=2.1;x.scale(Z,Z);x.translate(ox,oy);SPP=p;if(tl!==undefined)SPTL=tl;try{onto(x,()=>weapon2(0,0,0,w,0,2))}finally{SPP=0;SPTL=1;T=t0}return x.getImageData(0,0,c.width,c.height).data};
 const at=(d,x,y)=>((Math.round((y+oy)*Z)*wide*Z)+Math.round((x+ox)*Z))*4;
 const span=d=>{let a=1e9,b=-1e9;for(let x=0;x<wide*Z;x++)for(let y=0;y<high*Z;y++)if(d[(y*wide*Z+x)*4+3]>60){a=Math.min(a,x);b=Math.max(b,x);break}return[+(a/Z-ox).toFixed(1),+(b/Z-ox).toFixed(1)]};
 const red=d=>{let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>150&&d[i]>140&&d[i+1]<100&&d[i+2]<100)n++;return n};
 /* the highest straight upright edge: rows in a line that are painted at x and bare at x+1 (or the other way round) */
 const wall=d=>{let best=0,bx=0;for(const s of [1,-1])for(let x=1;x<wide*Z-1;x++){let run=0;for(let y=0;y<high*Z;y++){const p=(y*wide*Z+x)*4,q=p+s*4;if(d[p+3]>200&&d[q+3]<25){if(++run>best){best=run;bx=x/Z-ox}}else run=0}}return[+(best/Z).toFixed(1),+bx.toFixed(1)]};
 {const A=pic(1,0),S1=pic(1,1),H1=pic(1,2);out.data.spear={whole:[span(A),red(A)],shaft:[span(S1),red(S1),wall(S1)],head:[span(H1),red(H1),wall(H1)]};
  rec('the shaft alone ends in a peg behind the socket, the head alone begins at its socket',span(S1)[1]>74&&span(S1)[1]<82&&span(H1)[0]>58&&span(H1)[0]<66&&Math.abs(span(H1)[1]-span(A)[1])<.6&&Math.abs(span(S1)[0]-span(A)[0])<.6,out.data.spear);
  rec('neither has a piece of the tassel, the whole spear has it',red(A)>300&&red(S1)<40&&red(H1)<40,out.data.spear);rec('neither ends in a straight cut (no upright edge higher than 3 units)',wall(S1)[0]<=3&&wall(H1)[0]<=3,out.data.spear);
  const T0=pic(1,0,0),T5=pic(1,0,.5);rec('the tassel drops from nothing to its full length',red(T0)<40&&red(T5)>red(T0)+60&&red(T5)<red(A),[red(T0),red(T5),red(A)])}
 {const A=pic(3,0),B0=pic(3,3);let only=0,other=0;for(let i=3;i<A.length;i+=4){if(A[i]>60&&B0[i]<20)only++;if(B0[i]>60&&A[i]<20)other++}out.data.bow={only,other};rec('the bow before it is strung is the same bow without its string',only>150&&other===0,out.data.bow)}
 /* the scenes: which part each picture on the anvil is, and that the switches are back afterwards */
 {const calls=[],f0=fsWpn;fsWpn=function(w,h,x0,x1,en){calls.push([FG?FG.k:-1,w,SPP,x0,x1]);return f0(w,h,x0,x1,en)};let bad=0;
  for(const w of [1,3]){go(w);let k=0;while(FG&&k<2400){k++;if(!(FG.done>0)&&k%9===0)D.w=.1;fr();if(SPP!==0||SPTL!==1)bad++}}fsWpn=f0;
  const sp=calls.filter(c=>c[1]===1),cut0=sp.filter(c=>c[2]===0&&(c[3]!==undefined&&c[3]>-19||c[4]!==undefined&&c[4]<110)),parts=[1,2].map(p=>sp.filter(c=>c[2]===p).length),bw=[0,3].map(p=>calls.filter(c=>c[1]===3&&c[2]===p).length);out.data.scene={n:calls.length,parts,bw,cut0:cut0.slice(0,3)};
  rec('at the anvil the spear is never one picture cut through; shaft and head are painted as parts',!cut0.length&&parts[0]>5&&parts[1]>5,out.data.scene);rec('the bow is unstrung while the string is pulled tight',bw[1]>5,out.data.scene);rec('after every picture the switches are back',bad===0&&SPP===0&&SPTL===1,bad);rec('both are finished without an error',!FG&&!scErr&&SAVE.wf[3]===1,[scErr])}
 rec('no error',!window.__errs.length&&!scErr,[window.__errs,scErr]);
}catch(e){SPP=0;SPTL=1;rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
