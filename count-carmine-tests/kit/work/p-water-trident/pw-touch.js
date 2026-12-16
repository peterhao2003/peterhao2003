/* is the hero touched by a calm foe during his own light combo? trident vs spear, as in the film f-melee */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;
const calm=()=>{for(const o of enemies){if(o.s!=='stagger')o.s='idle';o.tm=Math.max(o.tm||0,9);o.cd=9;o.hp=Math.max(o.hp,50)}P.st=P.ms};
for(const w of [1,6])for(const back of [-75,-200]){localStorage.clear();readSave(1);cleanSave();SAVE.wf[6]=1;SAVE.wf[1]=1;SAVE.wl=[w,0];save();startPlay();cut=null;
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'sunset',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;P.w=w;stats();P.hp=P.mh;PL=[];
 enemies=[mk('zombie',P.x+60,G,{tm:99}),mk('zombie',P.x+back,G,{tm:99})];P.f=1;let t=0;const run=s=>{for(let i=0;i<s*120;i++){calm();step(DT)}};run(.3);
 const hp=P.hp,x0=P.x,log=[];for(let i=0;i<3;i++){press('e');step(DT);rel('e');for(let j=0;j<72;j++){calm();step(DT);if(P.hp<hp&&!log.length)log.push({i,j,dx:P.x-x0,d0:enemies[0].x-P.x,d1:enemies[1].x-P.x})}}
 rec('weapon '+w+', foe behind at '+back+': no touch during 3 light blows',P.hp===hp,{lost:hp-P.hp,log,dx:P.x-x0})}
finish()})();
