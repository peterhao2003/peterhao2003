/* walk scenes: the castle walk's torch posts stand on the deck or on their step (no gap under them), its sloped wall reaches the top of the
   stair (the picture is not cut), and the sky ferry's island runs on past the right edge of the view like the island fought on */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 let ts=1e6;const play=(sec,stop)=>{for(let t=0;t<sec;t+=1/60){ts+=1000/60;frame(ts);if(stop&&stop())break}};
 const def=(s,t,name)=>({s,kind:'normal',goal:'clear',th:t,name,haz:'',chest:false,forge:false});
 const px=(cv,x0,y0)=>{const k=cv.width/cv.lw,d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;return(x,y)=>{const X=Math.round((x-x0)*k),Y=Math.round((y-y0)*k);return X<0||Y<0||X>=cv.width||Y>=cv.height?0:d[(Y*cv.width+X)*4+3]}};
 /* 1. the castle walk */
 const from=def(18,'dusk','Twilight Ridge');setupStage(18,from);cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;
 window.__noCamp=0;scErr='';jnBegin(from,'castle');window.__noCamp=1;const s=cut;
 rec('the castle walk starts',jnOn()&&s.jn==='castle'&&!!s.lay.road&&!!s.lay.par,{on:jnOn()});
 const top=x=>{let y=-240;const a=px(s.lay.road,-340,-240);while(y<330&&!(a(x+3.5,y)>200&&a(x-3.5,y)>200&&a(x,y)>200&&y>jnCy(x)-40))y++;return y};
 const road=px(s.lay.road,-340,-240),gap=[],feet=[];
 for(const x of JNC.TOR.slice(0,8)){const y0=jnCy(x)-44;let hole=0;for(let y=y0;y<y0+60;y++){if(road(x,y)<200){hole++}else if(hole&&road(x,y)>200)break;if(road(x-8,y)>200&&road(x+8,y)>200)break}
  /* from the cup down, the post's own column stays painted until it meets the walking surface (the deck, a step) */
  let y=y0,miss=0;while(y<330&&!(road(x-8,y)>200||road(x+8,y)>200)){if(road(x,y)<200)miss++;y++}
  if(miss)gap.push([x,miss,Math.round(jnCy(x)),y]);
  if(!(road(x-3,y-1)>200&&road(x+3,y-1)>200))feet.push([x,y])}
 out.data.torches=JNC.TOR.slice(0,8);
 rec('every torch post reaches the deck or its step: no gap under it',!gap.length,gap);
 rec('every post has a stone foot on what it stands on',!feet.length,feet);
 rec('the stair\'s torches stand in the middle of a step, not on its edge',JNC.TOR.slice(0,8).filter(x=>x>JNC.S0&&x<JNC.S1).every(x=>{const u=((x-JNC.S0)%18);return u>=5&&u<=13}),JNC.TOR);
 const par=px(s.lay.par,-340,s.lay.par.lh===230?-210:-100),pc=s.lay.par,pd=pc.getContext('2d').getImageData(0,0,pc.width,1).data;let topPaint=0;for(let i=3;i<pd.length;i+=4)if(pd[i]>8)topPaint++;
 rec('the sloped wall runs up to the top of the stair',par(JNC.S1-20,jnCy(JNC.S1-20)-10)>200&&par((JNC.S0+JNC.S1)/2,jnCy((JNC.S0+JNC.S1)/2)-10)>200,{top:par(JNC.S1-20,jnCy(JNC.S1-20)-10),mid:par((JNC.S0+JNC.S1)/2,jnCy((JNC.S0+JNC.S1)/2)-10),h:pc.lh});
 rec('nothing of the wall reaches the top edge of its picture (nothing cut)',topPaint===0,{topPaint});
 play(10,()=>!jnOn());rec('the castle walk plays to its end without an error',!jnOn()&&!scErr,{scErr});cut=null;
 /* 2. the sky ferry */
 const f2=def(1,'meadow','Sunlit Meadow');setupStage(1,f2);cut=null;setupStage(2,def(2,'meadow','Sunlit Meadow'));cut=null;
 window.__noCamp=0;scErr='';jnBegin(f2,'jcFerry');window.__noCamp=1;const f=cut;rec('the ferry walk starts',jnOn()&&f.jn==='jcFerry',{on:jnOn()});
 let far=1e9,land=null;play(5.6,()=>{if(!jnOn())return true;if(f.t>=4.95){const v=jcView(f),right=jcFil(f.t)-10+f.lay.isl.lw;far=Math.min(far,right-v[2]);if(!land)land={x:f.hop[2],l:jcFil(f.t),r:right}}return false});
 out.data.ferry={far,land};
 rec('from the moment the hero steps off, the island runs on past the right edge of the view',far>40,{far});
 rec('the hero steps off onto the island\'s grass, well inside it',!!land&&land.x>land.l+20&&land.x<land.r-200,land);
 play(3,()=>!jnOn());rec('the ferry walk plays to its end without an error',!jnOn()&&!scErr,{scErr});cut=null;
 /* 3. every other island picture is exactly as before: dens 1 (or none) paints the same pixels */
 {const mk=()=>{const c=document.createElement('canvas');c.width=700;c.height=460;return c},a=mk(),b=mk(),c=TH.meadow,dr=(cv,dn)=>{const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.translate(0,180);onto(x,()=>jnIsle(640,0,11,1,c,dn))};
  dr(a);dr(b,1);const A=a.getContext('2d').getImageData(0,0,700,460).data,B=b.getContext('2d').getImageData(0,0,700,460).data;let diff=0;for(let i=0;i<A.length;i++)if(A[i]!==B[i])diff++;
  rec('an island drawn without a density is drawn exactly as with density 1',diff===0,{diff})}
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
