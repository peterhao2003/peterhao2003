/* the Admin tab unlocked during a run, with a few things owned and in use */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(5);cut=null;enemies=[];clearStage();BOFF=null;ADM=true;
['own:pk:fast','use:pk:fast','own:pk:glass','lv:pk:glass:1','own:rl:iron','use:rl:iron','own:sh:thr','lv:sh:thr:1','own:ar:helm','use:ar:helm','own:wp:2','use:wp:2','own:rc:vampire','lv:bo:might:1','lv:bo:haste:1','lv:bo:haste:1','lv:sk:vit:1'].forEach(admAct);
admAct('lv:bo:haste:1');openMenu('admin');
