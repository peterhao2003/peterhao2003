window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[6]=1;SAVE.wl=[6,0];save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'sunset',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;P.w=6;stats();P.hp=P.mh;fade=0;
const calm=()=>{for(const o of enemies){if(o.s!=='stagger')o.s='idle';o.tm=Math.max(o.tm||0,9);o.cd=9;o.hp=Math.max(o.hp,50)}P.st=P.ms};
const pl=PL.filter(q=>!q.dead&&q.w>=90&&q.y<G-40&&q.x+q.w+200<WW).sort((p,q)=>q.y-p.y)[0];
P.x=pl.x+pl.w-60;P.y=pl.y-60;P.on=false;P.vy=0;P.f=1;enemies=[mk('zombie',pl.x+pl.w+150,G,{tm:99})];
FILM.zoom(P.x-cam+120,(pl.y+G)/2-40,420);press('r');FILM.shoot(1.2,.08,'ledge tide',calm);rel('r');
FILM.done(5);
