/* p-scenes film: the still beat of FIN[0] on every boss, both sides: one zoomed picture each at scene time window.__o.at (default 1.85) */
const O=Object.assign({at:1.85,th:'',race:'human'},window.__o||{});FILM.size(400);
for(const b of ['warlord','archmage','golem','necro','duelist','champion','count'])for(const side of [-1,1]){
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;SAVE.race=O.race;save();startPlay();cut=null;let o;const bx=b==='count'?520:420;
 if(b==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=bx;B.y=G-34;B.ph=3;B.guard=0;o=B}
 else{const s=+Object.keys(MINI).find(k=>MINI[k]===b);const d=Object.assign({},routeOpts(s)[0]);if(O.th)d.th=O.th;setupStage(s,d);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=bx;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0}
 P.x=bx+side*80;P.y=G;P.on=true;P.vy=0;P.f=-side;P.w=0;stats();fade=0;eshots=[];zones=[];
 FILM.play(.4,()=>{o.tm=9;if(o!==B)o.s='idle';else{B.s='idle';B.t=9}});
 window.__noCamp=0;o.hp=1;hurtFoe(o,999,'H');if(!SCN){FILM.grab('NO SCENE '+b+' '+scErr);continue}
 FILM.play(9,()=>!SCN||SCN.t>=O.at);const cx=(bx-cam)+side*60;FILM.zoom(cx,300,O.zw||400);FILM.grab(b+' side '+side+' d '+Math.round(P.x-bx)+' t '+(SCN?SCN.t.toFixed(2):'-'));FILM.zoom(null);
 FILM.play(5,()=>!SCN)}
FILM.done(4);
