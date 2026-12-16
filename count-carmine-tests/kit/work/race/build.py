# builds edits.json for the fish race (prefix fi), then page.html with the kit's apply.py
import json,subprocess,os
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
E=[]
def ed(o,n):E.append({'old_text':o,'new_text':n})

# 1. the race card
ed("to its beacon'}};",
   "to its beacon'},\n fish:{n:'Osteichthyes',d:'The bony fish folk, at home in the water. Under water you deal 20% more damage, your air never runs out, and you move 30% faster than on land.',lock:'clear 3 flooded islands'}};")

# 2. saves: read, clean, merge
ed("if(typeof s.gk==='number')SAVE.gk=s.gk|0;",
   "if(typeof s.gk==='number')SAVE.gk=s.gk|0;if(typeof s.fiN==='number')SAVE.fiN=s.fiN|0;")
ed("SAVE.races=SAVE.races.filter(",
   "SAVE.fiN=clamp(SAVE.fiN|0,0,999);SAVE.races=SAVE.races.filter(")
ed("a.races.push('goblin');",
   "a.races.push('goblin');a.fiN=clamp(Math.max(a.fiN|0,b.fiN|0),0,999);if(a.fiN>=3&&!a.races.includes('fish'))a.races.push('fish');")

# 3. the flag the water rules read
ed("P.gob=rc==='goblin';","P.fish=rc==='fish';P.gob=rc==='goblin';")

# 4. unlocking: clear 3 flooded islands
ed("function unlockRace(k){",
   "/* Osteichthyes: every flooded island cleared counts once (gs is new on every island), and the third one unlocks the race */\n"
   "function fiFlood(){if(CUR.haz!=='flood'||CUR.goal==='rest'||gs.fiC)return;gs.fiC=1;SAVE.fiN=Math.min(999,(SAVE.fiN|0)+1);save();\n"
   " if(SAVE.fiN>=3)unlockRace('fish');else if(!SAVE.races.includes('fish'))pops.push({x:P.x,y:P.y-88,t:SAVE.fiN+' of 3 flooded islands',l:1.4,c:'#8fe6d8'})}\n"
   "function unlockRace(k){")
ed("if(g0==='climb')unlockRace('sylph');","if(g0==='climb')unlockRace('sylph');fiFlood();")

# 5. the Race tab shows how far along the unlock is
ed("+(k==='goblin'?","+(k==='fish'?' ('+Math.min(3,SAVE.fiN|0)+' so far).':k==='goblin'?")

# 6. drawing: helpers, then small hooks where the other races' features are drawn
ed("/* the hero: about four and a half heads tall", open(os.path.join(D,'draw.js'),encoding='utf-8').read().rstrip('\n')+"\n/* the hero: about four and a half heads tall")
ed("(P.sylph?'#e6f4ff':'#f2cfa6')","(P.sylph?'#e6f4ff':(P.fish?fiCol.sk:'#f2cfa6'))")
ed("(P.sylph?'#b4cde4':'#d9a878')","(P.sylph?'#b4cde4':(P.fish?fiCol.skD:'#d9a878'))")
ed("if(P.wolf)wtail();","if(P.wolf)wtail();if(P.fish)fiBack(by,cs,cw);")
ed("g.fillStyle=skin;circ(hx,hy,2.9)","if(P.fish)fiWeb(hx,hy,ux/ul,uy/ul);g.fillStyle=skin;circ(hx,hy,2.9)")
ed("if(P.wolf)wruff();","if(P.wolf)wruff();else if(P.fish)fiFace(hy,angry);")
ed("g.strokeStyle=P.wolf?'#2e3040':(P.sylph?'#3f8fc0':'#5a3a1e')","if(P.fish)fiEye(hy);g.strokeStyle=P.wolf?'#2e3040':(P.sylph?'#3f8fc0':(P.fish?'#1f5a54':'#5a3a1e'))")
ed("if(P.wolf)wsnout();","if(P.fish)fiEar(hy);if(P.wolf)wsnout();")
ed("if(P.wolf){g.fillStyle='#7a7e90';for","if(P.fish)fiCrest(hy,cs,lift);if(P.wolf){g.fillStyle='#7a7e90';for")

# 7. the camp picture
ed("else if(id==='sylph'){","else if(id==='fish')fiPic();\n     else if(id==='sylph'){")

json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),indent=1,ensure_ascii=False)
r=subprocess.run(['python3','-I',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
