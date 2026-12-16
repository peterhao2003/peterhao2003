/* poses after the review: arms within reach, smooth hands across segment changes, the weapon sheathed before the wall, a goblin's ear on a wall,
   a hand far out of reach in a custom pose, and set-up errors outside init (a ground line that gives NaN) */
(function(){try{
 window.__jerr=[];
 const FS=[2.9,-38.6],BS=[-3.9,-38.9];
 const world=(h,ln)=>{const c=Math.cos(ln),s=Math.sin(ln);return[P.x+h[0]*c-h[1]*s,P.y+h[0]*s+h[1]*c]};
 /* 1: every weapon and race through the test scene: reach, hand jumps per frame, leg jumps, and the weapon away near the wall */
 const V=[{w:0},{w:1,race:'vampire',shield:'std'},{w:2,race:'wolfkin',armor:true},{w:3,race:'sylph'},{w:4,race:'goblin'},{w:5,shield:'thr',armor:true}];
 const bad=[];let maxR=0,maxJ=0,maxL=0,nearWall=0,inHand=0,earMax=0;
 for(const v of V){const J=jTest('ptest',v);let pf=null,pb=null,pl=null,pk='';
  for(let i=0;i<700&&cut&&cut.kind==='journey';i++){T+=1/60;DT=1/60;step(1/60);if(!cut||cut.kind!=='journey')break;
   const jp=cut.jp,s=cut.j.seg,k=s.k+(s.pose?'/'+s.pose:'');
   if(s.k==='walk'&&!s.pose&&310-P.x<60){nearWall++;if(!(jp&&jp.stow!==false))inHand++}
   if(P.gob&&s.k==='climb')earMax=Math.max(earMax,P.ear||0);
   if(jp&&jp.fh){maxR=Math.max(maxR,Math.hypot(jp.fh[0]-FS[0],jp.fh[1]-FS[1]))}
   if(jp&&jp.bh){maxR=Math.max(maxR,Math.hypot(jp.bh[0]-BS[0],jp.bh[1]-BS[1]))}
   /* hands in world space, only while both frames are on the wall (climb, mantle): a jump of more than 6 px in one frame is a snap */
   const onWall=s.k==='climb'||s.k==='mantle';
   if(onWall&&jp&&jp.fh&&jp.bh){const f=world(jp.fh,jp.lean||0),b=world(jp.bh,jp.lean||0);
    if(pf&&(pk==='climb'||pk==='mantle')){const j=Math.max(Math.hypot(f[0]-pf[0],f[1]-pf[1]),Math.hypot(b[0]-pb[0],b[1]-pb[1]));if(j>maxJ)maxJ=j;if(j>6)bad.push({v:v.w,k,from:pk,u:+cut.j.u.toFixed(3),j:+j.toFixed(1)})}
    if(pl&&jp.lg){const l=Math.max(...jp.lg.map((a,q)=>Math.abs(a-pl[q])));maxL=Math.max(maxL,l)}
    pf=f;pb=b;pl=jp.lg?jp.lg.slice():null}else{pf=pb=pl=null}
   pk=s.k}}
 rec('every hand stays within reach (16.41) in every pose of the test scene, all weapons and races',maxR<=16.41,{maxR});
 rec('hands never jump more than 6 px in a frame on the wall, also from the climb into the mantle',!bad.length,{maxJ,bad:bad.slice(0,4)});
 rec('legs turn less than .35 rad in a frame on the wall (no snap into the mantle: before the fix the knees jumped 1.1 rad there; the quickest move now is the knee coming up in the mantle)',maxL<.35,{maxL});
 rec('the weapon is away in the last 60 px before the wall (no blade through the rock)',nearWall>0&&inHand===0,{nearWall,inHand});
 rec('a goblin on the wall folds its front ear (P.ear goes to 1) and it is back to 0 after the journey',earMax>.95&&(P.ear||0)===0,{earMax,ear:P.ear});
 /* 2: the sheath plays the draw backwards: jp.dw rises from 0 to 1 on the way to the wall */
 {jTest('ptest',{w:1});const dws=[];while(cut&&cut.kind==='journey'&&cut.j.seg.k==='walk'){T+=1/60;DT=1/60;step(1/60);const jp=cut.jp;dws.push(jp?(jp.stow!==false?1:jp.dw):0)}
  const mono=dws.every((d,i)=>!i||d>=dws[i-1]-1e-9);rec('sheathing on the walk to the wall goes from 0 to 1 and never back',mono&&dws[0]===0&&dws[dws.length-1]===1&&dws.some(d=>d>0&&d<1),{n:dws.length,first:dws[0],last:dws[dws.length-1]})}
 /* 3: a custom pose with a hand far out of reach is pulled back to the arm's length */
 JNY.farhand={init(J){J.x0=0;J.x1=900;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'custom',d:2,path:u=>({x:100+200*u,y:G,mv:true,v:100}),pose:()=>({fh:[60,-90],bh:[-50,0],stow:true})}];J.dur=2.2}};
 {jTest('farhand');jAt(.5);const jp=cut.jp;rec('a custom pose with a hand far out of reach is pulled back to 16.4 from the shoulder',jp&&Math.abs(Math.hypot(jp.fh[0]-FS[0],jp.fh[1]-FS[1])-16.4)<.01&&Math.abs(Math.hypot(jp.bh[0]-BS[0],jp.bh[1]-BS[1])-16.4)<.01,{fh:jp&&jp.fh,bh:jp&&jp.bh})}
 /* 4: set-up errors outside init fall back to the walk: a ground line that gives NaN, bounds that are not numbers */
 window.__jerr=[];
 JNY.nangy={init(J){J.x0=0;J.x1=900;J.y0=0;J.y1=H;J.gy=()=>NaN;J.segs=[{k:'walk',x0:40,x1:600,d:3}];J.dur=6}};
 JNY.nanx={init(J){J.x0=0;J.x1=undefined;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'walk',x0:40,x1:600,d:3}];J.dur=6}};
 for(const k of ['nangy','nanx']){const J=jTest(k);const w0=wv;frames(600,()=>cut?undefined:false);rec('a scene whose '+(k==='nangy'?'ground line gives NaN':'x1 is not a number')+' falls back to the walk and the hero arrives',J.use==='walk'&&wv===w0+1&&isFinite(P.x)&&isFinite(P.y),{use:J.use,wv,w0,x:P.x,y:P.y})}
 rec('... and each of those errors went to __jerr',window.__jerr.length===2,{n:window.__jerr.length});
 /* 5: a custom path that turns NaN half-way ends the journey (no NaN camera, no stuck game) */
 JNY.nanpath={init(J){J.x0=0;J.x1=900;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'custom',d:3,path:u=>({x:u>.5?NaN:100+300*u,y:G})}];J.dur=3.2}};
 {window.__jerr=[];jTest('nanpath');const w0=wv;frames(600,()=>cut?undefined:false);rec('a custom path that turns NaN ends the journey and the hero arrives',wv===w0+1&&!cut&&isFinite(P.x)&&isFinite(cam)&&window.__jerr.length===1,{wv,w0,x:P.x,cam,jerr:window.__jerr.length})}
 window.__jerr=[];delete JNY.farhand;delete JNY.nangy;delete JNY.nanx;delete JNY.nanpath;
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
