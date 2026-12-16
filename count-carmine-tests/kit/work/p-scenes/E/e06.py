import sys;sys.path.insert(0,__import__('os').path.dirname(__file__));from mkE import put
P=[
("sd=o.x>=hx?1:-1,bx=clamp(hx+sd*(c.hw+22),30,WW-30),kd=-sd,kx=clamp(hx+kd*48,24,WW-24),f=sd,ox=o.x;\n const ko={rot:-PI/2,y:20,limp:1,shut:1,pal:.35,nb:1,f};let hit=-1,tp={x:hx,y:hy};\n const kneel=(u,o2)=>Object.assign({f,ang:lerp(-.3,1.35,ease(u)),",
 "sd=o.x>=hx?1:-1,bx=clamp(hx+sd*(c.hw+22),30,WW-30),kd=-sd,kx0=clamp(hx+kd*48,24,WW-24),kx=scFloor(kx0,y1)===y1?kx0:hx,f=sd,ox=o.x;\n /* ko.y: the body lies on the floor y1 even when the hero died in the air (P.y stays where they fell); kx: thrown back only along the same floor */\n const ko={rot:-PI/2,y:20+y1-hy,limp:1,shut:1,pal:.35,nb:1,f};let hit=-1,tp={x:hx,y:hy},px=ox;\n /* kneeling, the weapon is held low enough that its tip stays above the floor (lengths as drawP draws them) */\n const wl=c.w===1||c.w===6?100:c.w===4?30:c.w===5?64:c.w===3||c.w==='fists'?0:55,amax=wl?Math.asin(18/wl)-.28:9;\n const kneel=(u,o2)=>Object.assign({f,ang:Math.min(lerp(-.3,1.35,ease(u)),amax),"),
("  last(){o.inv=0;o.x=bx;o.y=y1;o.f=-sd;o.s='idle';o.af=0},\n  tick(dt){scTick(c,dt)},",
 "  last(){o.inv=0;o.x=bx;o.y=y1;o.f=-sd;o.s='idle';o.af=0;o.px=bx;o.hx=null},\n  /* the boss's step history as its own AI keeps it (drawE draws its stride and afterimages from it): it rushes in with afterimages, then stands */\n  tick(dt){scTick(c,dt);o.px=px;px=o.x;o.ha=(o.ha||0)+dt;if(o.ha>=1/60){o.ha%=1/60;(o.hx||(o.hx=[])).push(o.x,o.y);if(o.hx.length>8)o.hx.splice(0,2)}},"),
("{f,rot:-PI/2*ease(Math.min(1,u*1.2)),limp:1,pal:.2,ang:1.4,air:u<.9?1:0}",
 "{f,rot:-PI/2*ease(Math.min(1,u*1.2)),limp:1,pal:.2,ang:lerp(Math.min(1.4,amax+.28),1.4,ease(Math.min(1,u*1.2))),air:u<.9?1:0}"),
]
put('06_exe_gen',P)
