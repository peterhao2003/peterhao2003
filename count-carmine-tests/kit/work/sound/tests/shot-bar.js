/* shot.sh: the game with the camp closed: the "Sound: on" button under the game, next to Full screen (shown here, as on a page that allows it) */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(5);cut=null;$('fs').hidden=false;setTimeout(()=>$('snb').scrollIntoView({block:'end'}),50);
