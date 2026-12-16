/* scrolled to the pickers, after a refusal */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(5);cut=null;enemies=[];clearStage();BOFF=null;ADM=true;
admAct('all');admAct('use:pk:fast');admAct('use:pk:glass');admAct('use:sh:lng');admAct('use:ar:legs');admAct('lv:ar:helm:1');admAct('use:pk:tank');openMenu('admin');
setTimeout(()=>{const h=[...document.querySelectorAll('#adl .adh')].find(e=>/Shields/.test(e.textContent));if(h)h.scrollIntoView()},50);
