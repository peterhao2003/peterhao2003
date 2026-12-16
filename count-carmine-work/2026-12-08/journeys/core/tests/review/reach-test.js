/* copied from review-1/tests (the ear tip now follows the fold; the short wait between the look and the balance walk now keeps the weapon away, so one draw-back, after the balance walk) */
/* numbers behind the pose sheets: how far each hand is from its shoulder (arm2 bones are 8.3+8.3=16.6: more is a stretched arm),
   and how far knees, toes and the head poke past the wall face during climb/mantle */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{
 const FS=[2.9,-38.6],BS=[-3.9,-38.9],AL=16.6;
 jTest('rv',{w:0});const J=cut.j;
 const mx={};const put=(k,v,info)=>{if(!mx[k]||v>mx[k].v)mx[k]={v:+v.toFixed(2),info}};
 /* legs: knee and toe positions in the hero's frame, as leg() in drawP draws them */
 const legPts=(th,kn,front)=>{const hx=front?1.3:-1.5,hy=-23,kx=hx-11*Math.sin(th),ky=hy+11*Math.cos(th),a=th+kn,
   tx=kx+9.3*Math.cos(a)-12.2*Math.sin(a),ty=ky+9.3*Math.sin(a)+12.2*Math.cos(a),fx=kx-13*Math.sin(a),fy=ky+13*Math.cos(a);return{k:[kx,ky],toe:[tx,ty],heel:[fx,fy]}};
 const rot=(p,ln)=>[p[0]*Math.cos(ln)-p[1]*Math.sin(ln),p[0]*Math.sin(ln)+p[1]*Math.cos(ln)];
 for(let t=0;t<J.dur;t+=1/240){J.t=t;jHero(J,0);const jp=cut.jp,s=J.seg;if(!jp)continue;const k=s.k+(s.pose?'/'+s.pose:''),u=+J.u.toFixed(3);
  if(jp.fh)put(k+' front reach',Math.hypot(jp.fh[0]-FS[0],jp.fh[1]-FS[1]),{u,fh:jp.fh.map(v=>+v.toFixed(1))});
  if(jp.bh)put(k+' back reach',Math.hypot(jp.bh[0]-BS[0],jp.bh[1]-BS[1]),{u,bh:jp.bh.map(v=>+v.toFixed(1))});
  if((s.k==='climb'||s.k==='mantle')&&jp.lg){const wall=s.x+10,ln=jp.lean||0;
   for(const [nm,th,kn,fr] of [['front',jp.lg[0],jp.lg[1],1],['back',jp.lg[2],jp.lg[3],0]]){const L=legPts(th,kn,fr);
    for(const pn of ['k','toe','heel']){const w=rot(L[pn],ln),wx=P.x+w[0],wy=P.y+w[1];
     /* a point is inside the rock if it is right of the wall face and below the top (y > top line) */
     const top=s.k==='climb'?-1e9:s.y1,inRock=wx>wall&&wy>top;const pad=pn==='k'?2.4:0;   /* core copy: the kneecap circle is 2.4 wide; a point below the top counts by its smaller depth (past the face, or below the top) */
    if(wx+pad>wall&&wy>top)put(s.k+' '+nm+' '+pn+' into rock (px)',Math.min(wx+pad-wall,wy-top),{u,wx:+wx.toFixed(1),wy:+wy.toFixed(1),top})}}
   /* head: the goblin ear tip (15.9,hy-7), wolfkin snout tip (11.8,hy+3), helmet nose guard (8.1,hy+3.2) */
   const hy=-49.6;for(const [nm,p] of [['goblin ear tip',[jp.wall?9.4:15.9,hy-7]]   /* the ear folds back to 9.4 while the hero hangs on a wall (P.ear eases there in drawP) */,['wolfkin snout',[11.8,hy+3]],['nose guard',[8.1,hy+3.2]]]){const w=rot(p,ln),wx=P.x+w[0],wy=P.y+w[1];
    if(wx>wall&&(s.k==='climb'||wy>s.y1))put(s.k+' '+nm+' into rock',wx-wall,{u,wx:+wx.toFixed(1),wy:+wy.toFixed(1)})}}}
 out.data.max=mx;
 for(const k in mx)if(/reach/.test(k))rec(k+' within arm length 16.6 (max '+mx[k].v+')',mx[k].v<=AL+.05,mx[k]);
 for(const k in mx)if(/rock/.test(k))rec(k+' (max '+mx[k].v+' px)',mx[k].v<=2,mx[k]);
 /* stow and draw-back: wsw must become .3 when a stowed pose ends, and the draw must use the real step loop */
 jTest('rv',{w:2});let saw=[],prev=null;for(let i=0;i<700&&cut&&cut.kind==='journey';i++){T+=1/60;DT=1/60;step(1/60);const st=!!(cut&&cut.jp&&cut.jp.stow!==false);if(prev!==null&&prev&&!st)saw.push({t:+cut.j.t.toFixed(2),wsw:+P.wsw.toFixed(3),seg:cut.j.seg.k});prev=st}
 rec('weapon is drawn back (P.wsw about .3) each time a stowed pose ends: '+JSON.stringify(saw),saw.length>=1&&saw.every(q=>q.wsw>.25),saw);
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
