/* the enhanced Trident's glow (trEnhB, trEnhF): it grows with every stage, it is the sea's teal and not the sword's blue,
   the three tines keep their steel look at stage 5 (the owner: "rn it's bad", a gold blur hid the head), stage 0 draws no glow,
   it stays cheap, and the hero with a glowing trident draws without an error in every pose */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);for(const w of [0,1,2,3,4,5,6])SAVE.wf[w]=1;save();startPlay();cut=null;
 const c=document.createElement('canvas');c.width=300;c.height=120;const x=c.getContext('2d');
 const shot=(w,en,tt)=>{T=tt===undefined?1.234:tt;trTw=0;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,300,120);x.fillStyle='#204030';x.fillRect(0,0,300,120);const g0=g;g=x;try{weapon2(60,60,0,w,0,2,en)}finally{g=g0}return x.getImageData(0,0,300,120).data};
 const hue=(r,g2,b)=>{const mx=Math.max(r,g2,b),mn=Math.min(r,g2,b),d=mx-mn;if(!d)return -1;let h=mx===r?((g2-b)/d)%6:mx===g2?(b-r)/d+2:(r-g2)/d+4;return (h*60+360)%360};
 /* how much light a stage adds over stage 0, and its colour */
 const glow=(w,en)=>{const a=shot(w,0),b=shot(w,en);let sum=0,hx=0,hy=0;for(let i=0;i<a.length;i+=4){const dr=b[i]-a[i],dg=b[i+1]-a[i+1],db=b[i+2]-a[i+2],m=Math.abs(dr)+Math.abs(dg)+Math.abs(db);if(m<24)continue;sum+=m;const h=hue(b[i],b[i+1],b[i+2]);if(h>=0){hx+=m*Math.cos(h*PI/180);hy+=m*Math.sin(h*PI/180)}}return{sum,hue:Math.round((Math.atan2(hy,hx)*180/PI+360)%360)}};
 const G=[0,1,2,3,4,5].map(en=>glow(6,en));out.data.trident=G;
 rec('stage 0 adds no light',G[0].sum===0,G[0]);
 rec('every stage glows more than the one before (1 to 5)',G.slice(2).every((q,i)=>q.sum>G[i+1].sum*1.08)&&G[1].sum>0,G.map(q=>q.sum));
 const sw=glow(0,5);out.data.sword=sw;
 rec('the glow is the sea\'s teal (hue 150-190) and at least 20 degrees away from the sword\'s blue',G[5].hue>=150&&G[5].hue<=190&&Math.abs(sw.hue-G[5].hue)>=20,{trident:G[5].hue,sword:sw.hue});
 /* the head stays readable at stage 5: the three tines stand out from the gaps between them (today's gold glow filled the gaps with light) */
 const HX=60-TRGR+77,HY=60,px=(d,x,y)=>{const i=(Math.round(y)*300+Math.round(x))*4;return [d[i],d[i+1],d[i+2]]};
 const tine=[],gap=[];for(const x of [10,12,14,16,18]){tine.push([HX+x,HY]);for(const s of [-1,1])tine.push([HX+x,HY+s*(12.2-(x-10)*.15)])}
 for(const x of [9,11,13,15,17])for(const s of [-1,1])gap.push([HX+x,HY+s*6.5]);
 const mean=(d,pts)=>{const m=[0,0,0];for(const q of pts){const c=px(d,q[0],q[1]);for(let j=0;j<3;j++)m[j]+=c[j]/pts.length}return m};
 const con=d=>{const u=mean(d,tine),q=mean(d,gap);return Math.round(Math.abs(u[0]-q[0])+Math.abs(u[1]-q[1])+Math.abs(u[2]-q[2]))};
 const C0=con(shot(6,0)),C5=[1.234,2.5,3.7].map(tt=>con(shot(6,5,tt)));out.data.contrast={C0,C5};
 rec('at stage 5 the head stays readable: its tines stand out from the gaps between them at least half as much as with no glow',C5.every(c=>c>=C0*.5),{C0,C5});
 /* stage 5 is as strong as the other weapons' stage 5 */
 const ax=glow(2,5);out.data.axe=ax;
 rec('at stage 5 the trident glows at least as much as the sword at stage 5',G[5].sum>=sw.sum,{trident:G[5].sum,sword:sw.sum,axe:ax.sum});
 /* stage 0 calls no glow code; stage 5 stays cheap */
 let nb=0,nf=0;const B0=trEnhB,F0=trEnhF;trEnhB=function(){nb++;return B0.apply(this,arguments)};trEnhF=function(){nf++;return F0.apply(this,arguments)};shot(6,0);const zero=nb+nf;shot(6,5);trEnhB=B0;trEnhF=F0;
 rec('stage 0 draws no glow; stage 5 draws both parts once',zero===0&&nb===1&&nf===1,{zero,nb,nf});
 const CP=CanvasRenderingContext2D.prototype,names=['fill','stroke','drawImage','fillRect'],orig={};let calls=0;for(const n of names){orig[n]=CP[n];CP[n]=function(){calls++;return orig[n].apply(this,arguments)}}
 shot(6,0);const c0=calls;calls=0;shot(6,5);const c5=calls;for(const n of names)CP[n]=orig[n];out.data.calls={c0,c5};
 rec('the glow at stage 5 costs at most 45 drawing calls more than the bare trident',c5-c0<=45,{c0,c5});
 /* the hero with a glowing trident in every pose, on land, in the air, on a climb's rock and in the sea */
 const e0=(window.__errs||[]).length;let frames=0;const keep=()=>{P.hp=P.mh;P.st=P.ms;enemies=[];eshots=[]};
 const isle=(goal,extra)=>{setupStage(6,Object.assign({s:6,kind:'normal',goal,th:'night',name:'T',haz:'',chest:false,forge:false},extra||{}));cut=null;fade=0;keep();P.x=400;P.y=G;P.on=true};
 const play=(sec,fn)=>{for(let t=0;t<sec;t+=1/60){if(fn)fn();step(1/60);draw();frames++;keep()}};
 for(const st of [1,3,5]){P.en={6:st};
  isle('clear');P.w=6;stats();play(.3);press('e');play(.2);rel('e');play(.3);press('r');play(.3);rel('r');play(.5);press('q');play(.4);rel('q');play(1.2);press('x');play(.3);rel('x');press('f');play(.3);rel('f');P.y=G-120;P.on=false;P.vy=0;play(.4);
  P.w=5;stats();play(.3);   /* slung on the back behind the rapier */
  isle('climb',{tall:true,chest:true});P.w=6;stats();P.x=200;P.y=G-150;P.on=false;Object.assign(gs.ck,{face:1,go:1,air:0});play(.4,()=>{K.w=1});K.w=0}
 window.__oqOn=1;try{setupStage(OQ_AT-1,oqDef(1));cut=null;fade=0;P.w=6;P.en={6:5};stats();P.x=400;P.y=G-90;gs.oqB&&gs.oqB.st&&(gs.oqB.st.cd=1e9);play(.6)}finally{window.__oqOn=0}
 const errs=(window.__errs||[]).slice(e0);
 rec('no error in '+frames+' frames: standing, both attacks, the throw, the skill, blocking, in the air, on the back, on a climb\'s rock, in the sea',errs.length===0&&frames>100,errs.slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
