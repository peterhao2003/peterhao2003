# writes edits.json (the p-admin fixes, in order) and page.html = base.html with them applied. Run: python3 -I build.py
import json,subprocess,os
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT';W=K+'/work/p-admin'
E=[]
def ed(o,n):E.append({'old_text':o,'new_text':n})
# fix 1: removing the fish race must stick: mergeSave hands it back at 3 floods survived (fiN), as the goblin race at 50 goblins
ed("The goblin race comes back by itself at 50 goblins defeated, so removing it also sets that count back to 49",
   "The goblin race comes back by itself at 50 goblins defeated and the fish race at 3 floods survived, so removing one also sets its count back to 49 or 2")
ed("if(k==='goblin')SAVE.gk=Math.min(SAVE.gk|0,49)}}","if(k==='goblin')SAVE.gk=Math.min(SAVE.gk|0,49);if(k==='fish')SAVE.fiN=Math.min(SAVE.fiN|0,2)}}")
# fix 2: a tidier panel. Boon and skill chips put their stepper beside the name (two lines, not three); chip tags that only repeated
# the heading ("Weapon", "Relic", "Race") or the stepper ("level 1 to 5", "x1 of 3") go; the title screen says "belong to a run" once;
# a row reached with the keyboard is not hidden under the sticky result line
ed(".adoff{opacity:.55}",""".adoff{opacity:.55}
/* boon and skill chips: the stepper sits on the right of the name and the state line */
.adc.pab{align-items:center}
.pab .tx{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:.4em;align-items:center}
.pab .tx>b,.pab .tx>small{grid-column:1}
#tab-admin .pab .tx>.bt{grid-column:2;grid-row:1/span 2;margin:0}
#adl button,#adl h3,#adl .adh{scroll-margin-top:2.6em}
/* the sticky result line spans the whole panel, so rows scrolled under it do not show beside it (.info stops at 74ch) */
#ad-msg{max-width:none}
/* a picker's level stepper with its word: kept together, on the right */
.palv{display:inline-flex;align-items:center;gap:.3em;margin-left:auto;color:var(--m-mut)}""")
ed("n>=b.max?'Fully stacked':n?'x'+n+' of '+b.max:'Not held',adStep('lv:bo:'+k,b.n,n,0,b.max,ro,'copies of '),n?'adu':'adx',b.d)",
   "n>=b.max?'Fully stacked':n?'Held':'Not held',adStep('lv:bo:'+k,b.n,n,0,b.max,ro,'copies of '),(n?'adu':'adx')+' pab',b.d)")
ed("adStep('lv:sk:'+s.k,s.n,l,0,10,ro,'the level of '),l?'adu':'adx',s.d)","adStep('lv:sk:'+s.k,s.n,l,0,10,ro,'the level of '),(l?'adu':'adx')+' pab',s.d)")
ed("tag:k=>k==='0'?'Every hero has it':'Weapon'","tag:()=>''")
ed("tag:()=>'Shield, level 1 to 5'","tag:()=>''")
ed("tag:k=>AR[k].slot+', level 0 to '+ARUP","tag:k=>AR[k].slot")
ed("tag:()=>'Perk, level 1 to 5'","tag:()=>''")
ed("tag:()=>'Relic'","tag:()=>''")
ed("tag:k=>k==='human'?'Every hero has it':'Race'","tag:()=>''")
ed("'Boons, skills and skill points belong to a run: start or continue one, then open the camp again.'","'Greyed out: boons, skills and skill points belong to a run. Start or continue one, then open the camp again.'")
ed("+(ro?'<p class=\"info\">Greyed out: there is no run on the title screen. Start or continue a run to change them.</p>':'')","")
# fix 3: a comment written twice in adSync
ed("   /* a sync is under way: go after it */   /* a sync is under way: go after it */","   /* a sync is under way: go after it */")
# fix 4: the line after owning says so when the item was also put on (a first shield is carried at once, as from a chest)
ed("adGive(t,q);adFix();adNorm();save();return D.own(q)?nm+' is owned now.':",
   "adGive(t,q);adFix();adNorm();save();return D.own(q)?nm+' is owned now'+(D.uh&&D.use(q)?' and '+D.uh+'.':'.'):")
# fix 5: with the tags gone, each picker's heading says what its stepper counts (level 1 to 5, level 0 to 3)
ed("D.uh?', '+use.length+' of '+cap+' '+D.uh:', current: '+ids.filter(k=>D.use(k)).map(D.n).join(''))+'</span></p>",
   "D.uh?', '+use.length+' of '+cap+' '+D.uh:', current: '+ids.filter(k=>D.use(k)).map(D.n).join(''))+(D.lv?', level '+D.lv[0]+' to '+D.lv[1]:'')+'</span></p>")
# fix 6: what every hero has (the sword, the human race) says so on its greyed button, so its row lines up with the others
ed("adBt('own:'+t+':'+k,o?'&#10003; Owned':'Own'","adBt('own:'+t+':'+k,o?(D.keep&&D.keep(k)?'&#10003; Always owned':'&#10003; Owned'):'Own'")
# fix 7: removing the current race says the hero is human again (it is not "taken off"), and a weapon in hand is put away
ed("return nm+' removed'+(u?' and taken off.':'.')}","return nm+' removed'+(u?(t==='rc'?': you are '+RC.human.n+' again.':t==='wp'?' and put away.':' and taken off.'):'.')}")
# fix 9: a shield, armor or perk stepper says "Level" beside it, so it is not read as a count of copies like the boons' steppers
ed("+(D.lv?adStep('lv:'+t+':'+k,nm,o?D.gl(k):D.lv[0],D.lv[0],D.lv[1],!o,'the level of '):'');",
   "+(D.lv?'<span class=\"palv\">Level '+adStep('lv:'+t+':'+k,nm,o?D.gl(k):D.lv[0],D.lv[0],D.lv[1],!o,'the level of ')+'</span>':'');")
json.dump(E,open(W+'/edits.json','w',encoding='utf-8'),indent=1,ensure_ascii=False)
subprocess.run(['python3','-I',K+'/apply.py',W+'/edits.json',K+'/base.html',W+'/page.html'],check=True)
