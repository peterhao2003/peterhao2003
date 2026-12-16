# builds edits.json for wire-ui (sound calls for menus and progress) and checks every old_text against base.html in order
import json,sys,os
W=os.path.dirname(os.path.abspath(__file__))
E=[]
def e(o,n):E.append({'old_text':o,'new_text':n})
# ---- progress: skill points, unlocks, saves, win/lose
e("t:'+'+w+' SP',l:1.1,c:'#ffd24a'})}",
  "t:'+'+w+' SP',l:1.1,c:'#ffd24a'});if(!(ST.time-sw7SpT<.25)||ST.time<sw7SpT){sw7SpT=ST.time;sfx('sp_gain',{p:w>=5?1.12:1})}}\nlet sw7SpT=-9;   /* ST.time of the last sp_gain sound: at most 4 a second however many points come at once (and again at once after a new run resets the clock) */")
e("newRace=k;say(","newRace=k;sfx('race_unlock');say(")
e("newRace='vampire';","newRace='vampire';sfx('race_unlock',{v:.75});")
e("newPerk='vamp';","newPerk='vamp';sfx('perk_unlock',{v:.75});")
e("newWeap=5;","newWeap=5;sfx('weapon_unlock',{v:.75});")
e("SAVE.perks.push(it);","SAVE.perks.push(it);sfx('perk_unlock');")
e("SAVE.wf[f.w]=1;","SAVE.wf[f.w]=1;sfx('weapon_unlock');")
e("writeRun();svT=2.2}else if(manual)svT=2.2;",
  "writeRun();if(manual||!(svT>0)&&!menuOpen)sfx('run_saved');svT=2.2}else if(manual){sfx('run_saved');svT=2.2}")   # an automatic save behind the camp menu (a boon, a level bought) stays quiet: that action has its own sound
e("function runOver(won){","function runOver(won){sfx(won?'victory':'defeat');")
# ---- next-island tab and the merchant
e("BOFF.done=id;saveRun()","BOFF.done=id;sfx('boon_pick');saveRun()")
e("NEXT=o[i]||o[0];closeMenu()","NEXT=o[i]||o[0];sfx('route_pick');closeMenu()")
# buy() (the merchant): shop_buy / shop_deny are wired by wire-world, not here
# ---- camp actions (menuAct)
e(":'Nothing to save yet.')",":(sfx('ui_deny'),'Nothing to save yet.'))")
e(":'That is not a valid save code.')",":(sfx('ui_deny'),'That is not a valid save code.'))")
e("if(d.sv==='pwset'&&!n)slMsg('Type the new password first.');","if(d.sv==='pwset'&&!n){sfx('ui_deny');slMsg('Type the new password first.')}")
e("slotLocked(SLOT))slMsg('This save has no password.');","slotLocked(SLOT)){sfx('ui_deny');slMsg('This save has no password.')}")
e("setPw(SLOT,o,n))slMsg('The current password is not right.');","setPw(SLOT,o,n)){sfx('ui_deny');slMsg('The current password is not right.')}")
e("if(d.sv==='cont'){closeMenu();","if(d.sv==='cont'){sfx('ui_start');closeMenu();")
e("GEARK.some(k=>d[k]!==undefined)){render();","GEARK.some(k=>d[k]!==undefined)){sfx('ui_deny');render();")
e("TIER=SAVE.tsel;save()}","TIER=SAVE.tsel;sfx('ui_pick');save()}")
e("clamp(+d.diff|0,0,DMAX);","clamp(+d.diff|0,0,DMAX);sfx('ui_pick');")
e("P.w=+d.w;","P.w=+d.w;sfx('ui_pick');")
e("if(i>=0){if(l.length>1)l.splice(i,1)}else if(l.length<2&&forged(w))l.push(w);",
  "if(i>=0){if(l.length>1){l.splice(i,1);sfx('ui_pick',{p:.8})}else sfx('ui_deny')}else if(l.length<2&&forged(w)){l.push(w);sfx('ui_pick')}else sfx('ui_deny');")
e("P.sk[d.s]++;stats()}}","P.sk[d.s]++;stats();sfx('ui_upgrade',{p:1+.03*l})}else sfx('ui_deny')}")
e("if(i>=0)P.pk.splice(i,1);else if(P.pk.length<2)P.pk.push(d.p);",
  "if(i>=0){P.pk.splice(i,1);sfx('ui_pick',{p:.8})}else if(P.pk.length<2){P.pk.push(d.p);sfx('ui_pick')}else sfx('ui_deny');")
e("P.pls[d.pu]=l+1;save();saveRun();stats()}}","P.pls[d.pu]=l+1;save();saveRun();stats();sfx('ui_upgrade',{p:1+.05*l})}else sfx('ui_deny')}")
e("if(i>=0)P.eq.splice(i,1);else if(P.eq.length<relCap())P.eq.push(d.r);",
  "if(i>=0){P.eq.splice(i,1);sfx('ui_pick',{p:.8})}else if(P.eq.length<relCap()){P.eq.push(d.r);sfx('ui_pick')}else sfx('ui_deny');")
