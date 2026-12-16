window.C={t:'meadow',rd:.3};
/* the forest animal, cropped: C={t,rd} */
const C=window.C;localStorage.clear();readSave(1);cleanSave();save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;FILM.size(400);
const from=CUR;setupStage(11,{s:11,kind:'normal',goal:'clear',th:C.t,name:(TNAMES[C.t]||['X'])[0],haz:'',chest:false,forge:false});jnBegin(from,'forest');
cut.rd=C.rd;JN.forest.start(cut);
FILM.play(1.1);for(let i=0;i<16;i++){FILM.play(.11);const a=cut.an,x=a.x-118*cut.t;FILM.crop(a.k+' '+a.st+' t='+cut.t.toFixed(2),clamp(x-110,0,W-220),GY0()-110,220,124)}
function GY0(){return JNF.GY}
FILM.done(4);
