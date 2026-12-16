/* sheet: a pose:'stow' walk (front arm swinging, weapon away) and a short wait kept stowed between a look and a balance walk, zoomed 3x */
JNY.sw={init(J){J.x0=0;J.x1=1000;J.y0=0;J.y1=H;J.gy=()=>G;
  J.segs=[{k:'walk',x0:60,x1:300,d:1.6,pose:'stow'},{k:'look',d:1},{k:'wait',d:.8},{k:'walk',x0:300,x1:420,d:1,pose:'bal'},{k:'walk',x0:420,x1:600,d:1.2}];J.dur=5.8},
 world(J){g.fillStyle='#2f6a34';g.fillRect(J.x0,G,J.x1,80)}};
function swCell(label){const cw=SHEET.cw,ch=Math.round(cw*9/16),c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d'),og=g,k=3;g=x;
 try{x.fillStyle='#9cc8ec';x.fillRect(0,0,cw,ch);x.setTransform(k,0,0,k,cw/2-(P.x+4)*k,ch*.5-(P.y-30)*k);JNY.sw.world(cut.j);drawP()}catch(e){SHEET.fail(e)}finally{g=og}
 SHEET.cells.push({c,label})}
try{SHEET.start(4,380);
 for(const v of [{w:0,shield:'std',label:'sword shield'},{w:1,race:'vampire',label:'spear vamp'},{w:4,race:'goblin',armor:true,label:'daggers goblin'}]){jTest('sw',v);
  for(const [t,l] of [[.3,'stow walk a'],[.42,'stow walk b'],[.54,'stow walk c'],[.66,'stow walk d'],[2.5,'look end'],[2.8,'wait (kept away)'],[3.2,'wait end'],[3.6,'bal'],[4.45,'walk draw .1'],[4.6,'walk draw .25'],[4.9,'walk'],[5.2,'walk']]){const J=jAt(t);if(!J){SHEET.fail('ended at '+t);break}swCell(v.label+' / '+l+' ('+J.seg.k+(J.seg.pose?'/'+J.seg.pose:'')+')')}}
}catch(e){SHEET.fail(e)}
SHEET.done();
