/* contact sheet of the climb, mantle, look and balance poses for several weapons, races and armour. Run with kit/shot.sh (pose-scene.js is prepended by shot-poses.sh) */
try{SHEET.start(4,300);
 const V=window.__variants||[{w:0,label:'sword human'},{w:3,w2:1,race:'vampire',label:'bow+spear vampire'},{w:2,race:'wolfkin',armor:true,label:'axe wolfkin armour'},{w:4,race:'goblin',label:'daggers goblin'},{w:5,race:'sylph',shield:'std',label:'rapier sylph'},{w:1,w2:0,shield:'std',armor:true,label:'spear+sword shield armour'}];
 const TS=window.__times||[[1.3,'climb a'],[1.62,'climb b'],[1.95,'climb c'],[3.95,'mantle .3'],[4.26,'mantle .55'],[4.5,'mantle .75'],[4.7,'mantle .92'],[5.5,'look']];
 for(const v of V){jTest('ptest',v);for(const [t,l] of TS){const J=jAt(t);if(!J){SHEET.fail('journey ended');break}zoomCell(J,v.label+' / '+l,window.__zoom||2.4)}}
}catch(e){SHEET.fail(e)}
SHEET.done();
