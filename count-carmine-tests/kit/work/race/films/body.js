FILM.size(400);
function Zb(l){FILM.zoom(P.x-cam,P.y-30-camY,80);FILM.grab(l);FILM.zoom(null)}
for(const r of ['fish','human']){LOOK(r,[],[3,0],true,'meadow');FILM.play(.5);Zb(r+' bow+sword+shield stand');press('d');FILM.play(.3);Zb(r+' walk');rel('d');FILM.play(.3)}
LOOK('fish',['helm','chest','legs','boots'],[4],false,'night');FILM.play(.5);Zb('fish full daggers night');
press('a');FILM.play(.3);Zb('fish facing left walk');rel('a');FILM.play(.3);
const wp=wetP;window.wetP=()=>true;FILM.play(.2);Zb('fish wetP true (fins spread)');window.wetP=wp;FILM.play(.2);Zb('fish wetP false');
/* the camp pictures, side by side */
const im=[];for(const k of Object.keys(RC)){const i=new Image();i.src=icon('race',k);im.push(i)}
setTimeout(()=>{FILM.play(.05);g.setTransform(S,0,0,S,0,0);im.forEach((i,n)=>g.drawImage(i,20+n*128,100,120,120));FILM.crop('race pictures',10,90,780,140);FILM.done(4)},300);
