/* film: a vampire with the rapier thrusts at a training zombie; the Blood bar under Health fills, then heals the hero (glow, drops, pulsing bar) */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[5]=1;SAVE.wl=[5,0];SAVE.race='vampire';save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'sunset',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;
P.w=5;stats();P.x=380;P.f=1;const z=mk('zombie',P.x+70,G,{tm:999});z.hp=z.mh=1e5;enemies=[z,mk('zombie',WW-60,G,{tm:999})];fade=0;
P.hp=P.mh*.55;P.bd=.55;
const pc=()=>'hp '+Math.round(P.hp/P.mh*100)+'%, bar '+Math.round(P.bd*100)+'%'+(P.bdOn?' HEALING':'');
FILM.size(400);
FILM.play(.4);
FILM.crop('HUD before: '+pc(),0,0,264,60);
/* a heavy thrust: drops fly from the zombie to the hero */
FILM.zoom(P.x-cam+40,G-50,200);
press('r');FILM.play(.36);FILM.shoot(.3,.04,'heavy, drops');rel('r');
FILM.zoom(null);
FILM.crop('HUD after one blow: '+pc(),0,0,264,60);
/* fill to full: healing starts */
P.bd=.97;press('r');FILM.play(1.2,()=>{if(P.bdOn)return true});rel('r');
FILM.crop('full -> healing starts: '+pc(),0,0,264,60);
FILM.zoom(P.x-cam,G-50,260);
FILM.shoot(.5,.12,'healing glow');FILM.zoom(null);FILM.crop('HUD close',60,8,200,30);FILM.play(.08);FILM.crop('HUD close +.08 s',60,8,200,30);
FILM.zoom(null);
FILM.play(.07);FILM.crop('pulse a: '+pc(),0,0,264,60);
FILM.play(.12);FILM.crop('pulse b: '+pc(),0,0,264,60);
FILM.grab('whole screen while healing');
FILM.play(4,()=>{if(!P.bdOn)return true});
FILM.crop('done: '+pc(),0,0,264,60);
/* the 20% rule: a part-full bar heals at low health */
P.hp=P.mh*.15;P.bd=.3;FILM.play(.05);FILM.crop('low health, 30% bar: '+pc(),0,0,264,60);
FILM.play(1.2);FILM.crop('1.2 s later: '+pc(),0,0,264,60);
FILM.done(4);
