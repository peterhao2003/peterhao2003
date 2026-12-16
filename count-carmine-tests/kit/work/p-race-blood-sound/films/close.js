FILM.size(300);fiCol.fin='rgba(255,138,106,.95)';fiCol.ray='#a83c26';
function ZC(l){FILM.zoom(P.x-cam,P.y-38-camY,100);FILM.grab(l);FILM.zoom(null)}
for(const a of [[],['helm','chest','legs','boots']]){LOOK('fish',a,[0],false,'meadow');FILM.play(.5);ZC((a.length?'full':'bare')+' stand');
 press('d');FILM.play(.37);ZC('walk');rel('d');FILM.play(.3);press('w');FILM.play(.16);ZC('jump');rel('w');FILM.play(.9);press('e');FILM.play(.12);ZC('attack');rel('e');FILM.play(.8)}
FILM.done(4);
