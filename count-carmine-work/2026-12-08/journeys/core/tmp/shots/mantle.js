window.__variants=[{w:0,label:'sword'},{w:1,w2:0,race:'vampire',shield:'std',label:'spear vampire shield'},{w:4,race:'sylph',armor:true,label:'daggers sylph armour'}];window.__zoom=2.6;window.__times=[[3.75,'mantle .12'],[3.95,'mantle .3'],[4.15,'mantle .45'],[4.3,'mantle .58'],[4.45,'mantle .7'],[4.6,'mantle .83'],[4.75,'mantle .96'],[5.0,'look in'],[5.5,'look'],[6.3,'bal a'],[6.6,'bal b'],[7.0,'bal c']];
/* a test-only scene: a rock wall to climb (face at x=310), a lip at T1, a look and a balancing walk on top. Used by the pose sheets and tests */
const PT1=G-170;
JNY.ptest={init(J){J.x0=0;J.x1=1000;J.y0=-300;J.y1=H;J.gy=x=>x<310?G:PT1;
  J.segs=[{k:'walk',x0:120,x1:300,d:1},{k:'climb',x:300,y0:G,y1:PT1+50,d:2.6},{k:'mantle',x:300,y0:PT1+50,y1:PT1,d:1.2},{k:'look',d:1.3},{k:'walk',x0:318,x1:520,d:1.5,pose:'bal'}];J.dur=7.6},
 world(J){g.fillStyle='#4a3a30';g.fillRect(310,PT1,600,H-PT1+40);g.fillStyle='#6a5444';g.fillRect(310,PT1,600,6);g.fillStyle='#3c6a3a';g.fillRect(310,PT1-3,600,4);
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;for(let y=PT1+20;y<G;y+=17){g.beginPath();g.moveTo(310,y);g.lineTo(330,y+3);g.stroke()}
  g.fillStyle='#2f6a34';g.fillRect(0,G,310,80);g.strokeStyle='#ff3a3a';g.lineWidth=.6;g.beginPath();g.moveTo(310,PT1-60);g.lineTo(310,G+10);g.stroke();g.strokeStyle=OL;g.lineWidth=1.3}};
/* draws the world and the hero k times bigger around the hero into a sheet cell */
function zoomCell(J,label,k){const cw=SHEET.cw,ch=Math.round(cw*9/16),c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d'),og=g;g=x;
 try{x.fillStyle='#9cc8ec';x.fillRect(0,0,cw,ch);x.setTransform(k,0,0,k,cw/2-(P.x+4)*k,ch*.5-(P.y-30)*k);JNY.ptest.world(J);drawP()}catch(e){SHEET.fail(e)}finally{g=og}
 SHEET.cells.push({c,label})}
/* contact sheet of the climb, mantle, look and balance poses for several weapons, races and armour. Run with kit/shot.sh (pose-scene.js is prepended by shot-poses.sh) */
try{SHEET.start(4,380);
 const V=window.__variants||[{w:0,label:'sword human'},{w:3,w2:1,race:'vampire',label:'bow+spear vampire'},{w:2,race:'wolfkin',armor:true,label:'axe wolfkin armour'},{w:4,race:'goblin',label:'daggers goblin'},{w:5,race:'sylph',shield:'std',label:'rapier sylph'},{w:1,w2:0,shield:'std',armor:true,label:'spear+sword shield armour'}];
 const TS=window.__times||[[1.3,'climb a'],[1.62,'climb b'],[1.95,'climb c'],[3.95,'mantle .3'],[4.26,'mantle .55'],[4.5,'mantle .75'],[4.7,'mantle .92'],[5.5,'look']];
 for(const v of V){jTest('ptest',v);for(const [t,l] of TS){const J=jAt(t);if(!J){SHEET.fail('journey ended');break}zoomCell(J,v.label+' / '+l,window.__zoom||2.4)}}
}catch(e){SHEET.fail(e)}
SHEET.done();
