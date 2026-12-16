/* shot.sh: the camp's Sound tab, scrolled to the first new family (Blood bar) */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(5);cut=null;enemies=[];clearStage();openMenu('sound');
const h=[...document.querySelectorAll('#sn-l .sng h3')].find(e=>e.textContent.startsWith('Blood bar'));if(h)h.scrollIntoView({block:'start'});snMark('blood_full');
