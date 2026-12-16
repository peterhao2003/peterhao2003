/* the trident: a butt spike, a dark sea-wood shaft with cord wrapping, a bronze socket with a sea-glass bead, a crescent crossbar and three barbed tines.
   In a thrust the head turns (trTw), so the side tines swing past each other */
const trSY=()=>{const c=Math.cos(trTw);return Math.abs(c)<.16?(c<0?-.16:.16):c};
function trDrawW(){
 const sy=trSY(),ink='#1c2a32';g.strokeStyle=ink;g.lineWidth=.8;
 g.fillStyle=steel(-3,3);g.beginPath();g.moveTo(-13,-2.6);g.lineTo(-25,0);g.lineTo(-13,2.6);g.closePath();g.fill();g.stroke();
 g.fillStyle=lg(0,-3,0,3,'#f0d080','#a87a28');rr(-15,-3.1,3.4,6.2,1);g.fill();g.stroke();
 g.fillStyle=lg(0,-2.2,0,2.2,'#5a7a7c','#2c4048','#18242a');g.fillRect(-11.6,-2.1,80,4.2);
 /* cord wound round the grip and below the head */
 g.fillStyle='#cdb67c';g.fillRect(-3,-2.5,25,5);g.fillRect(57,-2.4,9,4.8);g.strokeStyle='#7a5a2a';g.lineWidth=1;g.beginPath();
 for(let x=-2;x<21;x+=3){g.moveTo(x,-2.5);g.lineTo(x+2.3,2.5)}for(let x=58;x<65;x+=3){g.moveTo(x,-2.4);g.lineTo(x+2.3,2.4)}g.stroke();
 g.fillStyle='#f0d080';g.fillRect(-3,-2.5,1.4,5);g.fillRect(20.6,-2.5,1.4,5);
 /* bronze socket with a sea-glass bead */
 g.fillStyle=lg(0,-4.4,0,4.4,'#f6dc8c','#b8862e','#6a4a14');g.beginPath();g.moveTo(67,-2.6);g.lineTo(75,-4.4);g.lineTo(78.4,0);g.lineTo(75,4.4);g.lineTo(67,2.6);g.closePath();g.fill();g.strokeStyle='#4a3008';g.lineWidth=.8;g.stroke();
 g.fillStyle='#4fe0c8';circ(72,0,1.8);g.fill();g.fillStyle='#e8fffb';circ(71.5,-.6,.6);g.fill();
 g.save();g.translate(77,0);g.scale(1,sy);g.strokeStyle=ink;g.lineWidth=.8;
 /* the crossbar, a crescent that carries the side tines */
 g.fillStyle=steel(-14,14);g.beginPath();g.moveTo(0,-2.6);g.quadraticCurveTo(2.4,-10.4,6.6,-13.6);g.lineTo(9.6,-12);g.quadraticCurveTo(5.4,-6.4,5.2,0);g.quadraticCurveTo(5.4,6.4,9.6,12);g.lineTo(6.6,13.6);g.quadraticCurveTo(2.4,10.4,0,2.6);g.closePath();g.fill();g.stroke();
 /* the side tines curve in a little at their points, each with a barb on the inside */
 for(const s of [-1,1]){g.fillStyle=steel(s*7,s*14);g.beginPath();g.moveTo(6.6,s*13.6);g.quadraticCurveTo(16,s*13.4,23.6,s*11);g.lineTo(29.4,s*8.4);g.lineTo(22.6,s*8.2);g.lineTo(21,s*5.8);g.lineTo(19.2,s*9.2);g.quadraticCurveTo(13,s*10.4,9.6,s*12);g.closePath();g.fill();g.stroke()}
 /* the centre tine: an arrowhead with two barbs */
 g.fillStyle=steel(-6,6);g.beginPath();g.moveTo(4,-2);g.lineTo(21,-2);g.lineTo(19.6,-5.8);g.lineTo(31.6,0);g.lineTo(19.6,5.8);g.lineTo(21,2);g.lineTo(4,2);g.closePath();g.fill();g.stroke();
 g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=.9;g.beginPath();g.moveTo(6,0);g.lineTo(29,0);g.moveTo(9,-11.6);g.quadraticCurveTo(16,-12.2,23,-10.2);g.moveTo(9,11.6);g.quadraticCurveTo(16,12.2,23,10.2);g.stroke();
 g.restore()}
/* enhanced at a forge it glows gold at every stage, brighter and wider with each one */
function trEnhB(st,k,gr,bz){if(bz)for(const x of [84,100])halo(x,0,22,'#ffd24a',bz);bladeAura(76,109,9,'#ffd24a',k*.85,gr);halo(92,0,18*gr,'#ffb820',.45*k);halo(4,0,10*gr,'#ffd24a',.35*k)}
function trEnhF(st,k,gr,mk,u,u2,al){
 const sy=trSY();g.save();g.translate(77,0);g.scale(1,sy);g.strokeStyle='#ffe27a';g.lineWidth=1.3;g.beginPath();g.moveTo(5,0);g.lineTo(30,0);for(const s of [-1,1]){g.moveTo(8,s*12.4);g.quadraticCurveTo(16,s*12.6,28,s*8.8)}g.stroke();
 g.strokeStyle='#fff6d0';g.lineWidth=.6;g.stroke();for(const y of [-8.6,0,8.6])halo(30,y,(6+2*Math.sin(T*8+y))*gr,'#ffd24a',.9*k);g.restore();
 /* the cord's rings and the bead burn gold; runes light up along the shaft */
 g.fillStyle='#ffe27a';g.fillRect(-3,-2.5,1.4,5);g.fillRect(20.6,-2.5,1.4,5);halo(72,0,8*gr,'#ffd24a',.9*k);
 g.strokeStyle='#ffe27a';g.lineWidth=1.1;for(let i=0;i<4;i++){const x=28+i*7,a=.35+.65*Math.max(0,Math.sin(T*5-i*.9));g.globalAlpha=al*a*k;g.beginPath();g.moveTo(x-1.4,-1.6);g.lineTo(x+1.2,0);g.lineTo(x-1.4,1.6);g.stroke()}g.globalAlpha=al;
 if(st>2)halo(-10+96*u,0,8,'#ffffff',.7*(1-u)*k);if(st>4)halo(-10+96*u2,0,9,'#fff0b0',.8*(1-u2));if(st>2)motes(78,108,'#ffe58a',Math.round(5*mk),k)}