e("SAVE.al[d.aru]=l+1;save();stats()}}","SAVE.al[d.aru]=l+1;save();stats();sfx('ui_upgrade',{p:1+.05*l})}else sfx('ui_deny')}")
e("if(i>=0)SAVE.aw.splice(i,1);else if(SAVE.ar[d.arw])SAVE.aw.push(d.arw);",
  "if(i>=0){SAVE.aw.splice(i,1);sfx('ui_pick',{p:.8})}else if(SAVE.ar[d.arw]){SAVE.aw.push(d.arw);sfx('ui_pick')}")
e("if(d.she){","if(d.she){sfx('ui_pick',{p:SAVE.she===d.she?.8:1});")
e("SAVE.shs[d.shu]=l+1;save();saveRun()}}","SAVE.shs[d.shu]=l+1;save();saveRun();sfx('ui_upgrade',{p:1+.05*l})}else if(l>0)sfx('ui_deny')}")
e("{SAVE.race=d.race;save();stats()}","{SAVE.race=d.race;sfx('ui_pick');save();stats()}else if(d.race)sfx('ui_deny')")
# ---- title screen (titleAct) and its keys
e("if(SLEEP)return;const st=$('stage');","if(SLEEP)return;sfx('ui_click');const st=$('stage');")
e("else if(a==='cont'){if(RUN)resumeRun()}","else if(a==='cont'){if(RUN){sfx('ui_start');resumeRun()}}")
e("else if(a==='new'){","else if(a==='new'){sfx('ui_click');")
e("else if(a==='camp'){","else if(a==='camp'){sfx('ui_click');")
e("else if(a==='saves'){","else if(a==='saves'){sfx('ui_click');")
e("else if(a==='how'){","else if(a==='how'){sfx('ui_click');")
e("else if(a==='back'){","else if(a==='back'){sfx('ui_click');")
e("if(!p){TS.msg='Type a password first, or begin without one.';TS.foc=1}else{setPw(SLOT,'',p);",
  "if(!p){sfx('ui_deny');TS.msg='Type a password first, or begin without one.';TS.foc=1}else{sfx('ui_click');setPw(SLOT,'',p);")
e("else if(a==='first-skip'){","else if(a==='first-skip'){sfx('ui_click');")
e("if(TS.view==='diff'&&!LOCKED){","if(TS.view==='diff'&&!LOCKED){sfx('ui_pick');sfx('ui_start');")
e("if(slotLocked(n)){TS.act='open';","if(slotLocked(n)){sfx('ui_click');TS.act='open';")
e("else if(openSlot(n,'')){TS.view='menu';TS.act=''}}","else if(openSlot(n,'')){sfx('ui_pick');TS.view='menu';TS.act=''}else sfx('ui_deny')}")
e("else if(d.sr!==undefined){","else if(d.sr!==undefined){sfx('ui_click');")
e("else if(d.sp!==undefined){","else if(d.sp!==undefined){sfx('ui_click');")
e("else if(d.sd!==undefined){","else if(d.sd!==undefined){sfx('ui_click');")
e("if(String(d.sgo)==='0')TS.act='';","if(String(d.sgo)==='0'){sfx('ui_click');TS.act=''}")
e("if(openSlot(n,pw)){TS.act='';TS.view='menu'}else{TS.msg=bad;","if(openSlot(n,pw)){sfx('ui_pick');TS.act='';TS.view='menu'}else{sfx('ui_deny');TS.msg=bad;")
e("{TS.act='';TS.msg='Renamed.'}else{TS.msg=bad;","{sfx('ui_click');TS.act='';TS.msg='Renamed.'}else{sfx('ui_deny');TS.msg=bad;")
e("if(!slotLocked(n)&&!p2){TS.msg=","if(!slotLocked(n)&&!p2){sfx('ui_deny');TS.msg=")
e("else if(setPw(n,pw,p2)){TS.act='';","else if(setPw(n,pw,p2)){sfx('ui_click');TS.act='';")
e("'Password removed.'}else{TS.msg=bad;","'Password removed.'}else{sfx('ui_deny');TS.msg=bad;")
e("{TS.act='';TS.msg='Save '+n+' was deleted.'}else{TS.msg=bad;","{sfx('ui_click');TS.act='';TS.msg='Save '+n+' was deleted.'}else{sfx('ui_deny');TS.msg=bad;")
e("else if(tap('tab')){TS.view='menu';TSIG=''}","else if(tap('tab')){sfx('ui_click');TS.view='menu';TSIG=''}")
e("if(!LOCKED&&tap('tab')){TS.view='menu';","if(!LOCKED&&tap('tab')){sfx('ui_click');TS.view='menu';")
e("if(tap('enter')){toTitle();askDiff()}","if(tap('enter')){sfx('ui_click');toTitle();askDiff()}")
e("tap('e'))startEndless();","tap('e')){sfx('ui_start');startEndless()}")
e("tap('tab'))toTitle()}","tap('tab')){sfx('ui_click');toTitle()}}")
s=open(os.path.join(W,'base.html'),encoding='utf-8').read();ok=True
for i,x in enumerate(E):
    c=s.count(x['old_text'])
    if c!=1:print('edit',i,'count',c,x['old_text'][:70]);ok=False;continue
    s=s.replace(x['old_text'],x['new_text'],1)
json.dump(E,open(os.path.join(W,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(E),'edits','OK' if ok else 'PROBLEMS')
