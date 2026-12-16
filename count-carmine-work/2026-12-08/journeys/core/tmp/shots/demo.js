JNY.demo={
 init(J){const r=RNG(J.seed);
  J.x0=0;J.x1=1600;J.y0=-260;J.y1=H;                      /* camera bounds (world px) */
  J.gy=x=>x<700?G:G-160;                                  /* the walking line: ground below, cliff top above */
  J.segs=[{k:'walk',x0:60,x1:690,d:2.4},                  /* to the foot of the wall (face at x+10 = 700) */
   {k:'climb',x:690,y0:G,y1:G-160+50,d:1.6},               /* up to where the hands reach the lip */
   {k:'mantle',x:690,y0:G-160+50,y1:G-160,d:1},            /* over the lip: ends standing at 708, G-160 */
   {k:'look',d:1},                                         /* shade the eyes where the mantle ended */
   {k:'walk',x0:708,x1:900,d:1,pose:'bal'}];
  J.dur=7.1;J.demo={birds:[0,1,2].map(i=>({x:200+i*300,y:80+r()*60}))}},
 world(J){
  const c=J.cv.cliff||(J.cv.cliff=demo_cliff(J));blit(c,700,G-160);   /* cached picture, rebuilt by the engine's J.cv reset when S changes */
  g.fillStyle=J.th.gr[1];g.fillRect(J.x0,G,700,H-G);
  g.strokeStyle=OL;g.lineWidth=1.3;for(const b of J.demo.birds){const x=b.x+J.t*40,f=Math.sin(J.t*8+b.x)*4;g.beginPath();g.moveTo(x-6,b.y-f);g.lineTo(x,b.y);g.lineTo(x+6,b.y-f);g.stroke()}},
 step(J,dt){if(J.seg.k==='climb'&&hsh(Math.floor(J.t*6),9)<dt*6)J.parts.push({x:P.x+8,y:P.y,vx:20,vy:0,gy:600,l:1.2,m:1.2,c:J.th.dirt[1],s:3,k:'pebble'})}};
function demo_cliff(J){const p=mkCv(900,H-(G-160));onto(p[1],()=>{g.fillStyle=lg(0,0,0,200,J.th.dirt[0],J.th.dirt[1]);g.fillRect(0,0,900,H);g.fillStyle=J.th.gr[1];g.fillRect(0,-2,900,8)});return p[0]}
/* the skeleton scene from JOURNEY-API.md at full size: walk, climb, mantle, look, balance (needs skeleton-scene.js first) */
try{SHEET.start(3,400);jTest('demo',{th:'highsky',w:0,shield:'std'});for(const t of [1.2,2.9,3.6,4.3,4.8,5.5,6.2,6.8,7.05])jShot(t)}catch(e){SHEET.fail(e)}
SHEET.done();
