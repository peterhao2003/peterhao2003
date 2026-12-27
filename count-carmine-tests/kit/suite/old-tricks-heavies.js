/* the older enemies' own tricks (om, 2.5.0; the owner: "some move reowrks for old enimies"), key heavies: the soldier's three thrusts, the knight's thrown
   shield, the brute who throws a friend or, alone, flops on his belly. For each, on Normal, Hard and God: it comes (never on Easy, on the first island or a
   mountain), the warning lasts as long as promised, who stands still is hurt once and for at most .8 of the plain blow, the right answer saves him, a guard
   holds and a parry makes the owner dizzy, whatever breaks it off leaves nothing behind, the painters roll no dice, and four at once never get stuck. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120,r2=x=>Math.round(x*100)/100,N=['Easy','Normal','Hard','God'];
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const hero=x=>{P.bo={};stats();P.mh=P.hp=9000;P.st=P.ms=9000;P.stun=0;P.hurt=0;P.dash=0;P.x=x;P.y=G;P.on=true;P.vy=0;P.ivx=0;P.f=-1;P.act=null;P.blk=0;P.pcd=0;KLV=0;KLJ=0;hst=0};
 const land=(d,th)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null;keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:th||'meadow',name:'Test',haz:'',chest:false,forge:false});
  cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];hero(900);hits=[]};
 let hits=[],stuns=0;const HP0=hurtP;window.hurtP=function(a){if(a>0&&!(P.hurt>0))hits.push([r2(T),r2(a)]);return HP0.apply(this,arguments)};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){P.hp=P.mh=9000;P.st=P.ms=9000;if(P.stun>0)stuns++;if(each&&each(t)===true)return t;step(DT);T+=DT;t+=DT}return -1};
 const foe=(t,x,ex)=>{const o=mk(t,x,G,Object.assign({on:true},ex||{}));o.hp=o.mh=1e5;o.tm=.05;o.omc=0;enemies.push(o);return o};
 const jump=()=>{if(P.on)D.w=.1},lost=(o,f)=>{const h=o.hp;f();return Math.round(h-o.hp)};
 const shield=()=>eshots.find(a=>a.kind==='omksh'),held=()=>enemies.find(q=>q.s==='omq'),busy=o=>!!OMS[o.s]||!!shield()||!!held();
 /* the scenes: [the one who does the trick, his friend] */
 const SC={soldier:d=>{land(d);return[foe('soldier',790)]},knight:d=>{land(d);return[foe('knight',650)]},
  flop:d=>{land(d);return[foe('brute',680)]},throw:d=>{land(d);const b=foe('brute',650),f=foe('goblin',600);f.tm=99;f.omc=99;return[b,f]}};
 const DMG={soldier:EN.soldier.dmg*.8,knight:EN.knight.dmg*.8,flop:EN.brute.dmg*.8,throw:Math.min(9,EN.brute.dmg*.8)},WARN={soldier:[0,.5,.5,.42],knight:[0,.55,.55,.45],flop:[0,.6,.6,.6],throw:[0,.75,.75,.75]};
 const begun=o=>o.s==='omw';
 /* whatever the trick changed is as it was: on him, on his friend, in the air */
 const clean=(o,f)=>{const bad=[];for(const q of enemies){if(q.dead)continue;if(q.omk)bad.push(q.t+' omk '+q.omk);if(OMS[q.s])bad.push(q.t+' still '+q.s);if(q.oma)bad.push(q.t+' turned');if(q.inv)bad.push(q.t+' hidden');if(q.omby||q.omfr)bad.push(q.t+' holds');
   if(q.noG)bad.push(q.t+' noG');if(EN[q.t].guard&&!(q.guard>0)&&!(q.gt>0))bad.push(q.t+' lost his guard for good');if(Math.abs(q.y-G)>2)bad.push(q.t+' not on the floor '+r2(q.y))}
  if(shield())bad.push('a shield is left ph '+shield().ph);return bad};

 /* ===== 1: it comes; never on Easy, on the first island, on a mountain ===== */
 for(const k in SC){const R={};let bad=0;
  for(const d of [1,2,3]){const [o]=SC[k](d);const t=run(3,()=>begun(o));R[N[d]]=r2(t);if(t<0)bad=1}
  {const [o]=SC[k](0);let s=0;run(6,()=>{if(busy(o))s=1});R.Easy=s;if(s)bad=1}
  {const [o]=SC[k](2);wv=1;let s=0;run(6,()=>{if(busy(o))s=1});R.first=s;if(s)bad=1}
  {const [o]=SC[k](2);CUR.tall=1;let s=0;run(4,()=>{if(busy(o))s=1});CUR.tall=0;R.mountain=s;if(s)bad=1}
  rec(k+': the trick comes on Normal, Hard and God, and never on Easy, on the first island or on a mountain',!bad,R);out.data['comes '+k]=R}

 /* ===== 2 and 3: the warning lasts as long as promised; who stands still is hurt once, for at most .8 of the plain blow ===== */
 for(const k in SC){const R={};let bad=0;
  for(const d of [1,2,3]){const [o]=SC[k](d);run(3,()=>begun(o));const k0=o.omk;let w=0;run(3,()=>{if(!(o.s==='omw'&&o.omk===k0))return true;w+=DT});const h0=hits.length;
   run(12,()=>!busy(o));const mx=hits.reduce((m,h)=>Math.max(m,h[1]),0),gap=hits.length>1?r2(hits[1][0]-hits[0][0]):null;
   R[N[d]]=[r2(w),h0,hits.length,mx,gap,stuns];if(!(w>=WARN[k][d]-.011&&w>=(d>2?.32:.4)&&h0===0&&hits.length===1&&mx<=DMG[k]+.001&&!stuns))bad=1}
  rec(k+': the warning lasts '+WARN[k].slice(1).join('/')+' s and nothing hurts before its end; a hero who stands still is hurt once, for at most '+r2(DMG[k])+', and is never stunned',!bad,R);out.data['stands '+k]=R}

 /* ===== 4: the right answer ===== */
 {const R={};let bad=0;for(const d of [1,2,3]){const [o]=SC.soldier(d);let open=0,l=0;run(8,()=>{if(o.omk===1||o.omk===2)P.x+=270*DT;if(o.omk===3&&!open){open=1;l=lost(o,()=>hurtFoe(o,5,'L'))}return open&&!busy(o)});run(.05);
   R[N[d]]=[hits.length,open,l,o.guard];if(hits.length||!open||!(l>0)||o.guard!==1)bad=1}
  rec('soldier: who walks back out of the drill is not touched; afterwards he hangs on his sword with his guard down (a light blow counts), and has it up again when he is done',!bad,R)}
 {const R={};let bad=0;for(const d of [1,2,3]){const [o]=SC.knight(d);let l=-1,j=0;run(9,()=>{const a=shield();if(a&&a.ph!==1&&Math.abs(a.x-P.x)<64&&(P.x-a.x)*a.vx>0){jump();j++}if(a&&o.omk===2&&l<0)l=lost(o,()=>hurtFoe(o,5,'L'));return l>=0&&!busy(o)});run(.05);
   R[N[d]]=[hits.length,l,o.guard,!!o.noG,j>0];if(hits.length||!(l>0)||o.guard!==1||o.noG)bad=1}
  rec('knight: a jump clears the shield on its way out and on its way back; while it is away he has no guard (a light blow counts); it is on his arm again in the end',!bad,R)}
 {const R={};let bad=0;for(const d of [1,2,3]){const [o]=SC.flop(d);let fl=0;run(9,()=>{if(o.omk===12&&o.vy>0&&o.y>G-75)jump();if(o.omk===13)fl=1;return fl&&!busy(o)});R[N[d]]=[hits.length,fl];if(hits.length||!fl)bad=1}
  rec('brute alone: a jump clears the belly; he lies there and gets up',!bad,R)}
 {const R={};let bad=0;for(const d of [1,2,3]){const [o,f]=SC.throw(d);let th=0,go=0;run(9,()=>{if(o.omk===1&&o.tm<.1)go=1;if(go&&f.s==='omq')P.x+=270*DT;if(f.omqp===2)th=1;return th&&!busy(o)});
   R[N[d]]=[hits.length,th,f.s,r2(f.y)];if(hits.length||!th||f.s!=='stagger')bad=1}
  rec('brute with a friend: who steps off the mark in the last moment is missed, and the friend lands dizzy',!bad,R)}

 /* ===== 5: a guard that faces it holds; a parry makes its owner dizzy ===== */
 for(const k in SC){const R={};let bad=0;
  for(const d of [1,2,3]){let [o]=SC[k](d);run(12,()=>{if(busy(o))K.f=1;P.f=o.x<P.x?-1:1;return K.f&&!busy(o)});keys();const g1=hits.length;
   let f;[o,f]=SC[k](d);let pr=0,dz=0,fz=0;
   run(12,()=>{P.f=o.x<P.x?-1:1;const a=shield();
    const now=k==='soldier'?o.omk===2&&o.omn===1&&o.tm<=OMSL.t-OMSL.pb:k==='knight'?a&&a.ph===0&&Math.abs(a.x-P.x)<50:k==='flop'?o.omk===12&&o.vy>0&&o.y>G-50:f.omqp===2&&Math.abs(f.x-P.x)<70&&f.y>P.y-100;
    if(now&&!pr){pr=1;K.f=1}if(o.s==='stagger')dz=1;if(f&&f.s==='stagger')fz=1;return pr&&!busy(o)&&o.s!=='stagger'});keys();
   R[N[d]]=[g1,hits.length,dz,fz,stuns];if(g1||hits.length||!dz||(k==='throw'&&!fz)||stuns)bad=1}
  rec(k+': a guard that faces it holds (no wound, no stun), and a parry makes '+(k==='throw'?'both the friend and the brute':'him')+' dizzy',!bad,R);out.data['guard '+k]=R}

 /* ===== 6: stunned, killed or frozen in every part: everything is put back ===== */
 const PARTS={soldier:[['warning',o=>o.omk===1&&o.tm<.25],['thrusts',o=>o.omk===2&&o.omn===2],['out of breath',o=>o.omk===3&&o.tm<.7]],
  knight:[['warning',o=>o.omk===1&&o.tm<.25],['shield out',o=>o.omk===2&&shield()&&shield().ph===0&&o.tm<6.8],['shield turns',o=>shield()&&shield().ph===1],['shield back',o=>shield()&&shield().ph===2&&o.tm<6],
   ['fetching',o=>{const a=shield();if(a&&a.ph===0&&o.omk===2&&o.tm<6.7){a.ph=3;a.gy=1400;a.vy=-190;a.vx=120;a.bn=0;omTo(o,'omx',2.5,4)}return o.omk===4&&o.tm<2.2}],['straps it on',o=>o.omk===3]],
  flop:[['warning',o=>o.omk===11&&o.tm<.25],['in the air',o=>o.omk===12&&o.vy>-100],['on his belly',o=>o.omk===13&&o.tm<.9],['getting up',o=>o.omk===13&&o.tm<.2]],
  throw:[['grabbing',o=>o.omk===1&&o.tm>.55],['holding',o=>o.omk===1&&o.tm<.2],['friend in the air',(o,f)=>f.omqp===2&&f.omqt>.2],['looking after him',(o,f)=>o.omk===4&&f.s!=='omq']]};
 for(const k in SC){const R={};let bad=0,n=0;
  for(const [nm,cond] of PARTS[k])for(const how of ['stun','kill','freeze','stun friend','kill friend']){if(how.includes('friend')&&k!=='throw')continue;const d=1+(n++%3),[o,f]=SC[k](d);
   const t=run(8,()=>cond(o,f)===true);if(t<0){R[nm+', '+how]='never came';bad=1;continue}
   const w=how.includes('friend')?f:o;if(how.startsWith('stun')){w.s='stagger';w.tm=1}else if(how.startsWith('kill')){w.hp=1;hurtFoe(w,9999,'H')}else o.ch=3;
   run(how==='freeze'?12:3,()=>how==='freeze'&&!busy(o)&&o.s==='idle');if(how==='freeze')run(1.2);const c=clean(o,f);if(c.length){R[nm+', '+how]=c;bad=1}}
  R.cases=n;rec(k+': stunned, killed or frozen in every part of it ('+n+' cases), nothing is left behind: no turned or hidden body, no lost guard, no shield in the air, no friend in a hand',!bad,R)}

 /* ===== 7: painting it rolls no dice and raises no error ===== */
 {const src=[...document.scripts].map(s=>s.textContent).sort((a,b)=>b.length-a.length)[0],bad=[];let n=0;
  /* every painter from its first line to the next line that begins at the margin: the marks (OMB, OMF), the shield's dr, and each pose line */
  const L=src.split('\n');for(let i=0;i<L.length;i++){let k=0;if(/^(OMB|OMF)\.(soldier|knight|brute)=/.test(L[i]))k=1;else if(/^ dr\(a\)\{const o=a\.o,v=GXKNI/.test(L[i]))k=1;else if(/q\.om&&\(?q\.ok===/.test(L[i]))k=2;if(!k)continue;
   let j=i;do{n++;if(/\brnd\(|Math\.random|klDust|zgSmash|spark\(|debris\(|sfx\(|sw3s\(/.test(L[j]))bad.push(L[j].slice(0,60));j++}while(k===1&&j<L.length&&/^[ \t]/.test(L[j]));i=j-1}
  rec('the painters of the three tricks (marks, shield, poses: '+n+' lines of code) call no dice and nothing that rolls them',n>=17&&!bad.length,{n,bad});
  let p=0,err='';const e0=window.__errs.length;
  try{for(const k in SC)for(const [nm,cond] of PARTS[k]){const [o,f]=SC[k](2);cam=clamp(o.x-300,0,WW-W);if(run(8,()=>cond(o,f)===true)<0)continue;for(let i=0;i<60;i++){draw();p++;if(i%6===5){step(DT);T+=1/30}}}
   for(const d of [2]){const [o]=SC.knight(d);run(9,()=>{const a=shield();if(a&&a.ph===2){a.ph=5}return o.s==='stagger'});for(let i=0;i<60;i++){draw();p++}o.hp=1;}
  }catch(e){err=String(e&&e.stack||e).slice(0,400)}
  rec('every part of every trick painted 60 times ('+p+' pictures): no error',p>=17*60&&!err&&window.__errs.length===e0,{p,err,errs:window.__errs.slice(e0,e0+3)})}

 /* ===== 8: 40 s with four of a kind: no error, nobody stuck ===== */
 for(const k of ['soldier','knight','brute']){const R={};let bad=0;
  for(const d of [1,2,3]){land(d);hero(800);const L=[];for(let i=0;i<4;i++)L.push(foe(k,560+i*90+(i>1?260:0)));if(k==='brute')for(let i=0;i<3;i++){const f=foe(['goblin','zombie','skeleton'][i],620+i*150);f.omc=99;L.push(f)}
   let tr=0,mx=0,mq=0,sh=0,joined=0,top=0;const e0=window.__errs.length,was=new Map(),tin=new Map();
   run(40,t=>{P.hurt=0;P.x=clamp(P.x,200,WW-200);for(const q of L){const s=OMS[q.s]?q.s:'';if(s&&!was.get(q)){tr++;if(q.omj)joined++}was.set(q,s);tin.set(q,s?(tin.get(q)||0)+DT:0);if(s==='omq')mq=Math.max(mq,tin.get(q));else mx=Math.max(mx,tin.get(q))}
    sh=Math.max(sh,eshots.filter(a=>a.kind==='omksh').length);top=Math.max(top,L.filter(q=>!q.omj&&(q.s==='omw'||q.s==='omx'||q.s==='omy')).length)});
   run(9,()=>!L.some(q=>busy(q)));const c=L.some(q=>OMS[q.s])?['still busy']:[];
   R[N[d]]=[tr,r2(mx),r2(mq),sh,joined,window.__errs.length-e0,c,hits.length,top];if(!(tr>0)||mx>7.5||mq>3.5||window.__errs.length>e0||c.length||top>(d>1?2:1))bad=1}
  rec(k+': 40 s with four of them at once on Normal, Hard and God: tricks come, one at a time (two on Hard and God), no error, nobody stays in a state (longest: see numbers)',!bad,R);out.data['four '+k]=R}

 /* ===== the rules by themselves ===== */
 {const [o]=SC.soldier(2);const a=foe('soldier',740),b=foe('soldier',690);a.omc=b.omc=99;a.tm=b.tm=9;let j=0,n=0;run(1,()=>{omCnt();n=Math.max(n,OMN);j=Math.max(j,enemies.filter(q=>q.omj&&q.s==='omw').length);return o.omk===2});run(6,()=>!enemies.some(q=>OMS[q.s]));
  rec('soldiers who stand near fall in, each a little later, and do not use up the one trick at a time; together they hurt a hero who stands still once',j===2&&n===1&&hits.length===1,{j,n,hits})}
 {const [o,f]=SC.throw(2);run(3,()=>f.omqp===2);const fr=f.omqd;const [o2,f2]=SC.throw(2);f2.t='archer';run(3,()=>f2.omqp===2);
  rec('a thrown friend hurts for .8 of his own blow, at most 9, and one without a blow of his own for 8',fr===Math.min(9,.8*EN.goblin.dmg)&&f2.omqd===8,{fr,ar:f2.omqd})}
 {const [o]=SC.throw(2);enemies[1].els=['swift'];let s=0;run(3,()=>{if(o.omk===1)s=1;return o.omk===11});rec('he does not pick up a strong enemy: alone he flops',!s&&o.omk===11,{s,k:o.omk})}
 {const [o]=SC.knight(2);run(4,()=>shield()&&shield().ph===0&&o.tm<6.8);const a=shield();P.x=a.x+a.f*30;P.f=-a.f;P.w=0;stats();let st=0;run(1.5,()=>{if(!st&&!P.act)D.e=.15;if(a.ph===3)st=1;return o.omk===3});keys();
  out.data['struck shield']=[st,o.omk,o.s];rec('struck by his blade the shield falls to the floor, the knight runs for it and straps it on (if this fails the attack key was not found: see notes)',st===1&&o.omk===3,{st,k:o.omk,s:o.s,ph:a.ph})}
 /* a whole drill against a guard that is not refilled: it must not break, and he is never stunned */
 {const R={};let bad=0;for(const d of [1,2,3]){land(d);hero(900);const o=foe('soldier',790);for(let i=1;i<4;i++){const q=foe('soldier',790-i*44);q.omc=99;q.tm=9}stats();P.hp=P.mh;P.st=P.ms;const s0=P.st;let st=0,j=0,low=s0;
   let t=0;while(t<6){P.hp=P.mh;K.f=1;P.f=-1;if(P.stun>0)st=1;j=Math.max(j,enemies.filter(q=>q.omj).length);low=Math.min(low,P.st);if(t>1&&!enemies.some(q=>OMS[q.s]))break;step(DT);T+=DT;t+=DT}keys();
   R[N[d]]=[j,r2(s0),r2(low),st,hits.length];if(j<3||st||!(low>0)||hits.length)bad=1}
  rec('four soldiers thrust at a held guard whose stamina is not refilled: it holds through the whole drill, the hero is never stunned',!bad,R);out.data['drill on a guard']=R}
 /* under a ledge the brute does neither: the friend or his belly would land on it */
 {const [o,f]=SC.throw(2);PL=[{x:500,y:G-110,w:500,dead:0,warn:0,x0:500}];let s=0;run(5,()=>{if(busy(o))s=1});const [o2]=SC.flop(2);PL=[{x:500,y:G-110,w:500,dead:0,warn:0,x0:500}];let s2=0;run(5,()=>{if(busy(o2))s2=1});PL=[];
  rec('with a ledge over his way the brute neither throws nor flops',!s&&!s2,{s,s2})}
 /* the shield comes home low when it has not hurt him, and he must jump again; near the edge it still waits before it turns */
 {const [o]=SC.knight(3);let t1=0,ylow=0,wait=0;run(9,()=>{const a=shield();if(a&&a.ph===0&&Math.abs(a.x-P.x)<64)jump();if(a&&a.ph===1)wait+=DT;if(a&&a.ph===2&&!ylow&&Math.abs(a.x-P.x)<40){ylow=r2(G-a.y)}return !a&&o.omk===3});
  rec('God: the shield that missed comes back at breast height (it hurts who does not jump again), and it stands '+OMKN.turn[3]+' s at the far end first',hits.length===1&&ylow>14&&ylow<46&&wait>=OMKN.turn[3]-.02,{hits,ylow,wait:r2(wait)})}
 rec('no page errors',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('test crashed',false,String(e&&e.stack||e).slice(0,500))}
finish()})();
