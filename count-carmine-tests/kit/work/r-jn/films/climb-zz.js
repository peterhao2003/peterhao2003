window.JK='jaClimb';window.JT='autumn';window.JG='climb';window.JW=1;window.JR='sylph';window.JZ=[420,270,150];window.JTS=[.3,.4,.5,.6,.7,.8,.9,1.0,1.2,1.5,1.8,2.0,2.2,2.4,2.6,2.8,3.0,3.3,3.6,3.8,4.0,4.2,4.5,4.8];window.JNOAFTER=1;window.JC=6;window.JSZ=300;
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
