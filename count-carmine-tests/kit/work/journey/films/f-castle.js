window.JK='castle';window.JG='boss';window.JD=8.6;
/* film one journey: JK = which, JT = destination theme, JG = goal */
localStorage.clear();readSave(1);cleanSave();SAVE.dsel=0;save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;
const JK=window.JK||'bridge',JT=window.JT||'snow',JG=window.JG||'clear',S0=window.JS||11;
const from=CUR;let d={s:S0,kind:'normal',goal:JG,th:JT,name:(TNAMES[JT]||['Test'])[0],haz:JT==='snow'?'ice':'',chest:false,forge:false};
if(JG==='boss')d=routeOpts(NS)[0],setupStage(NS,d);else setupStage(S0,d);
jnBegin(from,JK);
FILM.shoot(window.JD||7.2,(window.JD||7.2)/16,JK);
FILM.play(1.2);FILM.grab('after arrive');
FILM.done(4);
