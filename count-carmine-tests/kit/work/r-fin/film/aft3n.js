window.__W=3;
/* after a played Count finisher: is he drawn again? __W weapon */
const W0=window.__W;
function setup(){window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
 SAVE.dsel=2;DIFF=2;setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;P.x=450;
 P.y=G;P.on=true;P.vy=0;P.f=1;if(W0==='fists'){SAVE.wf[4]=1;P.w=4;stats();P.dg=0}else{SAVE.wf[W0]=1;P.w=W0;stats();if(W0===4)P.dg=2}
 fade=0;FILM.play(.4);B.hp=1;window.__noCamp=0;hurtFoe(B,999,'H');return B}
setup();FILM.size(400);const info=[];
FILM.play(5,()=>{if(!SCN)return true});
info.push('end: scGone='+B.scGone+' s='+B.s+' Bx='+Math.round(B.x)+' mode='+mode);
FILM.zoom(B.x-cam,G-camY-50,300);FILM.grab('end '+info[0]);
window.__noCamp=1;FILM.shoot(1.6,.2,"after nocamp",t=>{});
FILM.zoom(null);FILM.grab('whole '+B.s+' scGone='+B.scGone);
FILM.done(5);
