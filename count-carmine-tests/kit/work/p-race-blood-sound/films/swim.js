FILM.size(220);
for(const a of [[],['helm','chest','legs','boots']])for(const r of ['fish','human']){LOOK(r,a,[0],false,'',true);SWIM(r[0]+' '+(a.length?'full':'bare'))}
FILM.done(5);
