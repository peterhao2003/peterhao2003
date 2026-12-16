import itertools,subprocess,math,io,contextlib
src=open('m2.py').read().split("for k,v in sorted(worst.items())")[0]
best=[]
for bx,by,bl,kt,k3x,k3y in itertools.product([-3,-2,-1],[6,8,10],[.55,.6,.7],[-1.0,-1.2,-1.4],[3,5],[0,1,2]):
  pre=f"K=[(0,0,50,0,[.18,.35,.3,.5]),(.34,-1,26,.12,[-.95,1.5,.15,.35]),(.52,-3,19,.5,[.3,.3,.45,.5]),(.64,{bx},{by},{bl},[{kt},2.2,.4,.5]),(.77,{k3x},{k3y},.4,[-1.6,2.3,.35,.7]),(.89,11,-.5,.18,[-.5,.8,.15,.3]),(1,18,0,0,[0,0,0,0])]\nHU=(.34,.44,.53,.62,.86)\n"
  g={'__name__':'x'};code=src.replace("if len(sys.argv)>1: exec(sys.argv[1])",pre)
  exec(code,g);w=g['worst']
  rk=max([v[0] for k,v in w.items() if k.startswith('rock') and k not in('rock chest','rock belt')]+[0]);rb=w['back reach'][0];rf=w['front reach'][0]
  best.append((max(rk,(rb-16.4)*2,(rf-16.4)*2),rk,rb,rf,(bx,by,bl,kt,k3x,k3y)))
best.sort()
for b in best[:8]:print(b)
