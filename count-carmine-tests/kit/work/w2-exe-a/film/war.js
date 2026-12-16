/* shared film setup: a mini boss island, hero at px, boss at ox, killed at 1 health with scenes on (window.XA = {t,px,ox,w,ph,air,mode,zoom,every,label}) */
const XAgo=o2=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 const s=+Object.keys(MINI).find(k=>MINI[k]===o2.t);setupStage(s);cut=null;gs.ev=null;fade=0;const o=enemies.find(e=>e.mini);
 o.x=o2.ox;o.y=G;o.s='idle';o.tm=9;P.x=o2.px;P.y=G-(o2.air||0);P.on=!o2.air;P.vy=0;P.f=(P.x<o.x?1:-1)*(o2.away?-1:1);P.hurt=0;if(o2.ph)o.ph=o2.ph;if(o2.w!==undefined)P.w=o2.w;if(o2.fists){P.w=4;P.dg=0}
 FILM.play(.4,()=>{o.tm=9;o.s='idle';P.hurt=0;P.hp=P.mh});
 window.__noCamp=0;P.hurt=0;P.hp=1;hurtP(30);return o};
/* a world point to the screen, through the scene's zoom (the same sums as scCam) */
const XAscr=(wx,wy)=>{const s=SCN;if(!s)return{x:wx-cam,y:wy-camY,z:1};const z=1+(s.zs-1)*clamp((s.d-s.t)/.4,0,1);if(z<=1.002)return{x:wx-cam,y:wy-camY,z:1};
 const qx=clamp(s.fxs-cam,W/2/z,W-W/2/z),qy=clamp(s.fys-camY,H/2/z,H-H/2/z);return{x:W/2+(wx-cam-qx)*z,y:H/2+(wy-camY-qy)*z,z}};
/* close-ups that follow a world point fn() (default: between the hero and the boss), n pictures every `every` s, w = crop width */
const XAclose=(label,n,every,w,fn)=>{for(let i=0;i<n;i++){FILM.play(every);const p=fn?fn():null,o=enemies.find(e=>e.mini);
 const wx=p?p.x:((P.x+(PZ&&PZ.x||0))*.6+(o?o.x:P.x)*.4),wy=p?p.y:G-45,q=XAscr(wx,wy);FILM.zoom(q.x,q.y,w);FILM.grab(label+' t='+((i+1)*every).toFixed(2))}FILM.zoom(null)};
/* the Warlord's execution: the whole screen every 0.25 s, then zoomed in on the centre (the scene's zoom point), then the panel after the end, then a skip */
FILM.size(400);
XAgo({t:'warlord',px:420,ox:600});FILM.shoot(4.5,.25,'war');FILM.play(.6);FILM.grab('war panel (natural end)');{const q=XAscr(P.x,G-20);FILM.zoom(q.x,q.y,260);FILM.grab('war end picture under the panel');FILM.zoom(null)}
XAgo({t:'warlord',px:420,ox:600});XAclose('war close',22,.2,300);
XAgo({t:'warlord',px:620,ox:420,w:3,away:1});FILM.play(.3);press('enter');FILM.play(.05);rel('enter');FILM.play(.6);FILM.grab('war panel after Enter at 0.3 s (bow, mirrored, facing away)');{const q=XAscr(P.x,G-20);FILM.zoom(q.x,q.y,260);FILM.grab('war end picture after the skip');FILM.zoom(null)}
FILM.done(4);
