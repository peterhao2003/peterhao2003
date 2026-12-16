/* scrolled to a heading (window.__h), after a few changes */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(5);cut=null;enemies=[];clearStage();BOFF=null;ADM=true;
admAct('all');admAct('use:pk:fast');admAct('use:pk:glass');admAct('use:sh:lng');admAct('use:ar:legs');admAct('lv:ar:helm:1');admAct('own:rc:fish');admAct('use:wp:6');admAct('lv:bo:might:1');openMenu('admin');
setTimeout(()=>{const h=[...document.querySelectorAll('#adl .adh, #adl h3')].find(e=>new RegExp(location.hash.slice(1)||'Shields').test(e.textContent));if(h)h.scrollIntoView()},50);
