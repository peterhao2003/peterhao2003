from mkE import put
put('13_exe_stagger',[
 ("[0,.4,u=>{st.ba=1-ease(u);hero(h0,hy,{", "[0,.4,u=>{st.ba=1-ease(u);hero(lerp(h0,hx,ease(u)),hy,{"),   # the hero staggers off the wall to the hold point, so he appears behind them, not in front
 ("hero(lerp(h0,hx-td*3,e),lerp(hy,y1-30,e)", "hero(lerp(hx,hx-td*3,e),lerp(hy,y1-30,e)"),
])
