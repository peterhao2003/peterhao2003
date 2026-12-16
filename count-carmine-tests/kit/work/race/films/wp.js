/* bow, daggers, sword+shield, two weapons carried, on a dark island; fish then human */
FILM.size(220);
for(const [wl,she,th] of [[[3],false,'night'],[[4],false,'night'],[[0],true,'grave'],[[3,4],true,'night']])for(const r of ['fish','human']){LOOK(r,['helm'],wl,she,th);POSES(r[0]+' w'+wl.join('/')+(she?' sh':'')+' '+th)}
FILM.done(8);
