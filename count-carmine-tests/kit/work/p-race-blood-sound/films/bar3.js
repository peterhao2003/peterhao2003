/* pr: the blood bar on the HUD at 1:1: empty, after real blows (sword, then rapier), full and healing (pulse), empty again; the 20% rule */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.races=['vampire'];SAVE.race='vampire';SAVE.wf={1:1,5:1};SAVE.wl=[0,5];save();startPlay();cut=null;
FILM.size(330);
const pc=()=>Math.round(P.hp/P.mh*100)+'% hp, bar '+Math.round(P.bd*100)+'%'+(P.bdOn?' HEALING':'');
const HUD=l=>FILM.crop(l+': '+pc(),0,0,264,60);
for(const w of [0,5]){
 setupStage(4,{s:4,kind:'normal',goal:'clear',th:w?'night':'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;
 P.w=w;stats();P.x=380;P.f=1;const z=mk('zombie',P.x+50,G,{tm:1e9,s:'stagger'});z.hp=z.mh=1e7;z.dmg=0;enemies=[z];fade=0;msg.l=0;
 P.hp=P.mh*.6;P.bd=0;P.bdOn=0;FILM.play(.3);const nm=w?'rapier':'sword';HUD(nm+' empty');
 let n=0;FILM.play(8,t=>{if(!P.act&&!K.e){press('e');n++}else rel('e');if(!P.act){P.f=1;z.x=P.x+50}P.hp=P.mh*.6;return n>=12});rel('e');FILM.play(.3);HUD(nm+' after 12 light blows');
 P.bd=1;FILM.play(.1);HUD(nm+' full, healing starts');FILM.play(.07);HUD(nm+' pulse');
 FILM.zoom(P.x-cam,G-50,240);FILM.grab(nm+' healing glow');FILM.zoom(null);
 FILM.play(8,()=>!P.bdOn);HUD(nm+' stops at full health')}
P.hp=P.mh*.15;P.bd=.3;FILM.play(.1);HUD('below 20%, 30% bar');FILM.play(3,()=>!P.bdOn);HUD('bar spent');
FILM.grab('whole screen');
FILM.done(3);
