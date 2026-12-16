from mkE import put
put('12_exe_daggers',[
 ("g.scale(td,1);weapon2(0,0,w.a,c.w,0,P.dg,(P.en&&P.en[c.w])|0);g.restore()}",
  "g.scale(td,1);if(c.w===4)for(let i=0;i<(P.dg===undefined?2:P.dg);i++)weapon2(i*15,0,w.a,4,0,1,(P.en&&P.en[4])|0);   /* daggers: each lies on the floor (weapon2 stacks a pair one above the other) */\n    else weapon2(0,0,w.a,c.w,0,P.dg,(P.en&&P.en[c.w])|0);g.restore()}"),
])
