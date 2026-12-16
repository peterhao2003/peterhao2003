window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(5);cut=null;enemies=[];clearStage();BOFF=null;openMenu('inv');
setTimeout(()=>{const m=$('menu');m.scrollTop=300;const r=m.getBoundingClientRect();document.title=JSON.stringify([r.top,r.bottom,m.scrollTop,innerHeight])},50);
