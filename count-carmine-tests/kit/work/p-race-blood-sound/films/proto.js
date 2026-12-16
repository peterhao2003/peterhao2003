/* prototype: bigger fins (ear, crest, dorsal, tail) */
fiEar=function(hy){fiFan(-1.2,hy+2.4,PI-.62,PI+.58,[7.6,9.8,8.4],.05,fiSp,0,.7)};
fiCrest=function(hy,cs,lift){const b=[],t=[],H=[3.2,4.6,5.4,4.6],sw=cs*.06;
 for(let i=0;i<4;i++){const a=PI*(1.83-i*.08),x=.9+Math.cos(a)*6.9,y=hy-.8+Math.sin(a)*6.9,h=H[i]*fiSp;b.push(x,y);t.push(x+Math.cos(a)*h-1.8-sw*(i/3),y+Math.sin(a)*h-lift*.02*i)}
 fiFin(b,t,0,1.5)};
fiBack=function(by,cs,cw){fiSp=wetP()?1.12:1;
 const s=fiSp,sw=cs*.1+cw*.15,b=[],t=[],L=[7.4,7,6,4.6,3];
 for(let i=0;i<5;i++){const y=-40+i*2.7+by;b.push(-7.6-i*.12,y);t.push(-7.6-L[i]*.82*s-sw*(.4+i*.15),y-L[i]*.5*s+i*.4)}fiFin(b,t,0,.3);
 const tx=-11.4-cs*.2,ty=-23.4+by+cw*.3;
 g.fillStyle=fiCol.sk;g.lineWidth=1.1;g.beginPath();g.moveTo(-5.6,-26.6+by);g.quadraticCurveTo(-8.6,-25.6+by,tx,ty-1.4);g.lineTo(tx,ty+1.4);g.quadraticCurveTo(-8.6,-21+by,-5.6,-21.4+by);g.closePath();g.fill();g.stroke();
 fiFan(tx+.5,ty,PI-.8,PI+.8,[9.4,6.4,4.6,6.4,9.4],.05,s,0,1.1)};
