# builds edits.json from the list E below and applies it to base.html -> page.html (run: python3 -I mk.py)
import json,os,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__));K=os.path.dirname(os.path.dirname(D))
E=[]
def ed(old,new):E.append({'old_text':old,'new_text':new})

# ---- FIX 1: banners (say / hintOnce) wider than the banner's 720 px strip were cut off at both ends.
# hud(4) now shrinks the font of a too wide banner until it fits (never below 11 px); the 1.5.0 hints are cut short as well.
ed("g.font='700 17px '+FD;const tw=g.measureText(msg.t).width+36;",
   "g.font='700 17px '+FD;let tw=g.measureText(msg.t).width+36,fs=17;if(tw>700){fs=Math.max(11,Math.floor(17*664/(tw-36)));g.font='700 '+fs+'px '+FD;tw=Math.min(700,g.measureText(msg.t).width+36)}   /* a banner wider than its 720 px strip gets a smaller font */")
ed("g.fillStyle='#ffffff';g.fillText(msg.t,W/2,174);g.globalAlpha=1}",
   "g.fillStyle='#ffffff';g.fillText(msg.t,W/2,Math.round(168+fs*.35),tw-24);g.globalAlpha=1}")
ed("'Under water! Tap W to swim up, hold W to float with your head out. The bubbles over your head are your air'",
   "'Under water! Hold W to rise and breathe. The bubbles are your air'")
ed("'He reads your jumps! Off the floor you are his: keep your feet down, parry and dash'",
   "'He reads your jumps! Keep your feet down, parry and dash'")
ed("'Crimson Heron! He springs up the blue column as high as the ledges: from the floor parry him, or dash out of it'",
   "'Crimson Heron! Parry him from the floor, or dash out of his column'")
ed("'He saw the same blow three times in a row and stepped out of it. Mix up your attacks'",
   "'Three of the same heavy blow or skill in a row get dodged: mix it up'")
ed("'Jumping and ledge camping get punished! Keep your feet on the ground: parry the blue attacks, dash out of the red ones'",
   "'Too much jumping gets punished! Stay down: parry blue, dash red'")

# ---- FIX 2: a flooded island. The hero arrives on the sea floor, already under water, so the swim hint ('wt', shown on going in) never came,
# and the Hazard banner was replaced by the Event banner at once (both at +3 s; flood is the only hazard an event can come with).
# The hazard text now names the key, the island card keeps the capital W, and the Event banner waits for the Hazard banner.
ed("HZN.flood='The ground lies under water, so come up for air before your bubbles run out';",
   "HZN.flood='The ground lies under water, so hold W to swim up for air';")
ed("' Hazard: '+HZN[d.haz].toLowerCase()+'.'",
   "' Hazard: '+HZN[d.haz][0].toLowerCase()+HZN[d.haz].slice(1)+'.'")
ed("if(gs.ev)after(g0==='clear'?3:4.2,()=>{if(!cleared&&gs.ev)say('Event: '",
   "if(gs.ev)after((g0==='clear'?3:4.2)+(CUR.haz?2.8:0),()=>{if(!cleared&&gs.ev)say('Event: '")   # 2.8 s after the Hazard banner (it is cut 0.4 s short), and the Event banner is up for 3 s (2 s after a long goal banner) before the event's own hint (the first event comes 9 s after the hop-in)

