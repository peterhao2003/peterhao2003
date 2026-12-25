/* boss-warnings-no-boxes (block ab). The owner: "less sloppy"; the look he wants has no "hard rectangles of light" and "no flashing light more than twice a second".
   Count Carmine's warnings that fill up while he gathers (Blood Brand, the column of Rising Crescent / Crimson Heron, the walls of the Circle of Blood) and the lane of
   Mirror Duel are played for real. While each is shown, every see-through rectangle painted on the screen is written down: none wider than 24 and higher than 24 units
   may have its upper edge in the open picture (lower than 90 units from the top: a ruler-straight edge of light across the hall). And the lane of Mirror Duel may not
   swing in brightness more than four times a second (two flashes). The fight itself is untouched: the warnings stand as long and as wide as before. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;cleanSave();save();startPlay();cut=null;fade=0;
 let ts=1e6;const fr=()=>{ts+=1000/60;frame(ts)};
 const alpha=s=>{if(typeof s!=='string')return 1;let m=/rgba\([^)]*,\s*([\d.]+)\)/.exec(s);if(m)return +m[1];m=/^#[0-9a-f]{6}([0-9a-f]{2})$/i.exec(s);return m?parseInt(m[1],16)/255:1};
 const P0=CanvasRenderingContext2D.prototype,fR=P0.fillRect;let BOX=[],ON=0;
 P0.fillRect=function(x,y,w,h){if(ON&&this.canvas===cv){const m=this.getTransform(),k=cv.width/W,a=alpha(this.fillStyle)*this.globalAlpha;
   const X0=(m.a*x+m.e)/k,Y0=(m.d*Math.min(y,y+h)+m.f)/k,ww=Math.abs(m.a*w)/k,hh=Math.abs(m.d*h)/k;
   if(a>.04&&a<.9&&ww>24&&hh>24&&!m.b&&!m.c&&Y0>90&&Y0<G-6)BOX.push([Math.round(X0),Math.round(Y0),Math.round(ww),Math.round(hh),+a.toFixed(2),ON])}return fR.apply(this,arguments)};
 const start=id=>{setupStage(NS,routeOpts(NS)[0]);cut=null;fade=0;let n=0;while(B&&B.s==='intro'&&n++<600)step(1/120);enemies=[];B.ph=3;B.s='idle';B.t=99;B.base=G-34;B.y=G-34;B.sb=99;B.x=300;P.x=560;P.y=G;P.mh=P.hp=1e7;msg.t='';msg.l=0;bossStart(id,1)};
 const seen={};
 for(const id of ['mirror','brand','cahawk','duel']){start(id);BOX=[];let n=0,shown=0;
  for(let i=0;i<150;i++){P.hp=P.mh;const s=B.s,warn=id==='mirror'?s==='mirror':id==='brand'?eshots.some(a=>a.kind==='brand'):id==='cahawk'?s==='cah1':!!(B.cg&&B.cg.w>0);
   ON=warn?id:0;if(warn)shown++;fr();ON=0;if(B.s==='idle'){B.s='recover';B.t=9}}
  seen[id]=shown;const worst=BOX.sort((a,b)=>b[2]*b[3]-a[2]*a[3]).slice(0,3);
  rec(id+': its warning is shown, and no see-through rectangle ends in a straight edge in the open picture',shown>10&&BOX.length===0,{shown,boxes:BOX.length,worst})}
 out.data.seen=seen;
 /* the lane of Mirror Duel: how often its light swings in a second (a point of the lane far from him and from the hero, under the arrows that run through it) */
 {start('mirror');const k=cv.width/W,x2=cv.getContext('2d');const L=[];for(let i=0;i<70&&B.s==='mirror';i++){P.hp=P.mh;fr();const d=x2.getImageData(Math.round(60*k),Math.round((G-20)*k),1,1).data;L.push(d[0])}
  let sw=0,dir=0,ref=L[0];for(const v of L){if(dir>=0&&v<ref-10){sw++;dir=-1;ref=v}else if(dir<=0&&v>ref+10){sw++;dir=1;ref=v}else if(dir>0&&v>ref||dir<0&&v<ref)ref=v}
  const per=sw/(L.length/60);out.data.lane={n:L.length,sw,per:+per.toFixed(1),min:Math.min(...L),max:Math.max(...L)};
  rec('Mirror Duel: the lane is seen, and its light swings at most four times a second',L.length>30&&Math.max(...L)>60&&per<=4,out.data.lane)}
 P0.fillRect=fR;
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
