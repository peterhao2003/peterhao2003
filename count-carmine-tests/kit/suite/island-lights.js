/* the islands under the magnifying glass (ai): no hard-edged light, no black bar, nothing standing in something else.
   1 a knocked or shaken picture leaves no black bar at the screen's edge; 2 the chase's red glow has no hard side; 3 the lightning's warning shaft has no hard side;
   4 a ledge about to break does not flash more than twice a second; 5 on the summit the sign's board stands clear of the beacon; 6 on a flooded island the sign's board
   is above the water and no chest stands inside the smithy; 7 the "E forge" sign is painted after the hero. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 let ts=1e6;const fr=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each)each();ts+=1000/60;frame(ts)}};
 const px=(x,y)=>{const k=cv.width/W,d=g.getImageData(Math.round(x*k),Math.round(y*k),1,1).data;return[d[0],d[1],d[2]]},sum=p=>p[0]+p[1]+p[2],med=a=>a.slice().sort((p,q)=>p-q)[a.length>>1];
 const def=(t,o)=>Object.assign({s:7,kind:'normal',goal:'clear',th:t,name:'Test',haz:'',chest:false,forge:false},o||{}),go=(t,o)=>{setupStage(7,def(t,o));cut=null;fade=0;P.hp=P.mh};
 const hud0=hudLayer;hudLayer=()=>{};const calm=()=>{enemies.length=0;eshots.length=0;P.hp=P.mh};
 /* 1 */
 go('meadow');fr(1.5,calm);P.x=300;fr(.6,calm);pops.length=0;msg.l=0;shake=0;DR.kx=12;DR.ky=-10;draw();
 {const L=[80,140,200,260].map(y=>sum(px(3,y))),Bt=[100,300,500,700].map(x=>sum(px(x,H-3)));DR.kx=-12;DR.ky=10;draw();const R=[80,140,200,260].map(y=>sum(px(W-3,y))),Tp=[300,400,500].map(x=>sum(px(x,3)));DR.kx=DR.ky=0;
  rec('a knocked picture leaves no black bar at any edge of the screen',Math.min(...L,...Bt,...R,...Tp)>24,{L,Bt,R,Tp})}
 /* 2 */
 go('snow',{goal:'chase'});fr(4,()=>{P.hp=P.mh;P.x=Math.max(P.x,GX0+330);P.y=G;P.vy=0;enemies.forEach(o=>{o.x=WW-30})});pops.length=0;msg.l=0;draw();
 {const x=GX0-cam,st=[];for(let y=96;y<=150;y+=6){const a=px(x-2.5,y),b=px(x+2.5,y);st.push(Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2]))}
  rec('the chase: the red glow of the breaking edge has no hard side in the sky',x>20&&x<W-90&&med(st)<16,{x,st})}
 /* 3 */
 /* measured without the rain: its 110 streaks are thrown with the game's own dice, and in about one run of 150 they stood in six of the eleven rows
    measured (2 of 270 runs; 0 of 200 with the rain taken out). The rain is not what this check is about */
 go('storm');fr(1.5,calm);P.x=300;fr(.6,calm);zones.push({bolt:1,x:cam+520,r:44,t:.5,m:1.05,d:0});pops.length=0;msg.l=0;amb.length=0;draw();
 {const x=520-44,st=[],k=W/cv.width;for(let y=60;y<=130;y+=7){let m=0,l=px(x-4,y);for(let u=x-4+k;u<=x+9;u+=k){const c=px(u,y);m=Math.max(m,(Math.abs(c[0]-l[0])+Math.abs(c[1]-l[1])+Math.abs(c[2]-l[2]))/k);l=c}st.push(Math.round(m))}zones.length=0;
  rec("the lightning's warning: the shaft of light has no hard side (the steepest step per unit across its edge)",med(st)<26,{st})}
 /* 4 */
 go('sunset');fr(1.5,calm);{const p=PL.filter(q=>q.x>cam+60&&q.x+q.w<cam+W-60)[0],v=[];p.mvx=0;p.cr=0;p.bo=0;p.x=p.x0;for(let i=0;i<36;i++){p.warn=1;calm();ts+=1000/60;frame(ts);pops.length=0;const c=px(p.x+14-cam,p.y+5-camY);v.push(c[0]-c[2])}
  let n=0,d=0,l=v[0];for(const q of v){if(Math.abs(q-l)<5)continue;const e=q>l?1:-1;if(d&&e!==d)n++;d=e;l=q}p.warn=0;
  rec('a ledge about to break warns without flashing (at most 2 turns of its light in 0.6 s)',n<=2&&Math.max(...v)-Math.min(...v)<400,{turns:n,v:v.join()})}
 /* 5, 6, 7: where things are painted */
 let sg=null,bc=null;const seq=[],s0=izSign,b0=izBeacon,p0=prompt,d0=drawP;
 izSign=function(x,y){sg=[x,y];return s0.apply(this,arguments)};izBeacon=function(x,y){bc=[x,y];return b0.apply(this,arguments)};prompt=function(x,y,t){seq.push(t);return p0.apply(this,arguments)};drawP=function(){seq.push('HERO');return d0.apply(this,arguments)};
 go('meadow',{goal:'climb',tall:true,chest:true});fr(1,calm);{const tp=PL[PL.length-1];P.x=tp.x+30;P.y=tp.y;P.on=true;P.vy=0;fr(1,()=>{calm();P.x=tp.x+30;P.y=tp.y;P.vy=0;P.on=true});exit=true;cleared=true;sg=bc=null;draw();
  rec("the summit: the sign's board (33 left of its post) stands clear of the beacon's basket (16 wide each side)",sg&&bc&&sg[0]-35>bc[0]+17&&sg[0]<gs.top.x1-8,{sg,bc,x1:gs.top.x1})}
 {let bad=0,n=0,low=0;for(let i=0;i<70;i++){go('lagoon',{haz:'flood',chest:true,forge:true,s:5+i%18});if(gs.fx===undefined)continue;n++;const x0=gs.fx-HNLX;for(const c of chests)if(Math.abs(c.y-gs.hnFy)<3&&c.x>x0-10&&c.x<x0+HNLW+10)bad++;
   if(i<3){fr(.5,calm);exit=true;cleared=true;sg=null;draw();if(!sg||sg[1]-54.5>wtLv-2)low++}}
  /* 1 island in 1,100 has no quiet ledge left for the chest: many more islands, without a picture */
  for(let i=0;i<6000;i++){setupStage(5+i%18,{s:5+i%18,kind:'normal',goal:'clear',th:'lagoon',name:'Test',haz:'flood',chest:true,forge:true});if(gs.fx===undefined)continue;n++;const x0=gs.fx-HNLX;for(const c of chests)if(Math.abs(c.y-gs.hnFy)<3&&c.x>x0-10&&c.x<x0+HNLW+10||c.y<G-4&&!PL.some(p=>!p.mvx&&!p.cr&&!p.bo&&Math.abs(p.y-c.y)<3&&c.x>p.x+14&&c.x<p.x+p.w-14))bad++}
  rec('flooded islands: no chest stands inside the smithy, or on a ledge that moves or breaks ('+n+' islands)',n>4000&&bad===0,{bad,n});rec("flooded islands: the exit sign's board stands above the water",low===0,{low,sg,wtLv})}
 go('meadow',{forge:true});fr(1.5,calm);cleared=true;exit=true;P.x=gs.fx+20;P.y=G;P.on=true;fr(.8,calm);seq.length=0;draw();
 {const a=seq.lastIndexOf('HERO'),b=seq.findIndex(t=>/forge/i.test(String(t)));rec('the "E forge" sign is painted after the hero, so what he carries cannot cover it',a>=0&&b>a,{seq})}
 izSign=s0;izBeacon=b0;prompt=p0;drawP=d0;hudLayer=hud0;
 rec('no error',!(window.__errs||[]).length&&!scErr,{e:window.__errs,scErr});
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}finish()})();
