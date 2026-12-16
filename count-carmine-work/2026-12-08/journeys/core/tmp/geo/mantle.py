import math,sys
def ease(t): return t*t*(3-2*t)
def clamp(v,a,b): return max(a,min(b,v))
def lerp(a,b,t): return a+(b-a)*t
FS=(2.9,-38.6);BS=(-3.9,-38.9)
def rot(p,ln):
  c,s=math.cos(ln),math.sin(ln);return (p[0]*c-p[1]*s,p[0]*s+p[1]*c)
def loc(w,f,ln):
  X,Y=w[0]-f[0],w[1]-f[1];c,s=math.cos(ln),math.sin(ln);return (X*c+Y*s,-X*s+Y*c)
# body keys: u, dx, dy(rel lip), ln, lg
K=[(0,0,50,0,[.18,.35,.3,.5]),(.36,-1,26,.12,[-.95,1.5,.15,.35]),(.62,2,17,.5,[-1.6,2.3,.35,.7]),(.82,9.5,0,.25,[-1,1.6,.2,.6]),(1,18,0,0,[0,0,0,0])]
exec(open(sys.argv[1]).read()) if len(sys.argv)>1 else None
def body(u):
  j=0
  while j<len(K)-2 and u>K[j+1][0]: j+=1
  a,b=K[j],K[j+1];e=ease(clamp((u-a[0])/(b[0]-a[0]),0,1))
  return (lerp(a[1],b[1],e),lerp(a[2],b[2],e)),lerp(a[3],b[3],e),[lerp(a[4][k],b[4][k],e) for k in range(4)]
def hands(u,f,ln):
  # world targets for planted phases, local for free
  P1,P2=HP  # press points
  if u<=HU[0]:
    fw=(12,-1.5);q=ease(clamp(u/.2,0,1));bw=(lerp(9.4,9,q),lerp(1.4,-1.5,q))
    return loc(fw,f,ln),loc(bw,f,ln)
  if u<=HU[1]:
    q=(u-HU[0])/(HU[1]-HU[0]);qf=ease(clamp(q/.75,0,1));qb=ease(clamp((q-.25)/.75,0,1))
    fw=(lerp(12,P1[0],qf),-1.5-3*math.sin(math.pi*qf));bw=(lerp(9,P2[0],qb),-1.5-3*math.sin(math.pi*qb))
    return loc(fw,f,ln),loc(bw,f,ln)
  if u<=HU[2]: return loc((P1[0],-1.5),f,ln),loc((P2[0],-1.5),f,ln)
  if u<=HU[3]:
    q=ease((u-HU[2])/(HU[3]-HU[2]));a=loc((P1[0],-1.5),f,ln);b=loc((P2[0],-1.5),f,ln)
    return (lerp(a[0],TH[0][0],q),lerp(a[1],TH[0][1],q)),(lerp(b[0],TH[1][0],q),lerp(b[1],TH[1][1],q))
  q=ease((u-HU[3])/(1-HU[3]))
  return (lerp(TH[0][0],7,q),lerp(TH[0][1],-26,q)),(lerp(TH[1][0],-5.5,q),lerp(TH[1][1],-26,q))
try: HP
except NameError: HP=((19,0),(15,0))
try: HU
except NameError: HU=(.36,.48,.66,.84)
try: TH
except NameError: TH=((9,-25),(5,-25.5))
def legPts(th,kn,front):
  hx=1.3 if front else -1.5;hy=-23;kx=hx-11*math.sin(th);ky=hy+11*math.cos(th);a=th+kn
  tx=kx+9.3*math.cos(a)-12.2*math.sin(a);ty=ky+9.3*math.sin(a)+12.2*math.cos(a);fx=kx-13*math.sin(a);fy=ky+13*math.cos(a)
  return {'k':(kx,ky),'toe':(tx,ty),'heel':(fx,fy)}
BODY={'belt':(6.2,-23.2),'skirt':(7.6,-18),'belly':(6.6,-29.4),'chest':(10.4,-36),'hip':(0,-23)}
worst={}
def put(k,v,info):
  if k not in worst or v>worst[k][0]: worst[k]=(round(v,2),info)
for i in range(0,1001):
  u=i/1000;f,ln,lgv=body(u);fh,bh=hands(u,f,ln)
  put('front reach',math.hypot(fh[0]-FS[0],fh[1]-FS[1]),(u,[round(v,1) for v in fh]))
  put('back reach',math.hypot(bh[0]-BS[0],bh[1]-BS[1]),(u,[round(v,1) for v in bh]))
  pts=dict(BODY)
  for nm,th,kn,fr in (('F',lgv[0],lgv[1],1),('B',lgv[2],lgv[3],0)):
    for pn,p in legPts(th,kn,fr).items(): pts[nm+pn]=p
  for nm,p in pts.items():
    w=rot(p,ln);wx,wy=f[0]+w[0],f[1]+w[1]
    if wx>10 and wy>0: put('rock '+nm,min(wx-10,wy),(u,round(wx,1),round(wy,1)))
for k,v in sorted(worst.items()): print(k,v)
for u in [0,.2,.36,.42,.48,.55,.62,.66,.72,.8,.84,.9,1]:
  f,ln,lgv=body(u);fh,bh=hands(u,f,ln);print(u,'feet',[round(v,1) for v in f],'ln',round(ln,2),'fh',[round(v,1) for v in fh],'bh',[round(v,1) for v in bh], 'rF',round(math.hypot(fh[0]-FS[0],fh[1]-FS[1]),1),'rB',round(math.hypot(bh[0]-BS[0],bh[1]-BS[1]),1))
