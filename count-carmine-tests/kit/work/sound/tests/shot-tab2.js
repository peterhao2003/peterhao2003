/* shot.sh: the Sound tab scrolled to the bosses, sound off, search empty; and the bar under the game */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(5);cut=null;enemies=[];clearStage();snSet(false);openMenu('sound');
setTimeout(()=>{const h=[...document.querySelectorAll('#sn-l .sng')][5];if(h)h.scrollIntoView()},50);
