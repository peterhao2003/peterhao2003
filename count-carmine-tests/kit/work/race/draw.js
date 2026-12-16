/* ---------- Osteichthyes, the bony fish folk: what drawP adds for them, at the places where the other races' features are drawn ----------
   sea-green skin with a pale throat, gill slits and a few scales on the cheek, a big round lidless eye with a gold ring, fin ears that stand
   out past the helmet, a spined crest over the helmet, a dorsal fin down the back and a short forked tail, webbed hands with a fin at the wrist,
   and a slow glint that runs over the fins and scales. Armour never hides any of it. Under water (wetP) the fins spread a little.
   The camp picture (fiPic) uses the same colours */
const fiCol={sk:'#5cb8a0',skD:'#3c8a7c',th:'#e2f6ec',sc:'rgba(20,80,70,.55)',fin:'rgba(170,240,232,.9)',ray:'#2a7f78',dk:'#1f4a44',ring:'#ffd86a'};
let fiSp=1;   /* how far the fins are spread: 1 on land, a little more under water (set once per frame by fiBack, the first fish hook drawP calls) */
/* a fin: spines from the base points b to the tips t ([x,y,x,y,...]), a see-through membrane with a scalloped edge between them and an outline.
   The glint (gl, 0 = none, as in the camp picture) is one light stroke that walks from spine to spine */
function fiFin(b,t,col,gl){const n=t.length/2;g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(t[0],t[1]);
 for(let i=1;i<n;i++){const j=2*i;g.quadraticCurveTo((t[j-2]+t[j])*.38+(b[j-2]+b[j])*.12,(t[j-1]+t[j+1])*.38+(b[j-1]+b[j+1])*.12,t[j],t[j+1])}
 for(let i=n-1;i>=0;i--)g.lineTo(b[2*i],b[2*i+1]);g.closePath();g.fillStyle=col||fiCol.fin;g.fill();g.strokeStyle=OL;g.lineWidth=.9;g.stroke();
 g.strokeStyle=fiCol.ray;g.lineWidth=.55;g.beginPath();for(let i=0;i<n;i++){g.moveTo(b[2*i],b[2*i+1]);g.lineTo(t[2*i]*.92+b[2*i]*.08,t[2*i+1]*.92+b[2*i+1]*.08)}g.stroke();
 if(gl){const u=(T*.9+gl)%2.2;if(u<1){const i=Math.min(n-1,Math.floor(u*n)),a=Math.sin(u*n%1*PI);g.strokeStyle='rgba(245,255,252,'+(.85*a).toFixed(2)+')';g.lineWidth=.8;
  g.beginPath();g.moveTo(b[2*i]*.55+t[2*i]*.45,b[2*i+1]*.55+t[2*i+1]*.45);g.lineTo(t[2*i]*.95+b[2*i]*.05,t[2*i+1]*.95+b[2*i+1]*.05);g.stroke()}}
 g.strokeStyle=OL;g.lineWidth=1.3}
/* a fan fin: every spine starts at (x,y); angles a0..a1, lengths L, a flutter of fl radians, spread sp */
function fiFan(x,y,a0,a1,L,fl,sp,col,gl){const n=L.length,am=(a0+a1)/2,b=[],t=[];
 for(let i=0;i<n;i++){const a=am+(a0-am+(a1-a0)*i/(n-1))*sp+(fl?Math.sin(T*5+i*1.3)*fl:0);b.push(x,y);t.push(x+Math.cos(a)*L[i]*sp,y+Math.sin(a)*L[i]*sp)}fiFin(b,t,col,gl)}
/* the back, drawn over the cape: a dorsal fin down the spine, and a short tail that ends in a forked fin, swaying like the cape */
function fiBack(by,cs,cw){fiSp=wetP()?1.12:1;
 const s=fiSp,sw=cs*.1+cw*.15,b=[],t=[];
 for(let i=0;i<4;i++){const y=-39+i*2.9+by;b.push(-7.9-i*.15,y);t.push(-7.9-(4.4-i*.7)*s-sw*(.4+i*.15),y-2.6+i*.9)}fiFin(b,t,0,.3);
 const tx=-10.6-cs*.2,ty=-23.4+by+cw*.3;
 g.fillStyle=fiCol.sk;g.lineWidth=1.1;g.beginPath();g.moveTo(-5.6,-26.6+by);g.quadraticCurveTo(-8.2,-25.6+by,tx,ty-1.3);g.lineTo(tx,ty+1.3);g.quadraticCurveTo(-8.2,-21+by,-5.6,-21.4+by);g.closePath();g.fill();g.stroke();
 fiFan(tx+.5,ty,PI-.75,PI+.75,[6.4,4.2,3,4.2,6.4],.05,s,0,1.1)}
/* the face, instead of the human nose and mouth: a pale throat, three scales on the cheek with a light that slides over them, two gill slits
   behind the jaw and a wide fish mouth (open while attacking) */
