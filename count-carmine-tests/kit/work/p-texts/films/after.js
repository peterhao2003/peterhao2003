window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf={6:1};SAVE.wl=[0,6];save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'sunset',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[mk('zombie',WW-60,G,{tm:99})];fade=0;
const L=[[...document.scripts].map(s=>s.textContent).join('').match(/hintOnce\('mapun','([^']*)'/)[1],[...document.scripts].map(s=>s.textContent).join('').match(/hintOnce\('madg','([^']*)'/)[1],'Touching a foe hurts. Keep your distance, or dash through when your dash makes you untouchable','Red Chequer! Stand under the bursts in the air and jump the ones on the floor. Then they swap'];
for(const t of L){say(t,3);FILM.play(.5);FILM.grab(t.slice(0,30))}
P.w=6;stats();P.trO={x:P.x,y:P.y-30,vx:0,vy:0,sp:720,tr:0,t:0,ret:0,hit:[],rh:[],d:14,hx:[]};FILM.play(.1);FILM.crop('hud: in flight',0,0,270,160);P.trO=null;
/* arrive on a flooded island: the Hazard banner, then the Event banner */
const fd={s:5,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false};setupStage(5,fd);gs.ev={k:'bolts',t:9,ph:0,on:0,dir:1,w:0,list:null};startCut('arrive');
FILM.play(4.6);FILM.grab('flood: hazard banner');FILM.play(3.4);FILM.grab('flood: event banner');
FILM.done(2);
