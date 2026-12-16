window.C={k:'castle',g:'boss',T:[6.3,6.55,6.8,7.05,7.3,7.55],cr:[180,140,300,169],sz:400,cols:3};
/* one full-size frame of a journey at time T: window.C={k,t,T,g} */
const C=window.C;localStorage.clear();readSave(1);cleanSave();save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;FILM.size(C.sz||800);
const from=CUR;if(C.g==='boss')setupStage(NS,routeOpts(NS)[0]);else setupStage(11,{s:11,kind:'normal',goal:'clear',th:C.t,name:(TNAMES[C.t]||['Test'])[0],haz:'',chest:false,forge:false});jnBegin(from,C.k);
for(const T of C.T){FILM.play(T-cut.t);if(C.cr)FILM.crop(C.k+'/'+C.t+' t='+T,...C.cr);else FILM.grab(C.k+'/'+C.t+' t='+T)}
FILM.done(C.cols||1);