function fiFace(hy,angry){g.save();g.beginPath();g.ellipse(.9,hy,5.9,6.4,0,0,TAU);g.clip();
 g.fillStyle=fiCol.th;g.beginPath();g.ellipse(3.6,hy+5.9,3,1.5,-.2,0,TAU);g.fill();
 g.lineWidth=.6;g.strokeStyle=fiCol.sc;g.beginPath();for(let c=0;c<3;c++){const x=-.6+c*1.35,y=hy-.2+(c===1?1.2:0);g.moveTo(x+.9*Math.cos(.2),y+.9*Math.sin(.2));g.arc(x,y,.9,.2,PI-.2)}g.stroke();
 {const u=(T*.7)%1.8;if(u<1){g.strokeStyle='rgba(240,255,250,'+(.8*Math.sin(u*PI)).toFixed(2)+')';g.beginPath();g.arc(-.6+u*2.7,hy-.4+Math.sin(u*PI)*.8,.8,.5,PI-.5);g.stroke()}}
 g.strokeStyle=fiCol.dk;g.lineWidth=.7;g.beginPath();for(const x of [-.8,.6]){g.moveTo(x+.5,hy+2.6);g.quadraticCurveTo(x-.4,hy+3.9,x+.3,hy+5.3)}g.stroke();
 g.restore();
 g.strokeStyle=fiCol.dk;g.lineWidth=.9;g.beginPath();g.moveTo(6.9,hy+3.2);g.quadraticCurveTo(5.4,hy+(angry?4.9:4.3),3.4,hy+3.8);g.stroke();
 if(angry){g.fillStyle='#1f2a3a';g.beginPath();g.ellipse(6,hy+3.95,.9,.7,0,0,TAU);g.fill()}
 g.strokeStyle=OL;g.lineWidth=1.3}
/* a big round lidless eye with a gold ring: it covers the human eye, and a fish never blinks */
function fiEye(hy){g.fillStyle=fiCol.ring;g.strokeStyle=fiCol.dk;g.lineWidth=.7;circ(4.3,hy+.9,2.1);g.fill();g.stroke();
 g.fillStyle='#0e1a22';circ(4.6,hy+.9,1.15);g.fill();g.fillStyle='#ffffff';circ(4.95,hy+.35,.42);g.fill();g.strokeStyle=OL;g.lineWidth=1.3}
/* a fin ear behind the cheek, swept back past the helmet's neck guard and drawn over it, so armour never hides it */
function fiEar(hy){fiFan(-1.4,hy+2.2,PI-.55,PI+.5,[5.4,7,6.2],.04,fiSp,0,.7)}
/* a short crest of spines along the top of the helmet, in front of the plume, leaning back */
function fiCrest(hy,cs,lift){const b=[],t=[],H=[2.2,3,3.4,3],sw=cs*.06;
 for(let i=0;i<4;i++){const a=PI*(1.83-i*.08),x=.9+Math.cos(a)*6.9,y=hy-.8+Math.sin(a)*6.9,h=H[i]*fiSp;b.push(x,y);t.push(x+Math.cos(a)*h-1.4-sw*(i/3),y+Math.sin(a)*h-lift*.02*i)}
 fiFin(b,t,0,1.5)}
/* webbed hands: a small fin trails from the wrist along the forearm, on the side away from the weapon */
function fiWeb(hx,hy,ux,uy){const nx=-uy,ny=ux,b=[],t=[];
 for(let i=0;i<3;i++){const d=2.2+i*1.7,L=3.4-i*.6;b.push(hx-ux*d+nx*1.6,hy-uy*d+ny*1.6);t.push(hx-ux*(d+2.2)+nx*(1.6+L),hy-uy*(d+2.2)+ny*(1.6+L))}
 fiFin(b,t,0,0)}
/* the camp picture: fin ears, a crest, sea-green skin with a pale throat, scales, gills and big gold-ringed eyes */
function fiPic(){g.save();
 for(const s of [-1,1])fiFan(22+s*8.5,26.5,s>0?-.85:PI+.85,s>0?.55:PI-.55,[11.5,14.5,12],0,1,0,0);
 const b=[],t=[];for(let i=0;i<5;i++){const a=PI*(1.22+i*.14),L=17.5-Math.abs(i-2)*1.6;b.push(22+Math.cos(a)*10.5,24+Math.sin(a)*10.5);t.push(22+Math.cos(a)*L,24+Math.sin(a)*L)}fiFin(b,t,0,0);
 g.strokeStyle=OL;g.lineWidth=1.4;g.fillStyle=fiCol.sk;circ(22,24,11);g.fill();g.stroke();
 g.save();circ(22,24,11);g.clip();g.fillStyle=fiCol.th;g.beginPath();g.ellipse(22,34,7.5,4.6,0,0,TAU);g.fill();
 g.strokeStyle=fiCol.sc;g.lineWidth=.8;for(let r=0;r<2;r++)for(let c=0;c<4-r;c++){g.beginPath();g.arc(16.5+c*3.6+r*1.8,15.5+r*2.6,1.6,.15,PI-.15);g.stroke()}
 g.strokeStyle='rgba(240,255,250,.85)';g.beginPath();g.arc(23.7,15.3,1.4,.4,PI-.4);g.stroke();
 g.strokeStyle=fiCol.dk;g.lineWidth=1;g.beginPath();for(const s of [-1,1])for(const d of [0,2.2]){const x=22+s*(8.6-d);g.moveTo(x,24.5);g.quadraticCurveTo(x+s*1.2,27,x,29.5)}g.stroke();g.restore();
 g.lineWidth=1;g.strokeStyle=fiCol.dk;for(const x of [17,27]){g.fillStyle=fiCol.ring;circ(x,22.5,3.3);g.fill();g.stroke();g.fillStyle='#0e1a22';circ(x,22.7,1.8);g.fill();g.fillStyle='#ffffff';circ(x+.7,21.8,.6);g.fill()}
 g.lineWidth=1.2;g.beginPath();g.moveTo(18.5,29.4);g.quadraticCurveTo(22,31.4,25.5,29.4);g.stroke();
 g.restore();g.strokeStyle=OL;g.lineWidth=1.4}
