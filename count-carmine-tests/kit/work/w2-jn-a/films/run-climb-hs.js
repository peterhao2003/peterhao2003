window.JK='jaClimb';window.JT='highsky';window.JG='climb';window.JZ=[410,300,260];window.JZT=[1.0,1.6,1.8,2.85,3.22,3.40,3.6,4.5,4.75,4.95,5.15,5.9];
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
