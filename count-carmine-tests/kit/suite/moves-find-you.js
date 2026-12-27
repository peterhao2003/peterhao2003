/* the foes', mini bosses' and the Count's moves are aimed at where the hero is going (the owner: "rework some mini boss, boss, regular enemy moves to be more effective at killing"; docs/game-notes.md, "Moves that find you").
   What must stay true: they find a hero who runs, their warnings are as long as before, nobody turns in the last tenth of a second, a block at the right moment still stops every blue blow,
   the second halves of a move come only after a miss and with a warning of their own, and on Easy there are none of these extras.
   The hero here is untouched by luck: rnd stands at .5 wherever a number is compared */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{const MK0=mk;mk=(...a)=>{const o=MK0(...a);o.omc=1e9;return o};   /* only the plain blows are counted here: their own tricks (block om) have tests of their own */
window.__noCamp=1;const DT=1/120,near=(a,b,e)=>Math.abs(a-b)<=(e||.01),r1=x=>Math.round(x*10)/10;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null;keys()};
 const hero=x=>{P.bo={};stats();P.mh=P.hp=9000;P.st=P.ms=9000;P.stun=0;P.hurt=0;P.dash=0;P.x=x;P.y=G;P.on=true;P.vy=0;P.ivx=0;P.f=1;P.act=null;KLV=0;KLJ=0};
 const land=d=>{fresh(d);setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];hero(400)};
 const miniI=(s,d)=>{fresh(d);setupStage(s);cut=null;zones=[];eshots=[];hero(400);const m=enemies.find(e=>e.mini);enemies=[m];m.hp=m.mh=1e6;m.s='idle';m.tm=9;return m};
 const castle=(d,ph)=>{fresh(d);setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];hero(400);B.s='idle';B.t=9;B.ph=ph||1;B.guard=0;B.hp=B.mh=1e6;B.x=650;B.y=B.base=G-34};
 let hits=[];const HP0=hurtP;window.hurtP=function(a,b,c){if(a>0){hits.push([r1(T),a])}return HP0.apply(this,arguments)};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){P.hp=P.mh=9000;P.st=P.ms;if(each&&each(t)===true)break;step(DT);T+=DT;t+=DT}return t};

 /* ===== 1. where he will be ===== */
 {land(2);P.x=300;run(.6,()=>{K.d=1});const x0=P.x,L=klLead(.45);run(.45,()=>{K.d=1});const e1=P.x-L.x;keys();
  land(2);P.x=300;run(.8);const L0=klLead(.5);
  land(2);P.x=300;run(.5,()=>{K.d=1});D.w=.1;run(.1,()=>{K.d=1});const J=klLead(1);let xl=0;run(1.2,()=>{K.d=1;if(P.on&&!xl){xl=P.x;return true}});keys();
  rec('klLead: a hero who runs is found .45 s ahead to within 14 units (off by '+r1(e1)+'), one who stands is not moved, one in the air is seen to land ahead',Math.abs(e1)<14&&near(L0.x,300,2)&&J.on&&J.y===G&&J.x>P.x-160&&xl>0,{e1,L0,J,xl});
  land(0);P.x=300;run(.6,()=>{K.d=1});const LE=klLead(.45).x-P.x;land(3);P.x=300;run(.6,()=>{K.d=1});const LG=klLead(.45).x-P.x;keys();
  rec('Easy reads half of his run, God all of it ('+r1(LE)+' and '+r1(LG)+' units)',near(LE/LG,.5,.06),{LE,LG})}

 /* ===== 2. the foes find a hero who walks past them, and warn as long as before ===== */
 const walkFoe=(t,d,n)=>{let uses=0,hit=0,early=[],turn=0;for(let k=0;k<n;k++){land(d);const o=mk(t,k%2?700:100,FLY[t]?G-60:G,{});enemies=[o];o.hp=o.mh=1e6;P.x=k%2?560:240;let was=o.s,tw=0,h0=0,dir=k%2?1:-1,f0=0,inW=false;
   let tt=0;const Q=RNG(911+k*7+t.length);run(9,()=>{tt-=DT;if(tt<=0){tt=.8+Q()*1.4;dir=Q()<.5?-1:1}if(P.x>WW-70)dir=-1;if(P.x<70)dir=1;K.a=dir<0?1:0;K.d=dir>0?1:0;
    if(o.s==='wind'&&was!=='wind'){tw=T;h0=hits.length;inW=true;o.gxw0=o.tm}
    if(inW&&o.s==='wind'){if(o.tm>=.09)f0=0;else if(!f0)f0=o.f;else if(o.f!==f0)turn++}
    if(inW&&o.s!=='wind'&&o.s!=='lunge'&&was!==o.s||inW&&o.s==='idle'){uses++;if(hits.length>h0){hit++;const lead=hits[h0][0];}inW=false;f0=0}
    was=o.s});keys()}return{uses,hit,turn}};
 {const R={},bad=[];let nU=0,nH=0;for(const t of ['zombie','goblin','soldier','knight','skeleton','rogue','brute']){const q=walkFoe(t,2,14);R[t]=q.hit+'/'+q.uses;nU+=q.uses;nH+=q.hit;if(q.uses<12||q.hit/q.uses<(t==='brute'?.13:.2))bad.push(t+' '+q.hit+'/'+q.uses);if(q.turn)bad.push(t+' turned late '+q.turn)}R.all=nH+'/'+nU;out.data.walk=R;
  rec('Hard, a hero who only runs up and down: the foes with a weapon in their hand hit him with nearly half of their blows or more, each kind with at least a fifth, the slow brute an eighth (before: 0 to 11%), and none turns in the last .09 s of its warning',!bad.length&&nH/nU>.45,{bad,R})}
 {const bad=[],R={};for(const t of ['zombie','goblin','soldier','knight','skeleton','rogue','brute'])for(const d of [0,3]){land(d);const e=EN[t],o=mk(t,470,G,{});enemies=[o];o.hp=o.mh=1e6;o.tm=0;P.x=430;let t0=-1,t1=-1;hits=[];
   run(4,()=>{if(t0<0&&o.s==='wind')t0=T;if(t0>=0&&hits.length){t1=T;return true}});const w=t1-t0;R[t+d]=r1(w*10)/10;if(t0<0||t1<0||w<e.wt-.02||w>e.wt+.1)bad.push(t+' d'+d+' '+w.toFixed(2)+' of '+e.wt)}out.data.warn=R;
  rec('the warnings are as long as before: from the first sign of a blow to the blow itself, against a hero who stands beside the foe, passes the time EN gives it, on Easy and on God',!bad.length,{bad,R})}

 /* ===== 3. at most so many go for him at once ===== */
 {const mx=[];for(const d of [0,2,3]){land(d);for(let i=0;i<7;i++){const o=mk('goblin',220+i*60,G,{});o.hp=o.mh=1e6;enemies.push(o)}let m=0;run(8,()=>{m=Math.max(m,enemies.filter(o=>o.s==='wind'||o.s==='lunge').length)});mx.push(m)}
  rec('seven goblins round him: no more than '+KLT[0]+' of them strike at once on Easy, '+KLT[2]+' on Hard, '+KLT[3]+' on God (seen '+mx.join(', ')+')',mx[0]<=KLT[0]&&mx[1]<=KLT[2]&&mx[2]<=KLT[3]&&mx[2]>1,mx)}

 /* ===== 4. the mini bosses: second halves ===== */
 const SEC=['cleave2','charge2','dash2','downcut','snap','flick'];
 rec('the second halves are moves with a warning of their own of at least .3 s, and no mini boss picks one by itself',SEC.every(k=>MV[k]&&MV[k].wt>=.3&&MV[k].tel==='w'&&MV[k].go)&&Object.values(MB).every(b=>!b.mv.some(k=>SEC.includes(k))),SEC.map(k=>[k,MV[k]&&MV[k].wt]));
 const play=(s,d,id,px,ph,each,sec)=>{const m=miniI(s,d);m.ph=ph||1;m.x=600;P.x=px;m.f=-1;hits=[];const seq=[];let was=null;maSee(m,.001);maStart(m,id);const on=m.mv;run(sec||4,t=>{if(m.s==='wind'&&m.mv!==was){was=m.mv;seq.push(Object.keys(MV).find(k=>MV[k]===m.mv))}m.bwl=9;if(each)each(t,m);if(seq.length&&m.s==='idle')return true});keys();return{m,seq,hits:hits.length}};
 {const away=(t,m)=>{K.a=1;K.d=0},Q={};
  Q.cleave=play(4,2,'cleave',330,1);Q.cleaveE=play(4,0,'cleave',330,1);Q.cleaveHit=play(4,2,'cleave',560,1);Q.dash=play(18,2,'dash',400,1,t=>{if(t>.35&&t<.4&&P.on)D.w=.1});Q.charge1=play(4,2,'charge',400,1,t=>{if(t>.45&&P.on&&t<1)D.w=.1});Q.charge2=play(4,2,'charge',400,2,t=>{if(t>.45&&P.on&&t<1)D.w=.1});Q.upcut=play(4,2,'upcut',560,1);Q.upcutE=play(4,0,'upcut',560,1);
  const s=k=>Q[k].seq.join('+');out.data.halves=Object.fromEntries(Object.keys(Q).map(k=>[k,s(k)+' hits '+Q[k].hits]));
  rec('a cleave that misses comes round again, one that hits does not; a dash and an enraged charge that miss come back; after the rising cut the same blade comes down; on Easy none of this',s('cleave')==='cleave+cleave2'&&s('cleaveE')==='cleave'&&s('cleaveHit')==='cleave'&&Q.cleaveHit.hits===1&&s('dash')==='dash+dash2'&&s('charge1')==='charge'&&s('charge2')==='charge+charge2'&&s('upcut')==='upcut+downcut'&&s('upcutE')==='upcut',out.data.halves)}
 /* the blow falls when the warning ends, and he has come nearer by then */
 {const m=miniI(4,2);m.x=600;P.x=420;m.f=-1;hits=[];maSee(m,.001);maStart(m,'cleave');let tE=-1,tH=-1,x1=0;const t0=T;run(2,()=>{if(tE<0&&(m.s!=='wind'||m.tm<=DT*.5)){tE=T-t0;x1=m.x}if(tH<0&&hits.length){tH=T-t0;return true}});
  rec('the Warlord steps into his cleave in the last '+KLSTR+' s of the warning (from 600 to '+r1(x1)+') and it falls when the warning ends ('+r1(tE*100)/100+' s, the hit at '+r1(tH*100)/100+' s)',x1<560&&x1>480&&tH>0&&Math.abs(tH-tE)<.03&&near(tE,MV.cleave.wt,.03),{x1,tE,tH})}
 /* a block at the right moment stops the blue ones */
 {const bad=[],BL=[[4,'cleave',470],[12,'smash',470],[18,'combo',520],[18,'dash',400],[21,'bash',420],[21,'combo',520],[4,'charge',380],[18,'vanish',420]];for(const d of [1,3])for(const [s,id,px] of BL){const q=play(s,d,id,px,2,(t,m)=>{P.f=m.x>P.x?1:-1;K.f=1;P.st=P.ms;if(gs.wv)0;});if(q.hits)bad.push('d'+d+' '+id+' '+q.hits)}
  rec('a hero who holds his guard toward them takes nothing from cleave, smash, combo, dash, bash, charge and the blow out of the mist, on Normal and on God',!bad.length,bad)}
 /* the golem's boulder breaks in two, the smash and the leaps run out along the floor; a jump clears them */
 {let m=miniI(12,2);m.x=600;P.x=340;maSee(m,.001);maStart(m,'boulder');let n=0;run(3.4,()=>{n=Math.max(n,eshots.filter(a=>a.kind==='rock').length);if(eshots.some(a=>a.kind!=='rock'))P.x=60;m.bwl=9});
  m=miniI(12,0);m.x=600;P.x=340;maSee(m,.001);maStart(m,'boulder');let n0=0;run(3.4,()=>{n0=Math.max(n0,eshots.filter(a=>a.kind==='rock').length);if(eshots.some(a=>a.kind!=='rock'))P.x=60;m.bwl=9});
  m=miniI(12,2);m.x=600;P.x=330;maSee(m,.001);maStart(m,'smash');let wv1=0;hits=[];run(2.6,()=>{m.bwl=9;const w=eshots.find(a=>a.kind==='wave');if(w){wv1=1;if(Math.abs(w.x-P.x)<70&&P.on)D.w=.1}});
  rec('the boulder breaks into two stones that roll on (none on Easy), the smash sends one wave forward, and a jump clears it',n===2&&n0===0&&wv1===1&&hits.length===0,{n,n0,wv1,hits:hits.length})}
 /* stars that burst fall down as shards: between two of them it is safe */
 {const m=miniI(8,2);m.x=620;P.x=400;maSee(m,.001);maStart(m,'stars');let xs=[],n=0;run(3,()=>{if(!xs.length&&m.gxs)xs=m.gxs.map(z=>z.x).sort((a,b)=>a-b);n=Math.max(n,eshots.filter(a=>a.kind==='drop').length);if(xs.length>1&&!m.gxmid){m.gxmid=1;P.x=(xs[0]+xs[1])/2;hits=[]}P.y=G;P.vy=0;P.on=true});
  rec('the stars that burst fall as shards ('+xs.length+' stars, '+n+' shards at once), and half way between two of them nothing hits a hero on the floor',xs.length>1&&n>0&&hits.length===0,{xs,n,hits})}

 /* ===== 5. Count Carmine ===== */
 const thrust=(d,ph,px,each)=>{castle(d,ph);B.x=620;P.x=px;B.f=-1;B.combo=0;B.wz=0;B.last='thrust';hits=[];wind();const w0=B.t,t0=T;let tH=-1,xs=0,st=0;run(3,t=>{if(each)each(t);if(B.s==='strike'&&!xs)xs=B.x;if(B.s==='stagger')st=1;if(tH<0&&hits.length)tH=T-t0;if(B.s==='recover'||st)return true});keys();return{w0,tH,xs,x:B.x,st,n:hits.length}};
 {const a=thrust(2,1,430),b=thrust(2,1,430,()=>{K.a=1}),c=thrust(0,1,330),e=thrust(3,3,300,()=>{K.a=1});out.data.thrust={a,b,c,e};
  rec('his thrust steps after you while he winds up and lunges as far as you are: 190 units away it hits ('+r1(a.tH)+' s, not before the warning of '+r1(a.w0)+' s is over)',a.n===1&&a.tH>=a.w0-.02&&a.tH<=a.w0+.14&&a.xs<620,a)}
 {let bad=[];for(const d of [0,1,2,3])for(const ph of [1,2,3]){const q=thrust(d,ph,520,()=>{P.f=1;if(B.s==='wind'&&B.t<=.06){if(!K.f)D.f=.15;K.f=1}});if(!q.st||q.n)bad.push([d,ph,q])}
  rec('parried in the last moment of its warning it stuns him, in every phase and on every difficulty',!bad.length,bad.slice(0,3))}
 {castle(2,2);B.x=620;P.x=400;run(.6,()=>{K.d=1;B.x=620});const x0=P.x;bossStart('tp',P.x-B.x);let bx=0;run(1,()=>{K.d=1;if(B.s==='wind'&&!bx){bx=B.x-P.x;return true}});keys();
  rec('Blink Strike: he comes out in the way of a hero who runs ('+r1(bx)+' units ahead of him), not where he came from',bx>40&&bx<140,{bx})}
 {castle(2,1);B.x=620;P.x=420;bossStart('smash',P.x-B.x);let n=0;run(2.4,()=>{n=Math.max(n,eshots.filter(a=>a.kind==='wave').length)});castle(0,1);B.x=620;P.x=420;bossStart('smash',P.x-B.x);let n0=0;run(2.4,()=>{n0=Math.max(n0,eshots.filter(a=>a.kind==='wave').length)});
  rec('his Jump Smash sends two waves out in the first phase too, but not on Easy',n===2&&n0===0,{n,n0})}
 }catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
