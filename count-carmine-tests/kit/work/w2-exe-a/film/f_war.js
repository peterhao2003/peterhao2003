/* the Warlord's execution: the whole screen every 0.25 s, then zoomed in on the centre (the scene's zoom point), then the panel after the end, then a skip */
FILM.size(400);
XAgo({t:'warlord',px:420,ox:600});FILM.shoot(4.5,.25,'war');FILM.play(.6);FILM.grab('war panel (natural end)');{const q=XAscr(P.x,G-20);FILM.zoom(q.x,q.y,260);FILM.grab('war end picture under the panel');FILM.zoom(null)}
XAgo({t:'warlord',px:420,ox:600});XAclose('war close',22,.2,300);
XAgo({t:'warlord',px:620,ox:420,w:3,away:1});FILM.play(.3);press('enter');FILM.play(.05);rel('enter');FILM.play(.6);FILM.grab('war panel after Enter at 0.3 s (bow, mirrored, facing away)');{const q=XAscr(P.x,G-20);FILM.zoom(q.x,q.y,260);FILM.grab('war end picture after the skip');FILM.zoom(null)}
FILM.done(4);
