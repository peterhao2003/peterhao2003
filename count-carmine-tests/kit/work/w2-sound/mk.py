# builds edits.json and page.html from block.js (python3 -I mk.py)
import json,subprocess,os
W=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(W))
blk=open(W+'/block.js',encoding='utf-8').read().rstrip('\n')
pick=" ui_pick:{w:'picking an option (a difficulty, a save)',L:[{tone:'sine',f:784,n:2,s:.05,ps:[0,5],d:.1,v:.22}]}};"
E=[
 # 1. the new recipes, right after the line that closes the SFX table
 {'old_text':pick+'\n','new_text':pick+'\n'+blk+'\n'},
 # 2. an admin button plays its own sound in admAct (ui_click or ui_deny): the camp's capture listener leaves it alone, so a refused one is not click + deny
 {'old_text':" if(d.snp||d.sng||b.id==='sn-stop'||b.id==='sn-on')return;   /* the Sound tab's own buttons */",
  'new_text':" if(d.snp||d.sng||b.id==='sn-stop'||b.id==='sn-on'||d.adm!==undefined)return;   /* the Sound tab's own buttons; admin buttons sound in admAct */"},
 # 3. the punishers' go() plays its own mini_ sound, so sw4Go plays none for them; the Necromancer's grasp has none of its own: mini_grasp
 {'old_text':"ripcut:'m_ripcut',riposte:''},",
  'new_text':"ripcut:'m_ripcut',riposte:'',maHook:'',maScythe:'',maGeyser:'',maFlurry:'',maSky:'',maGrasp:'mini_grasp'},"},
]
json.dump(E,open(W+'/edits.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(subprocess.run(['python3','-I',K+'/apply.py',W+'/edits.json',K+'/base.html',W+'/page.html'],capture_output=True,text=True).stdout.strip())
