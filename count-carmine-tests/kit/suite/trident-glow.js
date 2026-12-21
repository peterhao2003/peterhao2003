/* the enhanced Trident's glow (trEnhB, trEnhF): it grows with every stage, it is the sea's teal and not the sword's blue, nothing of it shines past the points,
   the head stays readable at stage 5 (the gaps between the tines stay darker than the tines), stage 0 draws no glow,
   it stays cheap, and the hero with a glowing trident draws without an error in every pose */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;readRun(1);for(const w of [0,1,2,3,4,5,6])SAVE.wf[w]=1;SAVE.wl=[6,5];save();startPlay();cut=null;
 const c=document.createElement('canvas');c.width=300;c.height=120;const x=c.getContext('2d');
 const shot=(w,en,tt)=>{T=tt===undefined?1.234:tt;trTw=0;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,300,120);x.fillStyle='#204030';x.fillRect(0,0,300,120);const g0=g;g=x;try{weapon2(60,60,0,w,0,2,en)}finally{g=g0}return x.getImageData(0,0,300,120).data};
 const hue=(r,g2,b)=>{const mx=Math.max(r,g2,b),mn=Math.min(r,g2,b),d=mx-mn;if(!d)return -1;let h=mx===r?((g2-b)/d)%6:mx===g2?(b-r)/d+2:(r-g2)/d+4;return (h*60+360)%360};
 /* how much light a stage adds over stage 0, and its colour */
 const glow=(w,en)=>{const a=shot(w,0),b=shot(w,en);let sum=0,hx=0,hy=0;for(let i=0;i<a.length;i+=4){const dr=b[i]-a[i],dg=b[i+1]-a[i+1],db=b[i+2]-a[i+2],m=Math.abs(dr)+Math.abs(dg)+Math.abs(db);if(m<24)continue;sum+=m;const h=hue(b[i],b[i+1],b[i+2]);if(h>=0){hx+=m*Math.cos(h*PI/180);hy+=m*Math.sin(h*PI/180)}}return{sum,hue:Math.round((Math.atan2(hy,hx)*180/PI+360)%360)}};
 const GL=[0,1,2,3,4,5].map(en=>glow(6,en));out.data.trident=GL;
 rec('stage 0 adds no light',GL[0].sum===0,GL[0]);
 rec('every stage glows more than the one before (1 to 5)',GL.slice(2).every((q,i)=>q.sum>GL[i+1].sum*1.08)&&GL[1].sum>0,GL.map(q=>q.sum));
 const sw=glow(0,5);out.data.sword=sw;
 rec('the glow is the sea\'s teal (hue 150-190) and at least 20 degrees away from the sword\'s blue',GL[5].hue>=150&&GL[5].hue<=190&&Math.abs(sw.hue-GL[5].hue)>=20,{trident:GL[5].hue,sword:sw.hue});
 /* nothing of the glow shines past the points (the owner asked): no added light right of the centre tip + 6 px, at any stage or moment */
 {const TIP=60-TRGR+77+31.6,X0=Math.ceil(TIP+6),past=[];for(const en of [1,2,3,4,5])for(let k=0;k<24;k++){const tt=.37+k*.431,a=shot(6,0,tt),b=shot(6,en,tt);let p=0;
   for(let i=0;i<a.length;i+=4){if((i/4)%300<X0)continue;const m=Math.abs(b[i]-a[i])+Math.abs(b[i+1]-a[i+1])+Math.abs(b[i+2]-a[i+2]);if(m>=24)p++}if(p)past.push([en,+tt.toFixed(2),p])}
  rec('nothing of the glow shines past the points, at any stage or moment',!past.length,past.slice(0,6))}
 /* the head stays readable at stage 5, at every moment of the glow's pulse: the three tines stand out from the gaps between them
    (the old gold glow filled the gaps with light) */
 const HX=60-TRGR+77,HY=60,px=(d,x,y)=>{const i=(Math.round(y)*300+Math.round(x))*4;return [d[i],d[i+1],d[i+2]]};
 const tine=[],gap=[];for(const x of [10,12,14,16,18]){tine.push([HX+x,HY]);for(const s of [-1,1])tine.push([HX+x,HY+s*(12.2-(x-10)*.15)])}
 for(const x of [9,11,13,15,17])for(const s of [-1,1])gap.push([HX+x,HY+s*6.5]);
 const mean=(d,pts)=>{const m=[0,0,0];for(const q of pts){const c=px(d,q[0],q[1]);for(let j=0;j<3;j++)m[j]+=c[j]/pts.length}return m};
 const con=d=>{const u=mean(d,tine),q=mean(d,gap);return Math.round(Math.abs(u[0]-q[0])+Math.abs(u[1]-q[1])+Math.abs(u[2]-q[2]))};
 const C0=con(shot(6,0)),C5=Array.from({length:120},(_,i)=>con(shot(6,5,i*.05))),cmin=Math.min(...C5);out.data.contrast={C0,min:cmin,at:+(C5.indexOf(cmin)*.05).toFixed(2),max:Math.max(...C5)};
 rec('at stage 5 the head stays readable through 6 s of pulse: its tines stand out from the gaps at least half as much as with no glow (lowest '+cmin+' of '+C0+')',cmin>=C0*.5,out.data.contrast);
 /* stage 5 is as strong as the other weapons' stage 5; the highest level (30) shows the last stage */
 const ax=glow(2,5);out.data.axe=ax;
 rec('at stage 5 the trident glows at least as much as the sword at stage 5',GL[5].sum>=sw.sum,{trident:GL[5].sum,sword:sw.sum,axe:ax.sum});
 {const a=shot(6,5),b=shot(6,30);let same=true;for(let i=0;i<a.length;i++)if(a[i]!==b[i]){same=false;break}rec('level 30 draws the same glow as level 5',same)}
 /* stage 0 calls no glow code; stage 5 stays cheap */
 let nb=0,nf=0;const B0=trEnhB,F0=trEnhF;trEnhB=function(){nb++;return B0.apply(this,arguments)};trEnhF=function(){nf++;return F0.apply(this,arguments)};shot(6,0);const zero=nb+nf;shot(6,5);trEnhB=B0;trEnhF=F0;
 rec('stage 0 draws no glow; stage 5 draws both parts once',zero===0&&nb===1&&nf===1,{zero,nb,nf});
 const CP=CanvasRenderingContext2D.prototype,names=['fill','stroke','drawImage','fillRect'],orig={};let calls=0;for(const n of names){orig[n]=CP[n];CP[n]=function(){calls++;return orig[n].apply(this,arguments)}}
 shot(6,0);const c0=calls;calls=0;shot(6,5);const c5=calls;for(const n of names)CP[n]=orig[n];out.data.calls={c0,c5};
 rec('the glow at stage 5 costs at most 45 drawing calls more than the bare trident',c5-c0<=45,{c0,c5});
 /* the hero with a glowing trident in every pose: on land, thrown, in the air, slung on the back, on a climb's rock, in the sea and behind a pillar there.
    Each part counts the calls of trEnhF, so a part that never drew the glow is seen */
 const e0=(window.__errs||[]).length;let frames=0,seg='',drawn=0;const bad=[],segs={};const keep=()=>{P.hp=P.mh;P.st=P.ms;enemies=[];eshots=[]};
 const F1=trEnhF;trEnhF=function(){drawn++;return F1.apply(this,arguments)};
 const isle=(goal,extra)=>{setupStage(6,Object.assign({s:6,kind:'normal',goal,th:'night',name:'T',haz:'',chest:false,forge:false},extra||{}));cut=null;fade=0;keep();P.x=400;P.y=G;P.on=true};
 const play=(sec,fn)=>{for(let t=0;t<sec;t+=1/60){if(fn)fn();step(1/60);draw();frames++;keep();if(!Number.isFinite(P.x)||!Number.isFinite(P.y))bad.push(seg)}};
 const part=(name,fn)=>{seg=name;const n0=drawn;fn();segs[name]=(segs[name]||0)+drawn-n0};
 try{
  /* with no enhancement none of the glow code runs, in any pose: every other line of the trident's drawing is today's, so those frames are today's */
  {P.en={6:0};const d0=drawn,B2=trEnhB,H2=typeof trHead==='function'?trHead:null;let z=0;trEnhB=function(){z++;return B2.apply(this,arguments)};if(H2)trHead=function(){z++;return H2.apply(this,arguments)};
   try{part('stage 0',()=>{isle('clear');P.w=6;stats();play(.3);press('d');play(.3);rel('d');press('e');play(.2);rel('e');play(.3);press('r');play(.3);rel('r');play(.5);press('g');play(.3);rel('g');play(.6);press('f');play(.2);rel('f');
    press('q');play(.05);rel('q');play(1.4);P.y=G-120;P.on=false;P.vy=0;play(.4);P.w=5;stats();play(.3)})}finally{trEnhB=B2;if(H2)trHead=H2}segs.zero=z+drawn-d0}
  for(const st of [1,3,5]){P.en={6:st};
   part('land',()=>{isle('clear');P.w=6;stats();play(.3);press('d');play(.4);rel('d');press('e');play(.2);rel('e');play(.3);press('r');play(.3);rel('r');play(.5);press('g');play(.3);rel('g');play(.6);press('f');play(.3);rel('f');play(.2)});
   part('thrown',()=>{press('q');play(.05);rel('q');play(1.4)});
   part('air',()=>{P.y=G-120;P.on=false;P.vy=0;play(.4)});
   part('back',()=>{P.w=5;stats();play(.3)});
   part('climb',()=>{isle('climb',{tall:true,chest:true});const calm=()=>{gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null};calm();P.w=6;stats();
    /* hang away from every ledge: a rest ledge at the hands or feet pulls the hero straight up onto it (1 island in 20 at a fixed spot) */
    const free=y=>!PL.some(p=>p.x-24<=200&&200<=p.x+p.w+24&&p.y>y-110&&p.y<y+20);P.x=200;P.y=[G-150,G-200,G-250,G-120,G-300].find(free)||G-150;P.on=false;Object.assign(gs.ck,{face:1,go:1,air:0});play(.4,()=>{K.w=1;calm()});K.w=0;   /* no falling rocks or gusts: they knock the hero off at random */
segs.onRock=(segs.onRock||0)+(gs.ck.face?1:0)})}
  window.__oqOn=1;
  for(const L of [1,3]){setupStage(OQ_AT-1,oqDef(L));cut=null;fade=0;P.w=6;P.en={6:5};stats();P.x=400;P.y=G-90;keep();
   const park=()=>{const b=gs.oqB;if(b&&b.st)b.st.cd=1e9};park();   /* the boss waits: what it does must not decide the test */
   part('sea',()=>{play(.4,park);press('e');play(.2,park);rel('e');play(.4,park)});
   part('pillar',()=>{const p=gs.oqPil&&gs.oqPil[0];if(p){P.x=p.x;P.oqHq=1;play(.5,park);segs.hid=(segs.hid||0)+(P.oqHid?1:0)}})}
 }finally{window.__oqOn=0;trEnhF=F1}
 out.data.segs=segs;const errs=(window.__errs||[]).slice(e0);
 rec('no error in '+frames+' frames with the glowing trident: standing, walking, both attacks, the skill, blocking, the throw, in the air, on the back, on a climb\'s rock, in the sea, behind a pillar',errs.length===0&&frames>300,errs.slice(0,3));
 rec('the hero stayed at a real place all along',bad.length===0,bad.slice(0,5));
 rec('with no enhancement the glow code never ran (standing, walking, attacks, skill, block, throw, air, on the back)',segs.zero===0,segs);
 rec('the glow was drawn on land, in flight, in the air, on the back and in the sea',['land','thrown','air','back','sea'].every(k=>segs[k]>0),segs);
 rec('the hero hung on a climb\'s rock (3 times) and hid behind a pillar in the sea (2 times)',segs.onRock===3&&segs.hid===2,segs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
