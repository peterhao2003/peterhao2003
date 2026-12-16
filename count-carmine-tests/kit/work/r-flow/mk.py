# builds edits.json from the list E below, applies it to base.html -> page.html, and the seeded test copy -> seeded.html
import json,subprocess
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT'
D=K+'/work/r-flow'
E=[
# 1. an execution whose mini boss died in the same tick (it already left enemies) must still end in the defeat, not be dropped (the hero came back at full health)
(" Object.assign(s,{k:'exe',o,c,here:()=>cnt?B===o:enemies.includes(o),over:",
 " Object.assign(s,{k:'exe',o,c,here:()=>cnt?B===o:enemies.includes(o)||!!o.dead,   /* a mini boss slain in the very tick the hero fell is no longer in enemies: over() still ends the scene in the defeat */\n  over:"),
# 2. no goal, hazard or exit step in the tick a scene began (an island cleared under an execution healed and saved a lost run)
("lt.forEach(f=>f());\n if(mode!=='play')return;",
 "lt.forEach(f=>f());\n if(mode!=='play'||SCN)return;   /* a scene that began during this tick holds the goal, the hazards and the exit too, as it holds everything else */"),
# (3. the double defeat sound of an execution is left to r-sound, whose runOver edit skips the jingle while a scene runs)
# 4-6. a journey that throws (start, step or draw) ends at once into the usual arrival instead of hanging the game (scenes do the same with scErr)
("s.card=jnCardTxt();d.start(s);cut=s;sfx('jn_start')}",
 "s.card=jnCardTxt();try{d.start(s)}catch(e){scErr=String(e&&e.stack||e);startCut('arrive');return}   /* a journey that fails to start: the plain hop in */\n cut=s;sfx('jn_start')}"),
("s.u=clamp(s.t/s.dur,0,1);if(d.step)d.step(s,dt);",
 "s.u=clamp(s.t/s.dur,0,1);try{if(d.step)d.step(s,dt)}catch(e){scErr=String(e&&e.stack||e);s.t=s.dur}   /* an error ends the trip (scErr, as for scenes) */\n "),
("const s=cut,d=JN[s.jn];g.save();d.draw(s);g.restore();",
 "const s=cut,d=JN[s.jn];g.save();try{d.draw(s)}catch(e){scErr=String(e&&e.stack||e);s.t=Math.max(s.t,s.dur)}g.restore();"),
]
json.dump([{'old_text':a,'new_text':b} for a,b in E],open(D+'/edits.json','w'),indent=0)
subprocess.run(['python3',K+'/apply.py',D+'/edits.json',K+'/base.html',D+'/page.html'],check=True)
subprocess.run(['bash',D+'/build.sh',D+'/page.html',D+'/seeded.html'],check=True)
subprocess.run(['bash',D+'/build.sh',K+'/base.html',D+'/seeded-base.html'],check=True)
