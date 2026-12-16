/* pr: the blood bar on the HUD at 1:1 game scale: empty, filling (sword), full, healing, empty again; then the same with the rapier */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.races=['vampire'];SAVE.race='vampire';SAVE.wf={1:1,5:1};SAVE.wl=[0,5];save();startPlay();cut=null;
FILM.size(330);
const pc=()=>Math.round(P.hp/P.mh*100)+'% hp, bar '+Math.round(P.bd*100)+'%'+(P.bdOn?' HEALING':'');
for(const w of [0,5]){
 setupStage(4,{s:4,kind:'normal',goal:'clear',th:w?'night':'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;
 P.w=w;stats();P.x=380;P.f=1;const z=mk('zombie',P.x+50,G,{tm:1e9,s:'stagger'});z.hp=z.mh=1e7;z.dmg=0;enemies=[z,mk('zombie',WW-60,G,{tm:1e9})];fade=0;msg.l=0;
 P.hp=P.mh*.6;P.bd=0;P.bdOn=0;FILM.play(.3);const nm=w?'rapier':'sword';
 FILM.crop(nm+' empty: '+pc(),0,0,264,60);
 let n=0,was=0;FILM.play(8,t=>{if(!P.act&&!K.e){press('e');n++}else rel('e');if(!P.act){P.f=1;z.x=P.x+50}P.hp=P.mh*.6;return n>=10});rel('e');FILM.play(.4);FILM.crop(nm+' after 10 light blows: '+pc(),0,0,264,60);P.bd=.97;
 FILM.play(8,()=>{if(!P.act&&!K.e)press('e');else rel('e');if(!P.act){P.f=1;z.x=P.x+50}return P.bdOn});rel('e');
 FILM.crop(nm+' full, starts: '+pc(),0,0,264,60);FILM.play(.6);FILM.crop(nm+' healing: '+pc(),0,0,264,60);
 FILM.zoom(P.x-cam,G-50,240);FILM.grab(nm+' healing glow');FILM.zoom(null);
 FILM.play(8,()=>!P.bdOn);FILM.crop(nm+' done: '+pc(),0,0,264,60)}
/* the 20% rule, and a whole screen at 1:1 */
P.hp=P.mh*.15;P.bd=.3;FILM.play(.1);FILM.crop('15% hp, 30% bar: '+pc(),0,0,264,60);FILM.play(1.5);FILM.crop('1.5 s later: '+pc(),0,0,264,60);
FILM.grab('whole screen');
FILM.done(3);
