FILM.size(400);
XAgo({t:'golem',px:420,ox:560});FILM.shoot(4.6,.25,'gol');FILM.play(.6);FILM.grab('gol panel (natural end)');{const q=XAscr(P.x,G-20);FILM.zoom(q.x,q.y,260);FILM.grab('gol end picture under the panel');FILM.zoom(null)}
XAgo({t:'golem',px:420,ox:560});XAclose('gol close',22,.2,300);
XAgo({t:'golem',px:620,ox:420,ph:2,away:1});FILM.play(.3);press('enter');FILM.play(.05);rel('enter');FILM.play(.6);FILM.grab('gol panel after Enter at 0.3 s (phase 2, mirrored, facing away)');{const q=XAscr(P.x,G-20);FILM.zoom(q.x,q.y,260);FILM.grab('gol end picture after the skip');FILM.zoom(null)}
FILM.done(4);
