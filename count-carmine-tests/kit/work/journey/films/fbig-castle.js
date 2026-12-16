window.JK='castle';window.JG='boss';window.JTS=[3.2,3.7,4.3,5.3];
localStorage.clear();readSave(1);cleanSave();SAVE.dsel=0;save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;
const JK=window.JK||'bridge',JT=window.JT||'snow',JG=window.JG||'clear',S0=window.JS||11;
const from=CUR;let d={s:S0,kind:'normal',goal:JG,th:JT,name:(TNAMES[JT]||['Test'])[0],haz:'',chest:false,forge:false};
if(JG==='boss')d=routeOpts(NS)[0],setupStage(NS,d);else setupStage(S0,d);
jnBegin(from,JK);FILM.size(800);
for(const t of (window.JTS||[1.5,3.2,4.6])){FILM.play(t-cut.t);FILM.grab(JK+' t='+t)}
FILM.done(1);
