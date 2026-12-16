/* variants: golem far away and in phase 2 (roll in, orange core), warlord far away with fists (dash, the hand claws at his boot), warlord with the hero killed in the air,
   and a tight crop of the final cairn */
FILM.size(400);
XAgo({t:'golem',px:300,ox:850,ph:2});XAclose('gol far ph2',10,.4,320);
FILM.play(.4);{const q=XAscr(P.x,G-18);FILM.zoom(q.x,q.y,170);FILM.grab('cairn, tight (under the panel)');FILM.zoom(null)}
XAgo({t:'warlord',px:820,ox:150,fists:1});XAclose('war far fists',10,.4,320);
XAgo({t:'warlord',px:420,ox:600,air:110});XAclose('war air',6,.15,320);
FILM.done(4);
