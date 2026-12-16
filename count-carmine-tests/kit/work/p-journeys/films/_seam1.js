window.TS=[2.0];
localStorage.clear();readSave(1);cleanSave();save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;FILM.size(800);
const from=CUR;setupStage(NS,routeOpts(NS)[0]);jnBegin(from,'castle');
for(const t of (window.TS||[2.0,4.0])){FILM.play(t-cut.t);FILM.crop('castle t='+t,400,0,400,225)}
FILM.done(1);
