# axe-fin build: python3 -I build.py  -> edits.json and page.html (from KIT/base.html, ax_head.js, ax_body.js)
# The old FIN[2] block is sliced out of base.html by its markers (never hand-copied); faWave and faRap are kept as they are.
import json,os,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
base=open(os.path.join(K,'base.html'),encoding='utf-8').read()
a=base.index('/* ===== FIN[2], the axe');b=base.index('/* the sounds of these two scenes',a)
old=base[a:b];k0=old.index('function faWave(');k1=old.index('FIN[2]=c=>{')
head=open(os.path.join(D,'ax_head.js'),encoding='utf-8').read();body=open(os.path.join(D,'ax_body.js'),encoding='utf-8').read()
E=[{'old_text':old,'new_text':head+old[k0:k1]+body}]
def line(name):
    i=base.index('\n '+name+':{',b)+1;j=base.index('\n',i)+1;return base[i:j]
# recipes of the old scene that no longer play
for n in ['fin_axe_chop','fin_axe_creak','fin_axe_timber','fin_axe_timber_plate','fin_axe_hook']:
    E.append({'old_text':line(n),'new_text':''})
# recipes kept, with the words shown in Camp > Sound matching where the new scene plays them
W={'fin_axe_heft':("w:'axe finisher: the axe settles on the shoulder, a heavy grip creak'","w:'axe finisher: the hero takes a two-handed grip on the axe, a heavy grip creak'"),
   'fin_axe_coil':("w:'axe finisher: the coil, fire gathers on the axe head, a deep rising breath'","w:'axe finisher: the axe is heaved over the head and fire gathers on its blade, a deep rising breath'"),
   'fin_axe_fell':("w:'axe finisher: the felling blow, a whump and a rising whoosh'","w:'axe finisher: the axe comes down over the top, a whump and a rising whoosh'"),
   'fin_axe_shatter':("w:'axe finisher: the golem shatters as it lands, a rockslide'","w:'axe finisher: the golem\\'s cleft halves break into rocks, a rockslide'"),
   'fin_count_earth':("w:'axe finisher: Count Carmine is slammed to the floor, a colossal impact that shakes the castle'","w:'axe finisher: Count Carmine is cleft and driven down to the floor, a colossal impact that shakes the castle'")}
for n,(o,nw) in W.items():
    l=line(n);assert o in l,(n,l[:200]);E.append({'old_text':n+':{'+o,'new_text':n+':{'+nw})
for e in E: assert base.count(e['old_text'])==1,e['old_text'][:120]
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
r=subprocess.run([sys.executable,'-I',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
