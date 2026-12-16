window.JK='jaStorm';window.JT='storm';window.JW=1;window.JZ=[320,280,300];window.JZT=[1.03,2.12,2.33,2.38,2.45,2.6,2.75,3.4];window.JTS=[.6,1.03,1.72,2.2,2.33,2.45,2.7,3.2,3.8,4.4,5.0,5.4,5.65,5.75];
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
