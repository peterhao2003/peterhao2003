FILM.size(220);
const PAL={orig:['rgba(170,240,232,.9)','#2a7f78'],coral:['rgba(255,138,106,.95)','#a83c26'],violet:['rgba(150,130,255,.95)','#4a38a8'],gold:['rgba(255,200,80,.95)','#a8681a']};
for(const p of ['orig','coral','violet','gold']){fiCol.fin=PAL[p][0];fiCol.ray=PAL[p][1];
 LOOK('fish',[],[0],false,'meadow');FILM.play(.5);Z(p+' bare meadow');press('d');FILM.play(.37);Z(p+' walk');rel('d');FILM.play(.3);
 LOOK('fish',['helm','chest','legs','boots'],[2],false,'',true);FILM.play(.6);Z(p+' full lagoon');
 LOOK('fish',['helm','chest','legs','boots'],[3],false,'night');FILM.play(.5);Z(p+' full night bow');
 LOOK('fish',['helm'],[1],false,'storm');FILM.play(.5);Z(p+' helm storm spear')}
LOOK('human',['helm','chest','legs','boots'],[2],false,'',true);FILM.play(.6);Z('human full lagoon');
FILM.done(5);
