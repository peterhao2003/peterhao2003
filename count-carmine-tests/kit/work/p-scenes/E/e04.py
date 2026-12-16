import sys;sys.path.insert(0,__import__('os').path.dirname(__file__));from mkE import put
P=[
("return{x0:X+sk*R*ca,y0:fy(l.y+sk*R*sa),x1:X-sk*R*ca,y1:fy(l.y-sk*R*sa),f:-sk}});",
 "const y1=fy(l.y-sk*R*sa);return{x0:X+sk*R*ca,y0:fy(l.y+sk*R*sa),x1:X-sk*R*ca,y1,f:-sk,ae:lerp(.15,1.25,clamp((Yb-y1)/40,0,1))}});   /* ae: the blade's angle at the end of the cut, low enough that it never goes through the floor */"),
("beats.push([t0,t0+TS,u=>dash(p.x0,p.y0,p.x1,p.y1,u,p.f,lerp(-2.4,1.25,eOut(Math.min(1,u*1.25))))],",
 "beats.push([t0,t0+TS,u=>dash(p.x0,p.y0,p.x1,p.y1,u,p.f,lerp(-2.4,p.ae,eOut(Math.min(1,u*1.25))))],"),
("scHero(p.x1,p.y1,{f:p.f,ang:1.25-.1*u,lean:.3,",
 "scHero(p.x1,p.y1,{f:p.f,ang:p.ae-.1*u,lean:.3,"),
("beats.push([t1,t1+.2,u=>scHero(ex,lerp(PT[3].y1,Yb,ease(u)),{f:PT[3].f,ang:1.05,lean:.36,legs:[-1.05,1.45,.95,1.55]})],",
 "beats.push([t1,t1+.2,u=>scHero(ex,lerp(PT[3].y1,Yb,ease(u)),{f:PT[3].f,ang:lerp(PT[3].ae-.1,.12,ease(u)),lean:.36,legs:[-1.05,1.45,.95,1.55]})],"),
("[t1+.2,2.05,u=>{scHero(ex,Yb,{f:PT[3].f,ang:1.05+.03*u,lean:.36,",
 "[t1+.2,2.05,u=>{scHero(ex,Yb,{f:PT[3].f,ang:.12+.03*u,lean:.36,"),
("[2.1,2.3,u=>scHero(ex,Yb,{f:PT[3].f,ang:lerp(1.08,.25,eOut(u)),",
 "[2.1,2.3,u=>scHero(ex,Yb,{f:PT[3].f,ang:lerp(.15,.25,eOut(u)),"),
]
put('04_fin_floor',P)
