localStorage.clear();readSave(1);cleanSave();save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;FILM.size(800);
const from=CUR;setupStage(11,{s:11,kind:'normal',goal:'clear',th:'meadow',name:'Sunlit Meadow',haz:'',chest:false,forge:false});jnBegin(from,'forest');
for(const t of [1,2.5,4]){FILM.play(t-cut.t);FILM.crop('bottom t='+t,0,410,800,40)}
FILM.done(1);
