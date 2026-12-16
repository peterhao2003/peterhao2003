window.JK='jaClimb';window.JT='storm';window.JG='climb';window.JW=3;window.JR='vampire';window.JAR=1;window.JZ=[430,250,260];window.JTS=[4.4,4.6,4.8,4.9,5.0,5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.8,5.9,6.0,6.1,6.2,6.3];window.JC=6;window.JSZ=300;
/* r-jn film body. Set before: JK journey, JT theme, JG goal, JM mini, JW weapon, JR race, JAR 1 = all armour worn,
   JTS times (default 16 even), JZ [cx,cy,w] zoom window, JSZ cell size, JC columns, JD difficulty */
localStorage.clear();readSave(1);cleanSave();SAVE.dsel=window.JD||0;
if(window.JR){SAVE.race=window.JR;if(window.JR!=='human')SAVE.races=[window.JR]}
if(window.JAR){SAVE.ar={helm:1,chest:1,legs:1,boots:1};SAVE.aw=['helm','chest','legs','boots']}
if(window.JW!==undefined){SAVE.wf=SAVE.wf||{};SAVE.wf[window.JW]=1;SAVE.wl=[window.JW]}
save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;
if(window.JW!==undefined){P.w=window.JW}try{stats()}catch(e){}
const JK=window.JK,JT=window.JT||'highsky',JG=window.JG||'clear',S0=11;
const from=CUR;let d={s:S0,kind:JG==='mini'?'mini':'normal',goal:JG,th:JT,name:window.JNM||(TNAMES[JT]||['Test isle'])[0],haz:window.JHZ||'',chest:false,forge:false,tall:JG==='climb'};
if(JG==='mini'){d.mini=window.JM;d.name=MNM[window.JM]}
setupStage(S0,d);jnBegin(from,JK);FILM.size(window.JSZ||400);
const dur=cut&&cut.dur||6,n=window.JN||16;
const ts=window.JTS||Array.from({length:n},(_,i)=>.3+i*(dur-.4)/(n-1));
if(window.JZ)FILM.zoom(window.JZ[0],window.JZ[1],window.JZ[2]);
for(const t of ts){if(!cut||cut.kind!=='journey')break;FILM.play(Math.max(0,t-cut.t));FILM.grab(JK+' '+JT+' '+(window.JR||'human')+' w'+P.w+' t='+t.toFixed(2))}
if(!window.JNOAFTER){FILM.zoom(null);FILM.play(1.2);FILM.grab('after (arrival)')}
FILM.done(window.JC||4);
