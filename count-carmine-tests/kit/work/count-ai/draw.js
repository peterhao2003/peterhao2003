/* ---------- the smarter Count's warnings (1.5.0), drawn behind him ----------
   The Crimson Heron: a blue column exactly as wide as the spring hits and as high as it goes, filling up as he crouches, then a streak as he rises.
   The landing of his dive reaches CAH above the floor, higher than a jump: a red band that tall stands over its circle */
function caTall(x,r,a){g.fillStyle=hexA(BRED,.08+.14*a);g.fillRect(x-r,G-CAH,r*2,CAH);g.strokeStyle=hexA(BRED,.35+.45*a);g.lineWidth=2;g.setLineDash([8,6]);g.lineDashOffset=-T*30;
 g.beginPath();g.moveTo(x-r,G);g.lineTo(x-r,G-CAH);g.lineTo(x+r,G-CAH);g.lineTo(x+r,G);g.stroke();g.setLineDash([]);g.lineDashOffset=0}
function caDrawB(s){
 if(s==='cah1'||s==='cah2'){const x=B.cahx,w=br(40),p=s==='cah1'?clamp(1-B.t/(B.cahm||.75),0,1):1,pu=.5+.5*Math.sin(T*24),top=CATOP-24;
  g.fillStyle=hexA(TELC.w,.08+.1*p);g.fillRect(x-w,top,w*2,G-top);g.fillStyle=hexA(TELC.w,.12+.2*p);g.fillRect(x-w,G-(G-top)*p,w*2,(G-top)*p);
  g.strokeStyle=hexA(TELC.w,.45+.45*pu);g.lineWidth=2.4;g.setLineDash([9,7]);g.lineDashOffset=T*40;g.beginPath();g.moveTo(x-w,G);g.lineTo(x-w,top);g.moveTo(x+w,G);g.lineTo(x+w,top);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
  g.fillStyle=hexA(TELC.w,.5+.4*pu);for(const dy of [0,1,2]){const ay=G-60-dy*90-((T*90)%90);if(ay<top+10)continue;g.beginPath();g.moveTo(x,ay-9);g.lineTo(x+8,ay+3);g.lineTo(x-8,ay+3);g.closePath();g.fill()}   /* arrows up the column */
  if(s==='cah2'){pillar(x,G+2,34,G-B.y+10,TELC.w,.75);pillar(x,G+2,10,G-B.y+10,'#ffffff',.5)}}
 if(s==='dive2'&&B.dx!==undefined)caTall(B.dx,br(110),.5+.5*Math.sin(T*18));
 for(const z of zones)if(z.cah&&!z.done)caTall(z.x,z.r,1)}
