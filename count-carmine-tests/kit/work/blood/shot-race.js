/* shot: the camp's Inventory tab of a vampire, to see the race card with its new text */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.races.push('vampire');SAVE.race='vampire';save();startPlay();cut=null;setupStage(5);cut=null;enemies=[];clearStage();openMenu('race');
setTimeout(()=>{const c=[...document.querySelectorAll('*')].find(e=>e.children.length<6&&/blood bar under your health/.test(e.textContent));if(c)c.scrollIntoView({block:'center'})},50);
