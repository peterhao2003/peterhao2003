/* the trident's head sits in its bronze socket (the owner's picture: the socket ended in a point that only touched the crossbar, with
   background showing on both sides of it). Drawn at 8x on a clear canvas, rows across the joint must not show background between paint */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);for(const w of [0,1,2,3,4,5,6])SAVE.wf[w]=1;save();startPlay();cut=null;
 const Z=8,CW=160,CH=160,c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d'),J=77-TRGR;
 const shot=(tw,ang)=>{T=1.234;trTw=tw;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,CW,CH);x.setTransform(Z,0,0,Z,CW/2,CH/2);if(ang)x.rotate(ang);x.translate(-J,0);
  const g0=g;g=x;try{weapon2(0,0,0,6,0,2,0)}finally{g=g0;trTw=0}return x.getImageData(0,0,CW,CH).data};
 /* across the joint (weapon x 74 to 80): the widest clear run between paint in any row, the clear area enclosed so (both in game px),
    and whether the middle row (the shaft's line) is painted without a break */
 const X0=Math.round(CW/2-3*Z),X1=Math.round(CW/2+3*Z);
 const joint=d=>{let mx=0,area=0;for(let Y=0;Y<CH;Y++){let seen=0,run=0;for(let X=X0;X<=X1;X++){if(d[(Y*CW+X)*4+3]>=128){if(seen&&run){mx=Math.max(mx,run/Z);area+=run}seen=1;run=0}else if(seen)run++}}
  let mid=1,seen=0;for(let X=X0;X<=X1;X++){if(d[(CH/2*CW+X)*4+3]>=128)seen=1;else if(seen)mid=0}return{gap:+mx.toFixed(2),area:+(area/Z/Z).toFixed(2),mid}};
 const TW=Array.from({length:17},(_,i)=>i*PI/16),J2=TW.map(tw=>Object.assign({tw:+tw.toFixed(2),sy:+Math.cos(tw).toFixed(2)},joint(shot(tw))));out.data.joint=J2;
 const facing=J2.filter(q=>Math.abs(q.sy)>=.7),spin=J2.filter(q=>Math.abs(q.sy)<.7);
 rec('with the head facing you (at rest and in every pose but the thrust\'s spin) no background shows between the socket and the crossbar',facing.every(q=>q.gap===0),facing.filter(q=>q.gap>0));
 rec('while the head spins in a thrust, no gap at the joint is wider than 1 px or larger than 1 square px (the old socket: up to 3.9 px)',spin.every(q=>q.gap<=1&&q.area<=1),spin.filter(q=>q.gap>1||q.area>1));
 rec('the head never comes off the socket: along the shaft\'s line the joint is painted without a break at every twist',J2.every(q=>q.mid),J2.filter(q=>!q.mid));
 /* the socket's mouth hides under the crossbar: no bronze sticks out beside the head when it faces you */
 {const d=shot(0);let n=0;for(let yy=-9;yy<=9;yy+=.25){if(Math.abs(yy)<5.8)continue;const Y=Math.round(CH/2+yy*Z);for(let xx=77.6;xx<=79;xx+=1/Z){const X=Math.round(CW/2+(xx-77)*Z),i=(Y*CW+X)*4;if(d[i+3]>=128&&d[i]>d[i+2]+60&&d[i+1]>d[i+2]+20)n++}}
  rec('the socket\'s mouth stays inside the crossbar\'s outline (no bronze sticks out beside the head)',n===0,{n})}
 /* pointing up and to the left, as in the owner's picture, it draws with the joint in view */
 {const d=shot(0,-2.05);let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>=128)n++;rec('drawn pointing up-left it still paints the joint',n>2000,{n})}
 /* the hero holds it in every pose of a thrust without an error */
 {let err='';try{P.w=6;for(const tw of [0,1.2,2.4]){trTw=tw;draw()}trTw=0}catch(e){err=String(e)}rec('the hero with the trident draws without an error',!err,err)}
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
