window.__W='fists';
/* r-fin film 2: one weapon (__W) in four awkward places: hero on the boss's right, boss against the right wall, hero's back to the left wall (Count), hero's back to the wall (human) */
const W0=window.__W;
function setup(B0,bx,px){window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;let o;
 if(B0==='count'){SAVE.dsel=2;DIFF=2;setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=bx(WW);B.y=G-34;B.ph=3;B.guard=0;o=B}
 else{const s=+Object.keys(MINI).find(k=>MINI[k]===B0);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=bx(WW);o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[]}
 P.x=px(WW);P.y=G;P.on=true;P.vy=0;P.f=P.x<o.x?1:-1;
 if(W0==='fists'){SAVE.wf[4]=1;P.w=4;stats();P.dg=0;if(o===B){B.stuck=1;knives.push({x:B.x-300,y:G-40,vx:-900,vy:0,a:0,tr:0,d:16,k:'D',dag:1,hit:[]})}else{o.stuck=1;drops.push({x:o.x+(P.x<o.x?150:-150),y:G-2,vy:0,on:true})}}
 else{SAVE.wf[W0]=1;P.w=W0;stats();if(W0===4)P.dg=2}
 fade=0;FILM.play(.4);o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');return o}
const CF=[['champion',w=>500,w=>610,'hero right'],['golem',w=>w-45,w=>w-155,'boss at right wall'],['count',w=>160,w=>45,'Count: hero back to left wall'],['duelist',w=>150,w=>40,'hero back to wall']];
FILM.size(400);
for(const [b,bx,px,lab] of CF){const o=setup(b,bx,px);const ox=o===B?B.x:o.x;FILM.zoom((ox+P.x)/2-cam,G-camY-60,440);let ok=0;
 FILM.shoot(b==='count'?4.6:4,.5,lab,()=>{if(!SCN){ok++;if(ok>2)return true}});FILM.grab(lab+' end, scn='+!!SCN+' err='+scErr.slice(0,40));window.__noCamp=1;FILM.play(.3)}
FILM.done(5);
