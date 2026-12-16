# Builds edits.json for the online saves (1.7.0) from ws-block.js and the hook edits below.
# usage: python3 -I mk.py   (run inside this folder; writes edits.json)
import json, os
D = os.path.dirname(os.path.abspath(__file__))
block = open(os.path.join(D, 'ws-block.js'), encoding='utf-8').read()
E = []
def ed(old, new): E.append({'old_text': old, 'new_text': new})

ed("const VERSION='1.6.2';", "const VERSION='1.7.0';")

# state and settings, next to the other sync state (so they exist before anything saves)
ed("const CL={state:'wait',ref:null,busy:false,again:false,last:0,tm:0};",
   "const CL={state:'wait',ref:null,busy:false,again:false,last:0,tm:0};\n"
   "/* online saves (the code is further down, under \"online saves\"): the store's address (empty = switched off), the rounds of the key derivation,\n"
   "   the shortest password of an online save, and the state. WS.k[n] = address and key of save n, in memory only */\n"
   "const WSURL='',WSIT=300000,WSMIN=6,WS={k:{},state:'',note:'',busy:false,again:false,ui:0,mv:0,last:0,tm:0};")

# every save of the unlocks and of the run also goes online
ed("function save(){SAVE.t=Date.now();saveRaw();if(SLOTSOK)touchSlot();cloudPush()}",
   "function save(){SAVE.t=Date.now();saveRaw();if(SLOTSOK)touchSlot();cloudPush();wsPush()}")
ed("function writeRun(){if(SLEEP)return;try{localStorage.setItem(rKey(SLOT),JSON.stringify({rt:RT,run:RUN}))}catch(e){}cloudPush()}",
   "function writeRun(){if(SLEEP)return;try{localStorage.setItem(rKey(SLOT),JSON.stringify({rt:RT,run:RUN}))}catch(e){}cloudPush();wsPush()}")

# slots
ed(" LOCKED=false;saveSlots();return true}", " LOCKED=false;saveSlots();wsArm(n,pw);return true}")
ed("const now=Date.now();SLOTS.s[n]={n:'',t:now,del:now};", "const now=Date.now();SLOTS.s[n]={n:'',t:now,del:now};delete WS.k[n];")
ed(" if(!pwOk(n,oldPw))return false;const m=slotOf(n);newPw=String(newPw||'');",
   " if(!pwOk(n,oldPw)||wsLinked(n)&&!WS.mv)return false;const m=slotOf(n);newPw=String(newPw||'');   /* an online save's password changes through wsMove */")
ed("function renameSlot(n,pw,name){if(!pwOk(n,pw))return false;", "function renameSlot(n,pw,name){if(!pwOk(n,pw)||wsLinked(n)&&!WS.mv)return false;")

# the block
ed("/* ---------- save codes: the same save as text, to carry by hand ---------- */",
   block + "/* ---------- save codes: the same save as text, to carry by hand ---------- */")

# camp, Save tab
ed(" $('sv-sync').disabled=!CL.ref||CL.busy}", " $('sv-sync').disabled=!CL.ref||CL.busy;wsRender()}")
ed('<p class="info" id="sl-msg" role="status"></p>',
   '<p class="info" id="sl-msg" role="status"></p>\n'
   '<div id="ws-box" hidden><h3>Online save <span class="nt">Open it on any computer</span></h3><p class="info" id="ws-i"></p><div class="bt">'
   '<input id="ws-name" type="text" maxlength="18" autocomplete="off" placeholder="Name for this save" aria-label="Name for this save">'
   '<input id="ws-pw" type="password" autocomplete="off" maxlength="40" placeholder="Password of this save" aria-label="Password of this save">'
   '<button data-ws="put" id="ws-put">Put this save online</button><button data-ws="sync" id="ws-sync">Sync now</button><button data-ws="off" id="ws-off">Take it offline</button></div>'
   '<p class="info" id="ws-msg" role="status"></p></div>')
ed(" if(d.sv==='pwset'||d.sv==='pwoff'){const o=String($('sl-old').value||''),n=d.sv==='pwoff'?'':String($('sl-new').value||'');",
   " if(d.ws!==undefined){wsCampAct(String(d.ws));render();return}\n"
   " if(d.sv==='pwset'||d.sv==='pwoff'){const o=String($('sl-old').value||''),n=d.sv==='pwoff'?'':String($('sl-new').value||'');\n"
   "  if(wsLinked(SLOT)){wsCampAct(d.sv,o,n);render();return}")

# main menu, Saves
ed("fsOn,fsNo,CL.state,SAVE.tier|0,TIER,DIFF,SAVE.t].join('|')", "fsOn,fsNo,CL.state,SAVE.tier|0,TIER,DIFF,SAVE.t,WS.ui].join('|')")
ed("no='<button data-sgo=\"0\">Cancel</button>';",
   "no='<button data-sgo=\"0\">Cancel</button>';\n"
   " if(a==='web')return'<div class=\"bt\"><input id=\"t-name\" type=\"text\" maxlength=\"18\" autocomplete=\"off\" placeholder=\"Name of your online save\" aria-label=\"Name of your online save\">'+pwIn('t-pw','Its password')+'<button data-sgo=\"1\" class=\"go\"'+(WS.ui?' disabled':'')+'>Open</button>'+no+'</div>';")
ed("return'<p class=\"twarn\">Delete this save for good? Its unlocks, equipment and run are lost'+(CL.file?",
   "return'<p class=\"twarn\">'+(wsLinked(n)?'Delete this save from this computer? Its online copy is kept, so you can open it again with its name and password. To delete that too, take the save offline first (in the camp, on the Save tab). On this computer its unlocks, equipment and run are lost':'Delete this save for good? Its unlocks, equipment and run are lost')+(CL.file?")
ed("needed to open, change or delete it.</p><div class=\"sgrid\">';",
   "needed to open, change or delete it.'+(wsOn()?' A save with a name and a password can also be put online (in the camp, on the Save tab) and then opened on any computer.':'')+'</p><div class=\"sgrid\">';")
ed("(lk?' · password':'')+'</span><b>'+esc(slotName(n))", "(lk?' · password':'')+(wsLinked(n)?' · online':'')+'</span><b>'+esc(slotName(n))")
ed("'>Delete</button></div>';", "'>Delete</button>'+(wsOn()&&wsFree(n)?'<button data-sw=\"'+n+'\">Open an online save</button>':'')+'</div>';")
ed(" else if(d.sd!==undefined){sfx('ui_click');TS.act='del';TS.n=+d.sd;TS.foc=1}",
   " else if(d.sd!==undefined){sfx('ui_click');TS.act='del';TS.n=+d.sd;TS.foc=1}\n"
   " else if(d.sw!==undefined){sfx('ui_click');TS.act='web';TS.n=+d.sw;TS.foc=1}")
ed("  if(String(d.sgo)==='0'){sfx('ui_click');TS.act=''}",
   "  if(String(d.sgo)==='0'){sfx('ui_click');TS.act=''}\n"
   "  else if(wsTitleAct(n,a,pw,val('t-name','name'),val('t-pw2','pw2'))){}")
ed("  else if(a==='del'){if(deleteSlot(n,pw)){sfx('ui_click');TS.act='';TS.msg='Save '+n+' was deleted.'}",
   "  else if(a==='del'){const ol=wsLinked(n);if(deleteSlot(n,pw)){sfx('ui_click');TS.act='';TS.msg='Save '+n+' was deleted'+(ol?' from this computer. Its online copy is kept.':'.')}")

json.dump(E, open(os.path.join(D, 'edits.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(E), 'edits written')
