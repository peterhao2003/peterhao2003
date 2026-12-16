FILM.size(220);
for(const w of [1,2,3,4])for(const r of ['fish','human']){LOOK(r,w===3?['helm']:['helm','chest','legs','boots'],[w],w===1,'night');POSES(r[0]+' w'+w+' night')}
FILM.done(8);
