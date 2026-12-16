window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'sunset',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[mk('zombie',WW-60,G,{tm:99})];fade=0;
const L=['Jumping and ledge camping get punished! Keep your feet on the ground: parry the blue attacks, dash out of the red ones','Crimson Heron! He springs up the blue column as high as the ledges: from the floor parry him, or dash out of it','Under water! Tap W to swim up, hold W to float with your head out. The bubbles over your head are your air','He saw the same blow three times in a row and stepped out of it. Mix up your attacks','Hazard: '+HZN.flood];
for(const t of L){say(t,3);FILM.play(.5);FILM.grab(t.slice(0,30))}
P.w=6;P.trO={x:P.x,y:P.y-30,vx:0,vy:0,sp:720,tr:0,t:0,ret:0,hit:[],rh:[],d:14,hx:[]};FILM.play(.1);FILM.crop('hud trident flying',0,0,270,160);
FILM.done(2);
