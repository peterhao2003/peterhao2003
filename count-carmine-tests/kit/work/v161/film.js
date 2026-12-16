/* leaving an island and arriving on the next one, since 1.6.1: no stepping stones */
localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'sunset',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];fade=0;
FILM.play(.2);clearStage();BOFF=null;P.x=WW-120;P.y=G;P.on=true;FILM.play(.3);
NEXT=routeOpts(wv)[0];pending=true;menuOpen=true;closeMenu();
FILM.shoot(.9,.15,'leave');
let t=0;while(cut&&cut.kind!=='journey'&&t<3){FILM.play(1/60);t+=1/60}
FILM.grab('journey begins ('+(cut?cut.kind:'no cut')+')');FILM.play(.6);FILM.grab('journey');
press('enter');FILM.play(.05);rel('enter');
FILM.shoot(.9,.15,'arrive');FILM.play(.6);FILM.grab('arrived: stones='+stones.length+' x='+Math.round(P.x)+' cut='+(cut?cut.kind:'none'));
FILM.done(4);
