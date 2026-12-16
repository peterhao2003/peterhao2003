window.JK='jaClimb';window.JT='autumn';window.JG='climb';window.JW=0;window.JTS=[2.30,2.38,2.46,2.54,2.62,2.70,2.78,2.86,2.94,3.02,3.10,3.14,3.18,3.22,3.30,3.40];window.JZ=[400,330,280];window.JZT=[.5,1.0,1.7,3.12,3.17,3.25,3.35,3.45,3.55,3.65,3.75,3.85,4.45,4.7,4.95,5.15];
/* films one of my journeys: JK the journey, JT the destination's theme, JG its goal, JW the hero's weapon, JR the race;
   JTS: the times of the pictures (default every 0.4 s); JZ: [cx,cy,w] a zoomed window for the second half of the sheet, JZT its times */
localStorage.clear();readSave(1);cleanSave();SAVE.dsel=0;if(window.JR)SAVE.race=window.JR;save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;
if(window.JW!==undefined){SAVE.wl=[window.JW];P.w=window.JW}stats&&stats();
const JK=window.JK,JT=window.JT||'highsky',JG=window.JG||'clear',S0=11;
const from=CUR;setupStage(S0,{s:S0,kind:'normal',goal:JG,th:JT,name:(TNAMES[JT]||['Test'])[0],haz:'',chest:false,forge:false,tall:JG==='climb'});
jnBegin(from,JK);FILM.size(window.JSZ||400);
const ts=window.JTS||Array.from({length:16},(_,i)=>.25+i*.4);
for(const t of ts){if(!cut||cut.kind!=='journey')break;FILM.play(t-cut.t);FILM.grab(JK+' '+JT+' t='+t.toFixed(2)+' c='+(cut.c||0).toFixed(2))}
if(window.JZ){fresh2();}
function fresh2(){const z=window.JZ;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=0;if(window.JR)SAVE.race=window.JR;save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;
 if(window.JW!==undefined){SAVE.wl=[window.JW];P.w=window.JW}
 const f2=CUR;setupStage(S0,{s:S0,kind:'normal',goal:JG,th:JT,name:(TNAMES[JT]||['Test'])[0],haz:'',chest:false,forge:false,tall:JG==='climb'});jnBegin(f2,JK);
 FILM.zoom(z[0],z[1],z[2]);for(const t of (window.JZT||[])){if(!cut||cut.kind!=='journey')break;FILM.play(t-cut.t);FILM.grab('zoom t='+t.toFixed(2)+' c='+(cut.c||0).toFixed(2))}}
FILM.done(4);
