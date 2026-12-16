FILM.size(220);
for(const a of [[],['helm'],['chest'],['legs'],['boots'],['helm','chest','legs','boots']])for(const r of ['fish','human']){LOOK(r,a,[0],false,'meadow');POSES(r[0]+' '+(a.join('+')||'bare'))}
FILM.done(8);
