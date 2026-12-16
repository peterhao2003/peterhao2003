window.CK='forest';window.CTH=['meadow','autumn','dusk','sunset','night'];window.CT=3;
/* coverage: one journey (window.CK) into every theme, a picture at T s each; race, weapon and armour vary from cell to cell */
const K=window.CK||'bridge',TT=window.CT||2.4,ths=window.CTH||Object.keys(TH).filter(t=>t!=='castle');
localStorage.clear();readSave(1);cleanSave();SAVE.dsel=0;const RS=['human','vampire','wolfkin','goblin','sylph','fish'];
SAVE.races=RS.slice();for(const k in AR){SAVE.ar[k]=1;if(!SAVE.aw.includes(k))SAVE.aw.push(k)}save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;FILM.size(window.CS||400);
ths.forEach((t,i)=>{SAVE.race=RS[i%RS.length];stats();const from=CUR;setupStage(11,{s:11,kind:'normal',goal:'clear',th:t,name:(TNAMES[t]||['Test'])[0],haz:'',chest:false,forge:false});P.w=i%7;
 jnBegin(from,K);if(!cut){FILM.grab('no journey '+t);return}FILM.play(TT);FILM.grab(K+'/'+t+' '+SAVE.race+' w'+P.w);cut=null});
FILM.done(4);
