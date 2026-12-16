(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 /* NaN detector on every canvas call */
 const bad={};const CP=CanvasRenderingContext2D.prototype;
 for(const k of ['arc','ellipse','lineTo','moveTo','quadraticCurveTo','bezierCurveTo','arcTo','fillRect','strokeRect','clearRect','rect','translate','rotate','scale','drawImage','createLinearGradient','createRadialGradient','fillText','strokeText','setTransform','transform']){
  const f=CP[k];CP[k]=function(...a){for(const v of a){if(typeof v==='number'&&!isFinite(v)){const st=(new Error().stack||'').split('\n').slice(2,6).map(s=>s.trim().replace(/\(?file:.*page\.html:/,'@')).join(' < ');const key=k+' '+st;bad[key]=(bad[key]||0)+1;break}}return f.apply(this,a)}}
 const errs={};const tryD=(lbl,fn)=>{try{fn()}catch(e){const k=lbl+': '+String(e&&e.message);errs[k]=(errs[k]||0)+1}};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const def=(s,goal,th0)=>({s,kind:'normal',goal:goal||'clear',th:th0||'meadow',name:'Test',haz:'',chest:false,forge:false});
 /* 1. every theme */
 for(const tk of Object.keys(TH)){tryD('theme '+tk,()=>{fresh();setupStage(5,def(5,'clear',tk));cut=null;for(let i=0;i<30;i++){step(DT);if(i%5===0)draw()}})}
 /* 2. every enemy in every state */
 fresh();setupStage(5,def(5,'clear','meadow'));cut=null;enemies=[];
 const states=['idle','walk','wind','throw','crouch','stagger','down','roar','leap','swoop','solid','run','trans','dying','fly','dive','recover'];
 for(const t of Object.keys(EN))for(const s of states)for(const v of [0,1,2,3]){tryD('foe '+t+' '+s,()=>{const o=mk(t,P.x+60,FLY[t]?G-60:G,{});o.s=s;o.hf=v&1?.1:0;o.af=v&2?.1:0;o.guard=v&1;o.ph=1+(v&1);o.phz=v&1;o.roll=t==='golem'&&v===3?1:0;o.tel=['r','s','w'][v%3];o.stuck=v;o.hp=o.mh/2;o.bl=1;o.bn=1;o.ch=1;o.px=o.x-10*v;o.hx=[o.x-30,o.y,o.x-20,o.y,o.x-10,o.y,o.x,o.y];if(o.mini){o.mv=MV&&MV.smash}T+=.05;drawE(o)})}
 /* 3. the hero with every weapon, move, skill and race */
 const races=['human','vampire','goblin','wolf','sylph'];
 for(const race of races)for(let w=0;w<6;w++){tryD('hero '+race+' w'+w,()=>{fresh();SAVE.race=race;SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[w,(w+1)%6];P.w=w;stats();
   for(const sh of ['','std','lng','thr']){SAVE.shs={std:5,lng:3,thr:1};SAVE.she=sh;
    for(const act of ['L','H'])for(let sv=0;sv<4;sv++)for(const air of [0,1])for(const dg of [2,0])for(let e=0;e<=1.0;e+=.05){P.act=act;P.sv=sv;P.cmb=sv;P.air=air;P.on=!air;P.dg=dg;P.fst=fists();P.shc=!!shK();P.sb=P.shc&&sv===2;P.e=e;P.did=e>.1?1:0;P.aid=sv+e;T+=.01;
      if(!WP[w][act])continue;drawP()}}
   P.act='';for(const k0 of ['whirl','lunge','slam','rain','blades','smash','plunge','skyshot','step','swarm'])for(let e=0;e<=1.2;e+=.04)for(const did of [0,1]){P.sk0=k0;P.e=e;P.did=did;P.hk=did;T+=.01;drawP()}P.sk0='';
   for(let en=0;en<=7;en++){P.en={};P.en[w]=en;P.en[(w+1)%6]=en;T+=.1;drawP();P.wsw=.15;drawP();P.wsw=0}
   for(const lt of [0,.06,.12])for(const vy of [-900,0,900])for(const dash of [0,.1]){P.lt=lt;P.vy=vy;P.on=vy===0;P.dash=dash;P.dd=1;P.flip=vy<0?.2:0;P.jt=.05;P.dk=dash;P.blk=dash?1:0;P.bt=.1;P.stun=dash;drawP()}
   P.lt=0;P.vy=0;P.on=true;P.dash=0;P.flip=0;P.blk=0;P.stun=0;P.dk=0;
   SAVE.ar={boots:1,legs:1,chest:1,helm:1};SAVE.aw=['boots','legs','chest','helm'];drawP();
   CAMPA={t:0,x:P.x,y:P.y,f:1};for(let t=0;t<1;t+=.05){CAMPA.t=t;drawP()}CAMPA=null;
  })}
 /* forge tools */
 for(const kind of ['carve','forge','temper','wax'])for(let w=0;w<6;w++)for(const hot of [0,1]){tryD('forge '+kind+' '+w,()=>{FG={w,p:.5,t:0,sw:.1,n:1,done:0,enh:0,kind,hot,wa:0,cv:null,hv:null};P.mv=false;drawP();P.mv=true;drawP();P.mv=false;FG=null})}
 /* shields */
 for(const k of ['std','lng','thr'])for(let L=0;L<8;L++)tryD('shield '+k+L,()=>{SAVE.shs[k]=L;drawShield(k,100,100,.2,1,1)});
 /* title and win */
 tryD('title',()=>{fresh();preview();mode='title';for(let i=0;i<5;i++)draw()});
 tryD('win',()=>{fresh();setupStage(NS,routeOpts(NS)[0]);cut=null;mode='win';for(let i=0;i<5;i++)draw();mode='play'});
 out.data.bad=bad;out.data.errs=errs;
 rec('no canvas call got NaN/Infinity',!Object.keys(bad).length,bad);
 rec('no draw call threw',!Object.keys(errs).length,errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
