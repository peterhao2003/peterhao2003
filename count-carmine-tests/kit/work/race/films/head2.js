FILM.size(400);
function Zh(l){FILM.zoom(P.x-cam,P.y-46-camY,56);FILM.grab(l);FILM.zoom(null)}
for(const a of [[],['helm'],['helm','chest','legs','boots']])for(const r of ['fish','human']){LOOK(r,a,[0],false,'meadow');FILM.play(.5);Zh(r+' '+(a.join('+')||'bare'))}
LOOK('fish',[],[0],false,'meadow');press('e');FILM.play(.1);Zh('fish attack');rel('e');FILM.play(.6);
FILM.done(4);
