/* the trident's own moves (tr: drawn by trPose). On the ground, light: a thrust whose head turns as it drives home, a twirl round the hand that sweeps
   both sides, a rising fork; heavy: a two-handed plunge that pins the foe, an undertow sweep from low behind. In the air: thrusts angled down, the twirl,
   and a two-handed stab straight down. With a shield it bashes and braces like the spear */
SWG[6]={L:[{t:'tthr',tr:1,an:-.05,pull:-12,push:34,lg:6},{t:'twirl',tr:1,lg:2},{t:'fork',tr:1,hop:7,lg:7}],H:[{t:'pin',tr:1,lg:11},{t:'surge',tr:1,lg:9}]};
SWGA[6]={L:[{t:'tthr',tr:1,an:.6,pull:-10,push:32,lg:3},{t:'twirl',tr:1,lg:2},{t:'tthr',tr:1,an:.95,pull:-12,push:36,lg:4}],H:[{t:'pin',tr:1,air:1,lg:6}]};
SWS[6]=SWS[1];
function trPose(o,v,p,hp,q,r,wd){
 const t=v.t,E=ease(q),R=eOut(r),w0=p<hp;o.tr=1;
 if(t==='tthr'){o.ang=v.an+o.j*.04;o.off=w0?lerp(0,v.pull,wd):(q<1?lerp(v.pull,v.push,E):lerp(v.push,0,R));o.tw=w0?0:E*PI}
 else if(t==='twirl'){/* gripped at the middle of the shaft, it turns one and a quarter times round the hand */
  const a1=-.9+TAU*1.25;o.ang=w0?lerp(-.3,-.9,wd):(q<1?-.9+E*TAU*1.25:lerp(a1,TAU-.3,R));o.off=w0?lerp(0,-44,wd):(q<1?-44:lerp(-44,0,R));
  o.aa=w0?lerp(.14,.5,wd):(q<1?.5:lerp(.5,.14,R));o.lean=0;o.a0=-.9;o.a1=a1}
 else if(t==='fork'){o.ang=w0?lerp(-.3,.55,wd):(q<1?lerp(.55,-1.15,E):lerp(-1.15,-.3,R));o.off=w0?lerp(0,-8,wd):(q<1?lerp(-8,30,E):lerp(30,0,R));o.lean=w0?.06*wd:-.1*(1-R);o.a0=.55;o.a1=-1.15}
 else if(t==='pin'){const a0=v.air?-1.25:-2.05,a1=v.air?1.3:1,h=r<.45?0:eOut((r-.45)/.55);
  o.ang=w0?lerp(-.3,a0,wd):(q<1?lerp(a0,a1,E):lerp(a1,-.3,h));o.off=w0?lerp(0,-8,wd):(q<1?lerp(-8,22,E):lerp(22,0,h));o.two=-15;
  o.lean=w0?-.08*wd:(q<1?.3*E:.3*(1-h));if(!v.air)o.dy=w0?-7*wd:(q<1?-7*(1-E):0);o.a0=a0;o.a1=a1}
 else{/* surge: from low behind, up and over in front */
  o.ang=w0?lerp(-.3,1.7,wd):(q<1?lerp(1.7,-1.05,E):lerp(-1.05,-.3,R));o.off=w0?-6*wd:(q<1?lerp(-6,18,E):lerp(18,0,R));o.two=-14;o.lean=w0?-.1*wd:.22*(1-R);o.a0=1.7;o.a1=-1.05}}
/* poses outside a swing: raising the bubble, holding it as it swells, the strike after the burst, the Air Smash, the throw */
function trPoseK(k0,sp){
 if(k0==='aegis'){if(P.hk){const c=P.trSw||0;return{ang:-1.5+Math.sin(T*40)*.03*c,off:2-5*c,lean:-.06,st:1}}const u=eOut(clamp(P.e/.12,0,1));return{ang:lerp(-.3,-1.45,u),off:6*u,lean:-.04*u,st:1}}
 if(k0==='plunge'){const h0=clamp(P.e/.09,0,1);return{ang:P.did?1.3:(P.e<.09?lerp(-.3,-1.55,h0):1.45),off:P.did?16:(P.e<.09?-8*h0:14)}}
 if(k0||sp)return null;
 if(P.trW>0){const u=1-P.trW/.1;return{ang:lerp(-.3,-.75,eOut(u)),off:-14*u,lean:-.1*u}}
 if(P.trF>0){const u=1-P.trF/.24;return{ang:lerp(-.05,-.3,u*u),off:lerp(16,0,eOut(u)),lean:.14*(1-u)}}
 if(P.trBu&&P.trBu.l>P.trBu.m-.3){const u=(P.trBu.m-P.trBu.l)/.3;return{ang:lerp(-1.5,1.15,eOut(clamp(u*2.5,0,1))),off:10*(1-u),lean:.2*(1-u),st:1}}
 return null}
/* where the back hand holds the shaft, as a distance along it from the front hand (0: one hand) */
function trTwo(sp,k0){return sp?sp.two||0:(k0==='aegis'||k0==='plunge'?-14:0)}
/* the trails of the trident's moves: water follows the tines */
function trTrail(sp,px,py,hX,hY,ca,sa,ang){
 const t=sp.t,c=sp.col,th=.3+.1*Math.abs(sp.j),al=g.globalAlpha;
 if(t==='tthr'){thrustFx(hX,hY,ca,sa,118+(P.act==='H'?14:0),c,P.aid);
  /* two strands of water wind round the thrust */
  g.lineWidth=1.6;g.lineCap='round';for(const s of [0,PI]){g.strokeStyle=s?'#e8fffb':c;g.beginPath();for(let i=0;i<=12;i++){const u=i/12,L=30+u*96,w=Math.sin(u*9+sp.q*6+s)*7*(1-u*.4);g.lineTo(hX+ca*L-sa*w,hY+sa*L+ca*w)}g.globalAlpha=al*.8;g.stroke()}g.globalAlpha=al}
 else if(t==='twirl'){const cur=sp.q<1?ang:sp.a1,sw=Math.min(2.6,cur-sp.a0);
  crescent(px,py,64,cur-sw,cur,c,1,th);g.globalAlpha=al*.75;crescent(px,py,58,cur-sw+PI,cur+PI,'#bff8ee',1,.26);g.globalAlpha=al*.5;crescent(px,py,50,cur-sw*.8,cur,'#ffffff',1,.12);g.globalAlpha=al}
 else{const cur=sp.q<1?ang:sp.a1,d=sgn(sp.a1-sp.a0),as=cur-d*Math.min(Math.abs(cur-sp.a0),2.8),R=t==='fork'?92:104;
  crescent(px,py,R,as,cur,c,1,th);g.globalAlpha=al*.55;crescent(px,py,R*.82,as+d*.3,cur,'#e8fffb',1,.16);
  /* drops shed along the arc */
  g.fillStyle='#bff8ee';for(let i=0;i<6;i++){const u=hsh(P.aid,30+i),a=lerp(as,cur,u),rr0=R*(1.02+.1*hsh(P.aid,40+i))+sp.r*14;g.globalAlpha=al*(1-sp.r)*.9;circ(px+Math.cos(a)*rr0,py+Math.sin(a)*rr0,1.6+hsh(P.aid,50+i)*1.4);g.fill()}
  g.globalAlpha=al}}
