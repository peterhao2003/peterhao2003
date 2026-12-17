/* the Throwing Shield since 1.4.1: 3 s between throws, and 60% damage to foes on its way back */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const setup=L=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;SAVE.shs={thr:L};SAVE.she='thr';save();startPlay();cut=null;
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];keys();P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.w=0;stats();P.hp=P.mh;P.st=P.ms;P.shcd=0};
 const dummy=(x,hp)=>{const z=mk('zombie',x,G,{tm:99});z.hp=z.mh=hp||1e6;z.s='stagger';z.tm=1e9;enemies.push(z);return z};
 const throwIt=()=>{press('x');step(DT);rel('x')};
 /* 1) the cooldown */
 setup(1);rec('the Throwing Shield is in use',shK()==='thr',{k:shK()});
 throwIt();rec('X throws it',!!P.shOut,{});
 const tBack=run(3,()=>!P.shOut);rec('it comes back by itself',!P.shOut&&tBack<2.5,{tBack});
 throwIt();rec('a second throw straight after the catch does nothing',!P.shOut&&P.shcd>0,{shcd:P.shcd});
 let n=0;const left=P.shcd;run(left-.1,()=>{rel('x');press('x');if(P.shOut)n++});rel('x');rec('mashing X until just before 3 s have passed throws nothing',n===0&&Math.abs(left+tBack-3)<.05,{n,left,tBack});
 run(.2);throwIt();rec('3 s after the first throw it can be thrown again',!!P.shOut,{shcd:P.shcd});
 run(3,()=>!P.shOut);
 /* 2) hurting on the way back: the foe is behind the hero, so the outgoing shield never meets it */
 setup(1);const a=dummy(P.x+200),b=dummy(P.x+80);a.x=P.x+200;const b0=b.hp,a0=a.hp;
 throwIt();let outA=0,retB=0,retA=0,phase=0;
 run(3,()=>{const s=P.shOut;if(!s)return true;if(s.ret&&!phase){phase=1;out.data.atTurn={a:a0-a.hp,b:b0-b.hp}}});
 const dOutB=out.data.atTurn?out.data.atTurn.b:-1,dOutA=out.data.atTurn?out.data.atTurn.a:-1,totB=b0-b.hp,totA=a0-a.hp;
 out.data.hits={dOutA,dOutB,totA,totB,d:12+4*1,mul:P.mul};
 /* both are hit on the way out (it bounces from one to the other); on the way back it passes the nearer one again */
 /* the dummies are dazed, so every hit on them counts x1.6: compare with the hit measured on the way out */
 const one=dOutA;
 rec('on the way out each foe is hit once for the same full damage',one>0&&Math.abs(dOutB-one)<.01&&Math.abs(one-(12+4)*P.mul*1.6)<.01,out.data.hits);
 rec('on the way back the foe in its path (already hit on the way out) is hit once more, for 60%',Math.abs((totB-dOutB)-one*.6)<.01,out.data.hits);
 rec('the foe at the turning point is not passed again, and nothing is hit twice on one return',Math.abs(totA-dOutA)<.01,out.data.hits);
 /* 3) a foe that the outgoing shield never touched, standing between the turning point and the hero */
 setup(1);const far=dummy(P.x+250);P.shOut=null;throwIt();
 let c=null;run(3,()=>{const s=P.shOut;if(!s)return true;if(s.ret&&!c){c=dummy((s.x+P.x)/2);c.y=G}});
 rec('a foe that walks into the return path is hit for 60%, once',!!c&&Math.abs((c.mh-c.hp)-one*.6)<.01,{lost:c&&c.mh-c.hp,want:one*.6});
 /* 4) level 5 stuns on the way back too */
 setup(5);const f2=dummy(P.x+250);throwIt();let c5=null;run(3,()=>{const s=P.shOut;if(!s)return true;if(s.ret&&!c5){c5=mk('zombie',(s.x+P.x)/2,G,{tm:99});c5.hp=c5.mh=1e6;enemies.push(c5)}});
 rec('at level 5 the returning shield stuns what it hits',!!c5&&c5.s==='stagger',{s:c5&&c5.s,lost:c5&&c5.mh-c5.hp});
 /* 5) the texts carry the real numbers */
 rec('the shield text says 60% and 3 seconds',/60%/.test(SH.thr.d)&&/3 seconds/.test(SH.thr.d),SH.thr.d);
 rec('the level text gives the return damage and the wait',shInfo('thr',1).includes('9.6 on its way back')&&shInfo('thr',1).includes('3 s between throws')&&shInfo('thr',5).includes('19.2 on its way back'),shInfo('thr',1));
 rec('the version has the form x.y.z or x.y.z-stage.n',/^\d+\.\d+\.\d+(-[a-z]+\.\d+)?$/.test(VERSION),VERSION);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
