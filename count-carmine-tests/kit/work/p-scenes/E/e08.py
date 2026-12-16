from mkE import put
put('08_exe_wall',[
 ("hx=clamp(h0,50,WW-50)", "hx=clamp(h0,72,WW-72)"),
 ("/* h0: where the hero fell; hx: where he holds them (off the walls),", "/* h0: where the hero fell; hx: where he holds them (off the walls: 72, so that his cape, 48 behind him, stays on the screen),"),
])
