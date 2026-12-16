/* every mini boss's gate: the challenge just landed (zoomed), and the silhouette with its eyes and name */
localStorage.clear();readSave(1);cleanSave();SAVE.dsel=0;save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;
FILM.size(400);
for(const m of MINIS){
 window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;P.w=MINIS.indexOf(m)%7;const from=CUR;
 setupStage(11,{s:11,kind:'mini',goal:'mini',mini:m,th:MTH[m],name:MNM[m],haz:'',chest:false,forge:false});jnBegin(from,'jcGate');
 FILM.play(2.0);FILM.zoom(330,300,260);FILM.grab(m+' 2.0 flying');FILM.play(.5);FILM.grab(m+' 2.5 landed');FILM.zoom(null);
 FILM.play(.6);FILM.zoom(470,260,330);FILM.grab(m+' 3.1 eyes');FILM.zoom(null);FILM.play(.5);FILM.grab(m+' 3.6 name');cut=null}
FILM.done(4);