# ---- FIX 3: the How-to-play paragraph (#helptx, also the title screen's How to play through HOWTX). The "New in 1.5" block is folded into
# the places it belongs, the paragraph is split into blocks (controls, weapons, the run, difficulty, danger, water, races), and the old rules
# are brought up to date: Q with the daggers, the trident and the rapier; X and its 3 s; the O key; Enter; "armor" as everywhere else.
import re
_b=open(os.path.join(K,'base.html'),encoding='utf-8').read()
HELP_OLD=re.search(r'<p id="helptx">(.*?)</p>',_b,re.S).group(1)
_i=HELP_OLD.index('The game asks');_j=HELP_OLD.index('Touching a foe hurts');_k=HELP_OLD.index(' <b>New in 1.5')
DIFF_TX=HELP_OLD[_i:_j].strip()          # the difficulty block, unchanged
DANGER_TX=HELP_OLD[_j:_k].strip()        # touching, shares, breaking platforms, circles, the purple mark, phases: unchanged
HELP_NEW=('<b>A/D</b> move, <b>W</b> jump (again in the air to double jump), <b>S</b> drop through platforms, <b>C</b> dash. '
 '<b>E</b> attack, open chests and pull daggers out, <b>R</b> heavy attack (in the air: an Air Smash, or a Sky Shot with the bow, every 4 s), '
 '<b>F</b> block (tap it as a hit lands to parry; a missed parry means no parry for 1 s, but you can still block). '
 '<b>Q</b> throw knives (with daggers: a dagger; with the trident: the trident itself; with Carmine\'s rapier, as a vampire: blood orbs), '
 '<b>X</b> throw the Throwing Shield (with the sword, spear or trident; again 3 s after a throw), <b>G</b> weapon skill (keep it held for a longer, stronger version with a long recharge), '
 '<b>V</b> change bow lock-on (the bow locks on only in the air or from above), <b>I</b> inventory, <b>Tab</b> camp, '
 '<b>1</b> and <b>2</b> swap between the two weapons you carry, <b>O</b> sound on or off (so does the Sound button under the game), '
 '<b>Enter</b> skip a journey or a scene.'
 '<br><br>You start with the sword; the others are made at a forge from iron (knights drop it) and wood (goblins drop it) and kept for good, '
 'and each forge can also enhance a carried weapon for the rest of the run. The trident takes 14 iron and 8 wood. <b>Q</b> throws it through '
 'every foe in its way, even through a raised guard (not a boss\'s), and it flies back to your hand, ready again 4 s after the throw. Its <b>G</b> raises a bubble that blocks every attack '
 'for 2 s; hold <b>G</b> to swell the bubble and burst it as a wave. In the water, rain, wind or lightning every trident hit deals 25% more.'
 '<br><br>After each island you take one of three boons and choose where to go next, and a short journey takes you there. '
 'While an island still has foes on it, the camp only lets you spend skill points; clear the island to change weapons, armor, perks, relics or race. '
 'The main menu keeps four separate saves, and each can have a password. The game saves by itself every minute and at every island; '
 'the camp\'s Save tab has the password, sync, save codes and the frame-rate setting, and its Sound tab the volume and every sound of the game.'
 '<br><br>'+DIFF_TX+
 '<br><br>'+DANGER_TX+' Mini bosses and the Count watch how you fight: stay in the air or on the ledges too long and they answer with a move that reaches you there '
 'and hurts 25% more, so fight them from the floor. Use the same heavy blow or skill three times in a row and a mini boss sidesteps it. '
 'Every weapon has its own finishing move for a beaten boss, and every boss has its own way of finishing you.'
 '<br><br>From isle 4 on, an island may be flooded. Under water you swim: you move 25% slower (15% slower still in any armor) and your dash is 25% shorter. '
 'Tap <b>W</b> for a swim stroke, hold <b>W</b> to rise and float with your head out, hold <b>S</b> to dive. The bubbles over your head are your air: '
 '12 s of it, full again 2 s after your head comes out (swim up, or climb onto a ledge). With none left you lose 8% of your max health every second.'
 '<br><br>A vampire\'s blows fill a blood bar under the health bar. When it is full, or your health is below 20%, the blood flows back as health. '
 'Clear 3 flooded islands to unlock the Osteichthyes, a fish folk at home in the water.')
ed('<p id="helptx">'+HELP_OLD+'</p>','<p id="helptx">'+HELP_NEW+'</p>')
# the paragraph under the game is in blocks now: left-aligned (it was centred) so its lines are easy to follow
ed('#help p{margin:0;line-height:1.45;max-width:900px}','#help p{margin:0 auto;line-height:1.45;max-width:900px;text-align:left}')

# ---- FIX 4: the HUD row of the trident said 'Trident flying', which runs into its bar (the bars of that row start at x 84). 'In flight' fits.
ed("lbl(trGone()?'Trident flying':'Trident (Q)',57)","lbl(trGone()?'In flight':'Trident (Q)',57)")

# ---- FIX 5: the trident's card. "Heavy weather" was never said to be rain, wind or lightning (heavyWx), and the card did not say that while the
# trident flies E, R, G and Q wait (trKeys). Knife Mastery also makes the trident's throw harder (TRD + 2 a level): its skill text says so now.
ed("Q throws the trident: it goes through every foe on its line, turns at the end of its reach and flies back to your hand, striking again on the way (ready 4 s after a throw). R in the air: Air Smash, and a tide rolls along the ground on the side you face, sweeping foes back.",
   "Q throws the trident through every foe on its line, raised guards too (not a boss's): it turns at the end of its reach and flies back to your hand, striking again on the way. It is ready again 4 s after a throw, and until it is back E, R and G wait for it. R in the air: Air Smash, and a tide rolls along the ground the way you face, sweeping foes back.")
