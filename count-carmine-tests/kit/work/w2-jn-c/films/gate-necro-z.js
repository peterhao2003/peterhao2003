window.JK='jcGate';window.JG='mini';window.JM='necro';window.JW=5;window.JA=3.9;window.JB=5.9;window.JN=16;window.JZ=[470,290,420];
/* film one journey: JK = which, JT = the destination theme, JG = goal, JM = its mini boss, JW = weapon, JR = race, JZ = [cx,cy,w] zoom,
   JN = pictures, JA..JB = only that time span */
localStorage.clear();readSave(1);cleanSave();SAVE.dsel=0;if(window.JR)SAVE.race=window.JR;save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;
if(window.JW!==undefined){P.w=window.JW}stats();
const JK=window.JK,JT=window.JT||'meadow',JG=window.JG||'clear',S0=11;
const from=CUR;let d={s:S0,kind:JG==='mini'?'mini':JG==='rest'?'rest':'normal',goal:JG,th:JT,name:window.JNM||(TNAMES[JT]||['Test isle'])[0],haz:'',chest:false,forge:false};
if(JG==='mini'){d.mini=window.JM;d.name=MNM[window.JM];if(!window.JT)d.th=MTH[window.JM]}
setupStage(S0,d);jnBegin(from,JK);
const dur=cut&&cut.dur||6,n=window.JN||16;
if(window.JZ)FILM.zoom(window.JZ[0],window.JZ[1],window.JZ[2]);
if(window.JA!==undefined){FILM.play(window.JA);FILM.shoot(window.JB-window.JA,(window.JB-window.JA)/n,JK)}
else FILM.shoot(dur,dur/n,JK);
FILM.zoom(null);FILM.play(1.2);FILM.grab('after');
FILM.done(4);
