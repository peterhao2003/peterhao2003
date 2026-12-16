/* the trident in the world: the flying trident and its wake, the Tidal Aegis bubble, the burst, the tides */
/* a wave with a curling crest, d = the way it runs, h = its height, a = how solid it is */
function trCurl(x,y,d,h,a){
 const al=g.globalAlpha;g.globalAlpha=al*a;
 g.fillStyle=lg(0,y-h*1.1,0,y,'#d8fff8','#3cc8b4','#167a8a');g.beginPath();g.moveTo(x-d*h*1.7,y);g.quadraticCurveTo(x-d*h*.7,y-h*.2,x-d*h*.25,y-h*.85);
 g.quadraticCurveTo(x+d*h*.2,y-h*1.18,x+d*h*.62,y-h*.78);g.quadraticCurveTo(x+d*h*.3,y-h*.8,x+d*h*.2,y-h*.52);g.quadraticCurveTo(x+d*h*.32,y-h*.16,x+d*h*.66,y);g.closePath();g.fill();
 g.strokeStyle='#ffffff';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(x-d*h*.45,y-h*.72);g.quadraticCurveTo(x+d*h*.12,y-h*1.14,x+d*h*.6,y-h*.78);g.stroke();
 g.fillStyle='#ffffff';for(let i=0;i<4;i++){const u=hsh(i,(x|0)%97);circ(x+d*h*(.62-u*.3)+Math.sin(T*20+i)*1.5,y-h*(.8+.25*u),1.2+u*1.4);g.fill()}
 g.globalAlpha=al}
function trDraw(){
 if(!P||P.trGs!==gs||FG)return;trTw=0;
 if(cut){if(P.trO||P.trW>0||P.trA>0||P.trBu||(P.trTd&&P.trTd.length))trHome();return}   /* walking to the next island: no flight or wave is left hanging in the air */
 for(const t of P.trTd||[]){const a=t.f>0?t.f/.35:1,h=34+8*Math.sin(T*9);
  /* the sheet of water it leaves behind */
  for(const [x0,x1,y] of t.fall||t.f>0?t.sh:t.sh.concat([[t.x0,t.x,t.y]])){const xa=Math.min(x0,x1),xb=Math.max(x0,x1);if(xb-xa>2){g.globalAlpha=.42*a;g.fillStyle=lg(x0,0,x1,0,'rgba(79,224,200,0)','rgba(79,224,200,.9)');g.fillRect(xa,y-4,xb-xa,5);g.globalAlpha=1}}
  if(t.fall){/* a curtain of water pouring off the ledge */g.globalAlpha=.75;g.strokeStyle='#bff8ee';g.lineWidth=7;g.lineCap='round';const s=t.sh[t.sh.length-1];g.beginPath();g.moveTo(s[1],s[2]-6);g.quadraticCurveTo(t.x-t.d*6,s[2]-4,t.x,t.y-10);g.stroke();g.globalAlpha=1;halo(t.x,t.y-12,30,'#4fe0c8',.5);continue}
  halo(t.x,t.y-h*.5,h*1.2,'#4fe0c8',.45*a);trCurl(t.x,t.y,t.d,h*(t.f>0?.4+.6*a:1),a)}
 const o=P.trO;
 if(o){const an=o.ret?Math.atan2(o.y-(P.y-34),o.x-P.x):Math.atan2(o.vy,o.vx),h=o.hx;
  if(h.length>=4){g.lineCap='round';for(let i=2;i<h.length;i+=2){const u=i/h.length;g.globalAlpha=u*.65;g.strokeStyle=i>=h.length-4?'#e8fffb':'#4fe0c8';g.lineWidth=1+6*u;g.beginPath();g.moveTo(h[i-2],h[i-1]);g.lineTo(h[i],h[i+1]);g.stroke()}g.globalAlpha=1}
  halo(o.x,o.y,32,'#4fe0c8',.55);weapon2(o.x-Math.cos(an)*46,o.y-Math.sin(an)*46,an,6,0,2,(P.en&&P.en[6])|0);halo(o.x+Math.cos(an)*60,o.y+Math.sin(an)*60,14,'#e8fffb',.8)}
 if(P.trA>0||P.trSw>0){const R0=trR(),x=P.x,y=P.y-30,fi=P.sk0==='aegis'&&!P.hk?clamp((P.e-.06)/.12,0,1):1,fo=P.trSw>0?1:clamp(P.trA/.35,0,1),a=Math.min(fi,fo);
  if(a>0){const R=R0*(.55+.45*fi)+Math.sin(T*7)*1.5,c=P.trSw||0;g.globalAlpha=a;
   g.fillStyle=radg(x,y,R*.3,R,'rgba(79,224,200,0)','rgba(79,224,200,'+(.12+.12*c).toFixed(2)+')','rgba(170,250,236,'+(.45+.2*c).toFixed(2)+')');circ(x,y,R);g.fill();
   g.lineWidth=2.2+3*c;g.strokeStyle='rgba(200,255,246,.85)';g.stroke();
   g.lineCap='round';g.lineWidth=1.4;g.strokeStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(x,y,R*.8,PI*1.12+Math.sin(T*2)*.1,PI*1.42);g.stroke();
   g.lineWidth=1.1;g.strokeStyle='rgba(143,240,220,.6)';for(let i=0;i<3;i++){const b=T*(1.4+i*.5)+i*2.1;g.beginPath();g.arc(x,y,R*(.5+.15*i),b,b+1.1);g.stroke()}
   g.strokeStyle='rgba(143,240,220,.5)';g.lineWidth=1.5;g.beginPath();g.ellipse(x,P.y,R*.8,R*.13,0,0,TAU);g.stroke();
   if(c>0){halo(x,y,R*1.15,'#4fe0c8',.3+.4*c);g.fillStyle='#e8fffb';for(let i=0;i<8;i++){const u=(T*1.7+i/8)%1,b=i*.79+T*2.2,d=R*(1.45-.45*u);g.globalAlpha=a*u;circ(x+Math.cos(b)*d,y+Math.sin(b)*d,1.4+u);g.fill()}g.globalAlpha=a}
   if(P.trFl>0){halo(x,y,R*1.3,'#bff8ee',Math.min(1,P.trFl*3));g.strokeStyle='#ffffff';g.lineWidth=3;circ(x,y,R+2);g.stroke()}
   g.globalAlpha=1}}
 const b=P.trBu;
 if(b){const u=1-b.l/b.m,e=1-(1-u)*(1-u),a=1-u,R=b.R*(.3+.7*e),x=b.x,y=b.y;
  /* a dome of water thrown out and up, and a wave rolling out on each side */
  g.globalAlpha=a*.6;g.fillStyle=radg(x,y,R*.45,R,'rgba(79,224,200,0)','rgba(79,224,200,.28)','rgba(220,255,250,.7)');g.beginPath();g.ellipse(x,y,R,R*.9,0,PI,TAU);g.closePath();g.fill();
  g.globalAlpha=a;g.strokeStyle='#e8fffb';g.lineWidth=4*a+1;g.beginPath();g.ellipse(x,y,R,R*.9,0,PI,TAU);g.stroke();g.strokeStyle='#4fe0c8';g.lineWidth=2.5*a+.6;g.beginPath();g.ellipse(x,y,R*.8,R*.72,0,PI,TAU);g.stroke();g.globalAlpha=1;
  for(const d of [-1,1])trCurl(x+d*R,y,d,26+34*a,a)}
 trTw=0}
