import math
def ease(t): return t*t*(3-2*t)
def clamp(v,a,b): return max(a,min(b,v))
def lerp(a,b,t): return a+(b-a)*t
FS=(2.9,-38.6);BS=(-3.9,-38.9)
def rot(p,ln):
  c,s=math.cos(ln),math.sin(ln);return (p[0]*c-p[1]*s,p[0]*s+p[1]*c)
def loc(w,f,ln):
  X,Y=w[0]-f[0],w[1]-f[1];c,s=math.cos(ln),math.sin(ln);return (X*c+Y*s,-X*s+Y*c)
K=[(0,0,50,0,[.18,.35,.3,.5]),(.34,-1,26,.12,[-.95,1.5,.15,.35]),(.56,-3,19,.5,[.3,.3,.45,.5]),(.74,4,3,.45,[-1.75,2.35,.35,.7]),(.88,11,0,.2,[-.5,.8,.15,.3]),(1,18,0,0,[0,0,0,0])]
PF,PB=17,13
KN=((10.5,-27.5),(7,-28));THG=((8,-24),(4,-25));RST=((7,-26),(-5.5,-26))
HU=(.34,.46,.58,.72,.88)
import sys
if len(sys.argv)>1: exec(sys.argv[1])
def body(u):
  j=0
  while j<len(K)-2 and u>K[j+1][0]: j+=1
  a,b=K[j],K[j+1];e=ease(clamp((u-a[0])/(b[0]-a[0]),0,1))
  return (lerp(a[1],b[1],e),lerp(a[2],b[2],e)),lerp(a[3],b[3],e),[lerp(a[4][k],b[4][k],e) for k in range(4)]
def L2(a,b,q): return (lerp(a[0],b[0],q),lerp(a[1],b[1],q))
def hands(u,f,ln):
  if u<=HU[1]:
    q=ease(clamp(u/.2,0,1));bw=(lerp(9.4,9,q),lerp(1.4,-1.5,q));fw=(12,-1.5)
    if u>HU[0]:
      q=(u-HU[0])/(HU[1]-HU[0]);qf=ease(clamp(q/.75,0,1));qb=ease(clamp((q-.25)/.75,0,1))
      fw=(lerp(12,PF,qf),-1.5-3*math.sin(math.pi*qf));bw=(lerp(9,PB,qb),-1.5-3*math.sin(math.pi*qb))
    return loc(fw,f,ln),loc(bw,f,ln),'w'
  if u<=HU[2]: return loc((PF,-1.5),f,ln),loc((PB,-1.5),f,ln),'w'
  if u<=HU[3]:
    q=ease((u-HU[2])/(HU[3]-HU[2]));return L2(loc((PF,-1.5),f,ln),KN[0],q),L2(loc((PB,-1.5),f,ln),KN[1],q),'r'
  if u<=HU[4]:
    q=ease((u-HU[3])/(HU[4]-HU[3]));return L2(KN[0],THG[0],q),L2(KN[1],THG[1],q),'k'
  q=ease((u-HU[4])/(1-HU[4]));return L2(THG[0],RST[0],q),L2(THG[1],RST[1],q),'t'
def legPts(th,kn,front):
  hx=1.3 if front else -1.5;hy=-23;kx=hx-11*math.sin(th);ky=hy+11*math.cos(th);a=th+kn
  tx=kx+9.3*math.cos(a)-12.2*math.sin(a);ty=ky+9.3*math.sin(a)+12.2*math.cos(a);fx=kx-13*math.sin(a);fy=ky+13*math.cos(a)
  return {'k':(kx,ky),'toe':(tx,ty),'heel':(fx,fy)}
BODY={'belt':(6.2,-23.2),'skirt':(7.6,-18),'belly':(6.6,-29.4),'chest':(10.4,-36),'hip':(0,-23),'head':(6.8,-49.6),'nose':(8.1,-46.4)}
worst={}
def put(k,v,info):
  if k not in worst or v>worst[k][0]: worst[k]=(round(v,2),info)
for i in range(0,1001):
  u=i/1000;f,ln,lgv=body(u);fh,bh,ph=hands(u,f,ln)
  put('front reach',math.hypot(fh[0]-FS[0],fh[1]-FS[1]),(u,[round(v,1) for v in fh]))
  put('back reach',math.hypot(bh[0]-BS[0],bh[1]-BS[1]),(u,[round(v,1) for v in bh]))
  pts=dict(BODY)
  for nm,th,kn,fr in (('F',lgv[0],lgv[1],1),('B',lgv[2],lgv[3],0)):
    for pn,p in legPts(th,kn,fr).items(): pts[nm+pn]=p
  for nm,p in pts.items():
    w=rot(p,ln);wx,wy=f[0]+w[0],f[1]+w[1]
    if wx>10 and wy>0: put('rock '+nm,min(wx-10,wy),(u,round(wx,1),round(wy,1)))
for k,v in sorted(worst.items()): print(k,v)
for u in [0,.1,.2,.34,.4,.46,.52,.58,.65,.72,.8,.88,.94,1]:
  f,ln,lgv=body(u);fh,bh,ph=hands(u,f,ln)
  ft=legPts(lgv[0],lgv[1],1)['toe'];ft=rot(ft,ln)
  print(u,ph,'feet',[round(v,1) for v in f],'ln',round(ln,2),'fh',[round(v,1) for v in fh],'bh',[round(v,1) for v in bh], 'rF',round(math.hypot(fh[0]-FS[0],fh[1]-FS[1]),1),'rB',round(math.hypot(bh[0]-BS[0],bh[1]-BS[1]),1),'Ftoe w',round(f[0]+ft[0],1),round(f[1]+ft[1],1))
