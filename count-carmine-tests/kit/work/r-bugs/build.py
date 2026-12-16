# builds edits.json from the list below and applies it to base.html -> page.html
import json,subprocess,os
W=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(W))
E=[]
def ed(o,n):E.append({'old_text':o,'new_text':n})
# FIX 1: a scene (finisher, execution) or the walk to the next island holds the game still: the flying trident, its bubble and tides, and the
# thrown shield were drawn frozen over it. Put them back in hand then, as the walk to the next island already did for the trident
ed(" if(cut){if(P.trO||P.trW>0||P.trA>0||P.trBu||(P.trTd&&P.trTd.length))trHome();return}   /* walking to the next island: no flight or wave is left hanging in the air */",
   " if(cut||SCN){if(P.trO||P.trW>0||P.trA>0||P.trBu||(P.trTd&&P.trTd.length))trHome();return}   /* walking to the next island, or a scene: no flight or wave is left hanging in the air: it is back in hand, as scenes set the fight's shots aside */")
ed(" if(P.shOut){const s=P.shOut;halo(s.x,s.y,26,",
   " if(P.shOut&&(cut||SCN||FG))P.shOut=null;   /* the thrown shield is back on the arm when a scene, the forge or the walk to the next island holds the game still, not frozen in the air */\n if(P.shOut){const s=P.shOut;halo(s.x,s.y,26,")
# FIX 2: the admin takes the fish race away, but SAVE.fiN stayed at 3 or more, so the next merge (cloud or file sync) gave it straight back.
# As for the goblin's count: set back to one short of the unlock
ed(" else if(t==='rc'){SAVE.races=SAVE.races.filter(q=>q!==k);if(SAVE.race===k)SAVE.race='human';if(k==='goblin')SAVE.gk=Math.min(SAVE.gk|0,49)}}",
   " else if(t==='rc'){SAVE.races=SAVE.races.filter(q=>q!==k);if(SAVE.race===k)SAVE.race='human';if(k==='goblin')SAVE.gk=Math.min(SAVE.gk|0,49);if(k==='fish')SAVE.fiN=Math.min(SAVE.fiN|0,2)}}   /* the fish race too: 3 flooded islands, set back to 2 */")
# FIX 3: a run continued after beating the Count (checkpoint 'w') went into the endless isles with an empty blood bar, although the checkpoint
# holds it and going on without quitting keeps it
ed(" if(r.st==='w'){wv=NS+1;return startEndless()}",
   " if(r.st==='w'){wv=NS+1;startEndless();P.bd=clamp(+r.p.bd||0,0,1);return}   /* the blood bar goes on into the endless isles, as without quitting */")
json.dump(E,open(W+'/edits.json','w'),indent=1)
r=subprocess.run(['python3','-I',K+'/apply.py',W+'/edits.json',K+'/base.html',W+'/page.html'],capture_output=True,text=True);print(r.stdout,r.stderr)