ed('In water or heavy weather every trident hit deals 25% more."}',
   'In water or heavy weather (rain, wind or lightning) every trident hit deals 25% more."}')
ed("Faster knives, harder dagger throws, one more knife every second level","Faster knives, harder dagger and trident throws, one more knife every second level")

# ---- FIX 6: every armor card ends with the water rule; after "Vampires are not slowed by armor" it read as if they were exempt, but wtSpd slows
# everyone in armor under water (x0.85): the vampire's line now says "on land" (wtArmTx itself is pinned by the water builders' tests). The forge's job texts for the trident speak of its tines, as its Enhance card does.
ed("(v?'. Vampires are not slowed by armor'+(k==='legs'","(v?'. Vampires are not slowed by armor on land'+(k==='legs'")
ed("temper:'Grind a keener edge on the whetstone! Tap Space as fast as you can'",
   "temper:(w===6?'Grind its tines keener':'Grind a keener edge')+' on the whetstone! Tap Space as fast as you can'")
ed("k==='temper'?'Grind the edge! Tap Space'","k==='temper'?(f.w===6?'Grind the tines! Tap Space':'Grind the edge! Tap Space')")

# ---- FIX 7: the vampire card's grammar ("500 damage fill it")
ed("500 damage fill it (","500 damage fills it (")

# ---- FIX 8 (on the 1.6.0 base): in the water the fish folk's dash and dive are 30% faster too (upP P.dsp, wtSwim); the touch pad's Q button
# throws more than knives (a dagger, the trident, blood orbs)
ed("and you move 30% faster than on land.',lock:'clear 3 flooded islands'","and you move 30% faster than on land; your dash and your dive gain 30% too.',lock:'clear 3 flooded islands'")
ed('<button data-k="q">Knife</button>','<button data-k="q">Throw</button>')
# the Inventory's armor line said a vampire is never slowed; in the water any armor slows him too (wtSpd)
ed("', and no slowing because you are a vampire.'","', and no slowing on land because you are a vampire.'")

# ---- FIX 10: the Sound tab spoke to a developer ("that sound's recipe in the table SFX of the game file"); it now says plainly what the name is (the heading above already says: tell us its name to change it)
ed('Each name is that sound\'s recipe in the table SFX of the game file.</p>','Each sound is listed by the name the game file gives it.</p>')

# ---- FIX 11: two hints in the same moment. A hero who stays on the sea floor of a flooded island runs low on air 9 s after the hop-in, the very
# moment an event's first gust or bolts comes (its timer is 9 s too): 'wtair' and the event's hint landed in the same tick and one of them was
# never seen (each hint shows only once). A hint that comes while another hint is still new now waits until that one has been up 1.4 s.
# The clock is SS.time (island time: it moves in step, so tests see it, and it restarts with hint={} on every island); ptHM is the banner of the
# last hint, so any say() in between ends the wait.
ed("function hintOnce(k,t){if(hint[k])return;hint[k]=1;say(t,2.6)}",
   "let ptHM=null;   /* the banner of the last hint. In hint (cleared on every island, like SS.time): ptT when the last hint was (or will be) shown, 'pt '+k until when hint k waits its turn */\n"
   "function hintOnce(k,t){if(hint[k])return;const now=SS?SS.time:0,q='pt '+k;if(hint[q]>now)return;\n"
   " const d=ptHM===msg&&hint.ptT!==undefined?hint.ptT+1.4-now:0;\n"
   " if(d>0&&d<=4.2){hint.ptT+=1.4;hint[q]=now+d+.05;after(d,()=>{if(mode==='play'&&!hint[k]){hint[k]=1;say(t,2.6);ptHM=msg}});return}   /* seen only once shown: if the timers are wiped (a new phase, a boss down) a later call shows it */\n"
   " hint[k]=1;say(t,2.6);ptHM=msg;hint.ptT=now}")

if __name__=='__main__':
    json.dump(E,open(os.path.join(D,'edits.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    r=subprocess.run([sys.executable,'-I',os.path.join(K,'apply.py'),os.path.join(D,'edits.json'),os.path.join(K,'base.html'),os.path.join(D,'page.html')],capture_output=True,text=True)
    print(r.stdout.strip(),r.stderr.strip())
