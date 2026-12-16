# builds edits.json from src/*.js and the small hook edits, then page.html with the kit's apply.py
import json,os,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
rd=lambda f:open(os.path.join(D,'src',f),encoding='utf-8').read().rstrip('\n')
CSS='''#bar button,#help summary{font:inherit;color:var(--fg);background:var(--btn);border:2px solid var(--bd);border-radius:10px;padding:4px 12px;cursor:pointer}
/* sound controls: the bar's on/off button (dashed while off) and the camp's Sound tab: volume, then every sound in families, each with a round play button */
#bar #snb[aria-pressed="false"]{border-style:dashed;opacity:.8}
#sn-ctl,#sn-ctl2{display:flex;gap:.5em .8em;flex-wrap:wrap;align-items:center}
#sn-ctl2{margin-bottom:.4em}
#menu #sn-v{width:14em;padding:0;border:0;background:none;accent-color:var(--m-gold)}
#sn-vt{min-width:3em;font-variant-numeric:tabular-nums}
#menu #sn-q{width:16em}
#sn-c{color:var(--m-mut)}
#tab-sound .sng h3{display:flex;align-items:center;gap:.5em;border-top:1px solid var(--m-line);padding-top:.55em}
#tab-sound .sng:first-child h3{border-top:0;padding-top:0}
#menu .sng h3 button{font:700 .74em var(--body);letter-spacing:0;padding:.25em .75em;color:var(--m-fg)}
.sngr{display:grid;grid-template-columns:repeat(auto-fill,minmax(18.5em,1fr));gap:.15em .9em}
.snr{display:flex;align-items:flex-start;gap:.55em;padding:.3em .4em;border-radius:.6em;border:1px solid transparent;min-width:0}
.snr>span{min-width:0;flex:1}
.snr.pl{border-color:var(--m-gold);background:#ffd24a14}
#menu .snr button{width:2.3em;height:2.3em;padding:0;flex:none;border-radius:50%;font-size:.95em;line-height:1}
.snr.pl button{border-color:var(--m-gold);color:var(--m-gold)}
.snr code{font:700 .95em ui-monospace,Menlo,Consolas,monospace;color:var(--m-fg);overflow-wrap:anywhere}
.snr i{font-style:normal;font-size:.8em;color:var(--m-mut)}
.snr small{display:block;font-size:.85em;color:var(--m-mut);line-height:1.3}'''
PANEL='''<div id="tab-sound" role="tabpanel" aria-labelledby="tb-sound" hidden><h3>Sound</h3><p class="info" id="sn-i"></p><div id="sn-ctl"><button id="sn-on" type="button" aria-pressed="true">Sound: on</button><label for="sn-v">Volume</label><input id="sn-v" type="range" min="0" max="100" step="1" value="70"><span id="sn-vt">70%</span><button id="sn-stop" type="button">Stop all sounds</button></div>
<h3 id="sn-lh">Sound list</h3><p class="info">Every sound the game can make. Press &#9654; to hear one; "Play all" plays a whole family, one after another. Each sound is a short recipe in the table SFX of the game file, under the name shown here.</p><div id="sn-ctl2"><input id="sn-q" type="search" autocomplete="off" maxlength="40" placeholder="Find a sound" aria-label="Find a sound"><span id="sn-c" role="status"></span></div><div id="sn-l"></div></div>'''
E=[
 {'old_text':'function sfx(name,o){}','new_text':rd('engine.js')+'\n'+rd('recipes.js')},
 {'old_text':'#bar button,#help summary{font:inherit;color:var(--fg);background:var(--btn);border:2px solid var(--bd);border-radius:10px;padding:4px 12px;cursor:pointer}','new_text':CSS},
 {'old_text':'<button id="fs" type="button" hidden>Full screen</button>','new_text':'<button id="fs" type="button" hidden>Full screen</button><button id="snb" type="button" aria-pressed="true" title="Sound on or off (O)">Sound: on</button>'},
 {'old_text':'<button id="tb-save" data-tab="save" role="tab">Save</button>','new_text':'<button id="tb-save" data-tab="save" role="tab">Save</button><button id="tb-sound" data-tab="sound" role="tab">Sound</button>'},
 {'old_text':'<div id="tab-run" role="tabpanel" aria-labelledby="tb-run" hidden><div id="runl"></div></div>','new_text':'<div id="tab-run" role="tabpanel" aria-labelledby="tb-run" hidden><div id="runl"></div></div>\n'+PANEL},
 {'old_text':',run:1,save:1,','new_text':',run:1,save:1,sound:1,'},
 {'old_text':"\n else if(mtab==='forge')renderForge();\n","new_text":"\n else if(mtab==='forge')renderForge();\n else if(mtab==='sound')snRender();\n"},
 {'old_text':"$('fs').addEventListener('click',toggleFs);",'new_text':"$('fs').addEventListener('click',toggleFs);\n"+rd('ui.js')},
]
json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
r=subprocess.run([sys.executable,'-I',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
print(r.stdout.strip(),r.stderr.strip())
