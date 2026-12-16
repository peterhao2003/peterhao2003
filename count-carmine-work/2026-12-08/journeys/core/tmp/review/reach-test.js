/* review scene: walk, hop up onto a block, hop down, climb a wall (face at x=310), mantle, look, wait (weapon drawn back), balance walk, walk (weapon drawn back) */
const RT1=G-170;
const RVT={walk:[0,1],hopU:[1,.5],hopD:[1.5,.5],walk2:[2,.2],climb:[2.2,2.6],mantle:[4.8,1.2],look:[6,1.3],wait:[7.3,.8],bal:[8.1,1.2],walk3:[9.3,1]};
JNY.rv={init(J){J.x0=0;J.x1=1000;J.y0=-300;J.y1=H;J.gy=x=>x>=310?RT1:(x>=225&&x<=265?G-30:G);
  J.segs=[{k:'walk',x0:60,x1:200,d:1},{k:'hop',x0:200,x1:245,y1:G-30,h:30,d:.5},{k:'hop',x0:245,x1:292,y0:G-30,y1:G,h:20,d:.5},{k:'walk',x0:292,x1:300,d:.2},
   {k:'climb',x:300,y0:G,y1:RT1+50,d:2.6},{k:'mantle',x:300,y0:RT1+50,y1:RT1,d:1.2},{k:'look',d:1.3},{k:'wait',d:.8},{k:'walk',x0:318,x1:420,d:1.2,pose:'bal'},{k:'walk',x0:420,x1:560,d:1}];J.dur=10.3},
 world(J){g.fillStyle='#4a3a30';g.fillRect(310,RT1,600,H-RT1+40);g.fillStyle='#6a5444';g.fillRect(310,RT1,600,6);g.fillStyle='#3c6a3a';g.fillRect(310,RT1-3,600,4);
  g.fillStyle='#5a4a40';g.fillRect(225,G-30,40,30);
  g.fillStyle='#2f6a34';g.fillRect(0,G,310,80);g.strokeStyle='#ff3a3a';g.lineWidth=.5;g.beginPath();g.moveTo(310,RT1-60);g.lineTo(310,G+10);g.moveTo(240,RT1);g.lineTo(600,RT1);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}};
/* set the journey to exactly time t (pose only) */
function rvAt(t){let J=jAt(Math.max(0,t-1/60));if(!J)return null;J.t=t;jHero(J,0);return J}
function rvCell(label,k,dy){const cw=SHEET.cw,ch=Math.round(cw*9/16),c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d'),og=g;g=x;
 try{x.fillStyle='#9cc8ec';x.fillRect(0,0,cw,ch);x.setTransform(k,0,0,k,cw/2-(P.x+4)*k,ch*.5-(P.y-(dy||30))*k);JNY.rv.world(cut.j);drawP()}catch(e){SHEET.fail(e)}finally{g=og}
 SHEET.cells.push({c,label})}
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
