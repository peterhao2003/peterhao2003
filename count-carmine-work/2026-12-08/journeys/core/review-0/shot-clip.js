/* REVIEW sheet: a scene throws in world() inside two nested save+clip at J.t>1; the journey ends; what does the island look like after arriving? */
try{SHEET.start(2,560);
 JNY.clipthrow={init(J){J.x0=0;J.x1=1200;J.y0=0;J.y1=H;J.gy=()=>G;J.segs=[{k:'walk',x0:40,x1:600,d:3}];J.dur=6},
  world(J){if(J.t>1){g.save();g.beginPath();g.rect(J.cx+300,J.cy+150,200,150);g.clip();g.save();g.beginPath();g.rect(J.cx+300,J.cy+150,200,150);g.clip();throw new Error('draw boom')}}};
 const J=jTest('clipthrow',{s:5});
 const st=t=>{let n=0;while(n++<20000){if(cut&&cut.kind==='journey'&&cut.j.t>=t)break;if(!cut&&n>1)break;T+=1/60;DT=1/60;step(1/60);fade=Math.max(0,fade-1.6/60)}};
 st(.9);fade=0;draw();SHEET.grab('journey t=0.9 (before the scene error)');
 st(1.05);draw();
 let n=0;while(cut&&n++<2000){T+=1/60;DT=1/60;step(1/60);fade=Math.max(0,fade-1.6/60);draw()}
 for(let i=0;i<90;i++){T+=1/60;DT=1/60;step(1/60);fade=Math.max(0,fade-1.6/60)}fade=0;draw();SHEET.grab('island '+wv+' 1.5 s after arriving (cut='+(cut&&cut.kind)+')');
 K.d=1;for(let i=0;i<120;i++){T+=1/60;DT=1/60;step(1/60)}K.d=0;fade=0;draw();SHEET.grab('after walking right 2 s, x='+Math.round(P.x));
}catch(e){SHEET.fail(e)}
SHEET.done();
