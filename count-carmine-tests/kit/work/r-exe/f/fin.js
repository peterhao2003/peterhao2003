/* r-exe film setup. REgo({t,px,ox,air,plat,race,arm,w,fists,ph,away,th,noguard}) kills the hero with scenes on and returns the boss.
   t: a mini type or 'count'; px/ox hero/boss x (negative = from the right wall); air: height above the floor; plat: stand on the nearest ledge */
const REgo=o2=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);
 if(o2.race){SAVE.race=o2.race;if(o2.race!=='human')SAVE.races=[o2.race]}
 if(o2.arm)for(const k of o2.arm){SAVE.ar[k]=1;if(!SAVE.aw.includes(k))SAVE.aw.push(k)}
 if(o2.w!==undefined&&o2.w>0){SAVE.wf[o2.w]=1;SAVE.wl=[o2.w,0]}
 save();startPlay();cut=null;let o;
 if(o2.t==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;o=B;B.s='idle';B.t=9;B.y=G-34;if(o2.ph)B.ph=o2.ph}
 else{const s=+Object.keys(MINI).find(k=>MINI[k]===o2.t);setupStage(s,o2.th?Object.assign({},routeOpts(s)[0],{th:o2.th}):undefined);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.y=G;o.s='idle';o.tm=9;if(o2.ph)o.ph=o2.ph;if(o2.noguard)o.guard=0}
 fade=0;if(o2.w!==undefined)P.w=o2.w;if(o2.fists){P.w=4;P.dg=0}
 const px=o2.px<0?WW+o2.px:o2.px,ox=o2.ox<0?WW+o2.ox:o2.ox;
 o.x=ox;o.px=ox;P.x=px;P.y=G-(o2.air||0);P.on=!o2.air;P.vy=0;
 if(o2.plat){const q=PL.filter(p=>!p.dead&&p.w>=60&&p.y<G-20).sort((a,b)=>Math.abs(a.x+a.w/2-px)-Math.abs(b.x+b.w/2-px))[0];if(q){P.x=q.x+q.w/2;P.y=q.y;P.on=true;o2.py=q.y}}
 P.f=(P.x<o.x?1:-1)*(o2.away?-1:1);P.hurt=0;
 const hold=()=>{if(o===B){B.s='idle';B.t=9}else{o.tm=9;o.s='idle';o.x=ox;o.px=ox}P.hurt=0;P.hp=P.mh;P.x=P.x;if(o2.air){P.y=G-o2.air;P.vy=0;P.on=false}if(o2.py){P.y=o2.py;P.vy=0;P.on=true}};
 FILM.play(.4,hold);hold();
 P.swUsed=1;P.hlUsed=1;window.__noCamp=0;P.hurt=0;P.hp=1;hurtP(30);return o};
/* a world point to the screen through the scene's zoom (the sums of scCam) */
const REscr=(wx,wy)=>{const s=SCN;if(!s)return{x:wx-cam,y:wy-camY,z:1};const z=1+(s.zs-1)*clamp((s.d-s.t)/.4,0,1);if(z<=1.002)return{x:wx-cam,y:wy-camY,z:1};
 const qx=clamp(s.fxs-cam,W/2/z,W-W/2/z),qy=clamp(s.fys-camY,H/2/z,H-H/2/z);return{x:W/2+(wx-cam-qx)*z,y:H/2+(wy-camY-qy)*z,z}};
/* close-ups following the middle of hero and boss: n pictures every `every` s, crop w wide */
const REclose=(label,n,every,w)=>{let t=0;for(let i=0;i<n;i++){FILM.play(every);t+=every;const o=SCN?SCN.o:null,hx=P.x+(PZ&&PZ.x||0),hy=P.y+(PZ&&PZ.y||0);
 const ox=o?o.x:hx,wx=hx*.6+ox*.4,wy=Math.min(hy,G)-40,q=REscr(wx,wy);FILM.zoom(q.x,q.y,w);FILM.grab(label+' '+t.toFixed(2)+(SCN?'':' END'))}FILM.zoom(null)};
const REpanel=(label)=>{FILM.play(.5);FILM.grab(label+' panel');const q=REscr(P.x,P.y);FILM.zoom(q.x,q.y-20,300);FILM.grab(label+' under panel zoom');FILM.zoom(null)};
/* pictures at scene times ts (s), each a crop w wide centred between the hero and the boss (k: hero weight) */
const REseq=(label,ts,w,k)=>{let t=0;k=k===undefined?.6:k;for(const x of ts){FILM.play(Math.max(0,x-t));t=x;const o=SCN?SCN.o:null,hx=P.x+(PZ&&PZ.x||0),hy=P.y+(PZ&&PZ.y||0);
 const ox=o?o.x:hx,wx=hx*k+ox*(1-k),wy=Math.min(hy,G)-45,q=REscr(wx,wy);FILM.zoom(q.x,q.y,w||400);FILM.grab(label+' '+x.toFixed(2)+(SCN?'':' END'))}FILM.zoom(null)};
/* under the panel without the panel (panel() turned off for the shot), zoomed w wide on the hero's lying spot */
const REunder=(label,w)=>{const p0=panel;panel=()=>{};try{FILM.play(.3);const ko=P.scKO||{},q=REscr(P.x+(ko.x||0),P.y+(ko.y||0)-15);FILM.zoom(q.x,q.y,w||160);FILM.grab(label+' under panel');FILM.zoom(null)}finally{panel=p0}};
/* a zoomed picture w wide on a world point */
const REat=(label,wx,wy,w)=>{const q=REscr(wx,wy);FILM.zoom(q.x,q.y,w||200);FILM.grab(label);FILM.zoom(null)};
FILM.size(400);
for(const [n,v,t,ts] of [
 ['goblin axe full armour',{race:'goblin',arm:['helm','chest','legs','boots'],w:2},'necro',[1.8,3.0,4.2]],
 ['sylph bow',{race:'sylph',w:3},'archmage',[1.5,2.55,4.0]],
 ['fish daggers helm',{race:'fish',arm:['helm','chest'],w:4},'count',[1.4,3.2,4.6]],
 ['vampire spear air',{race:'vampire',w:1,air:90},'golem',[1.5,2.6,4.1]],
 ['wolfkin fists wallL',{race:'wolfkin',arm:['helm','chest','legs','boots'],fists:1,px:45,ox:220},'duelist',[1.0,2.36,3.8]],
 ['goblin bow ledge',{race:'goblin',w:3,plat:1,px:200},'champion',[1.4,3.3,4.2]],
 ['human axe wallR',{w:2,px:-45,ox:-220},'warlord',[0.9,2.3,4.0]]]){
 REgo(Object.assign({t,px:420,ox:600},v));REseq(n+' '+t,ts,300,.75);FILM.play(1.2);REunder(n+' '+t,220)}
FILM.done(4);
