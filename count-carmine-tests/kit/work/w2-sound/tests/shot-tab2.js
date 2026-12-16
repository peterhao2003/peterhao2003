/* shot.sh: the camp's Sound tab filtered to "journey" (the search box) */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(5);cut=null;enemies=[];clearStage();openMenu('sound');
$('sn-q').value='journey';SN.q='journey';snFilter();
