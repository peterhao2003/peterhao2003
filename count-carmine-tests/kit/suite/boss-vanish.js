/* how a beaten mini boss and the Count vanish, each in a way of their own (block rk; the owner, 2026-12-25: "can you also add custom disapear particles for each miniboss?").
   Each is killed by the rules with scenes on (the finisher plays), then the remains are watched to their end, the screen drawn every third tick so the painters run. Measured on the remains themselves:
   which sound plays, how many pieces are born, how they move (where they are compared with where they were born), in which order the body goes (the grains' own times), that the body's pixels go to nothing and
   that all of it is gone in time. Seven kinds that differ from each other in numbers, not in code text:
     Gorrak burns from the feet up, flames and soot rise     Velisca: stars fly up and hang as a constellation     the golem: stones drop and lie on the floor     Mortis: moths, from the edge inward, upward
     Sable: feathers sink to the floor, from one side across     the Champion: rags and leaves torn away to the right     the Count: bats, upward
   The build before (live140) crumbles all of them to the same ash: it fails the first check and each "of its own" check */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const DT=1/120,r2=x=>Math.round(x*100)/100;
 const NEW=typeof rkSet==='function'&&typeof rkStep==='function'&&typeof RK==='object'&&!!RK.warlord;
 rec('this build has the seven ways to vanish (RK, rkSet, rkStep)',NEW,'none: the build before the update');
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const TPS=['warlord','archmage','golem','necro','duelist','champion','count'];
 let draws=0;const tick=()=>{step(DT);if(++draws%3===0){T+=DT*3;draw()}};
 const snd=[];const SF=sfx;window.sfx=function(n){snd.push(n);return SF.apply(this,arguments)};
 const opq=cv=>{const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>48)n++;return n};
 const corr=(a,b)=>{const n=a.length,ma=a.reduce((s,x)=>s+x,0)/n,mb=b.reduce((s,x)=>s+x,0)/n;let p=0,qa=0,qb=0;for(let i=0;i<n;i++){p+=(a[i]-ma)*(b[i]-mb);qa+=(a[i]-ma)**2;qb+=(b[i]-mb)**2}return qa&&qb?p/Math.sqrt(qa*qb):0};
 /* the death of tp, to the end of its finisher; returns the remains */
 const die=tp=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;keys();scErr='';let o;
  if(tp==='count'){setupStage(NS,routeOpts(NS)[0]);cut=null;let n=0;while(B&&B.s==='intro'&&n++<900)step(DT);B.x=500;B.y=G-34;B.base=G-34;B.s='idle';B.guard=0;o=B}
  else{const s=+Object.keys(MINI).find(k=>MINI[k]===tp);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0}
  eshots=[];zones=[];P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;P.w=0;stats();P.hp=P.mh;snd.length=0;
  o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');const had=!!SCN;let t=0;const rm=()=>tp==='count'?(B&&B.rm)||null:(typeof rms!=='undefined'&&rms[0])||null;
  while(SCN&&t<14){tick();t+=DT}window.__noCamp=1;let w=0;while(!rm()&&w<1&&mode==='play'){tick();w+=DT}return{o,R:rm(),had,scene:r2(t)}};
 const RES={};
 for(const tp of TPS){const {o,R,had,scene}=die(tp),nm=tp==='count'?'the Count':EN[tp].nm,K=NEW?RK[tp]:null;
  if(!R||!R.gr){rec(nm+': the finisher leaves remains',false,{had,scene,mode});continue}
  const b0=opq(R.cv),gr=R.gr.map(q=>({x:q.x,y:q.y,t:q.t})),seen=new Map(),fy=R.fy===undefined?G:R.fy,bx=R.bx||[R.x,R.y,R.w,R.h];let tt=0,gone=-1,peak=0,bHalf=-1,bEnd=-1,won=-1,bStill=-1,lastBorn=0;const curve=[];const nS0=snd.length;
  const alive=()=>tp==='count'?B&&B.rm===R:rms.includes(R);
  while(tt<12&&gone<0){if(alive()){for(const a of R.ash)if(!seen.has(a))(lastBorn=R.t,seen).set(a,{x0:a.x,y0:a.y,t0:tt,x:a.x,y:a.y,k:a.k||0,keys:Object.keys(a).sort().join()});else{const s=seen.get(a);s.x=a.x;s.y=a.y;s.t1=tt}
    peak=Math.max(peak,R.ash.length);if(bStill<0&&R.t>=R.d*RM.still*.9)bStill=opq(R.cv);if(bHalf<0&&R.t>=R.d*.45)bHalf=opq(R.cv);if(curve.length<10&&R.t>=R.d*(curve.length+1)/10)curve.push(Math.round(opq(R.cv)/b0*100));if(bEnd<0&&R.i>=R.gr.length)bEnd=opq(R.cv)}else gone=tt;
   if(tp==='count'&&mode==='win'&&won<0){won=tt;if(gone<0)gone=tt}tick();tt+=DT}
  const P_=[...seen.values()],n=P_.length,mean=f=>n?P_.reduce((s,p)=>s+f(p),0)/n:0,share=f=>n?P_.filter(f).length/n:0;
  const cx=bx[0]+bx[2]/2,cyb=bx[1]+bx[3]/2,gx=gr.map(q=>q.x),gy=gr.map(q=>q.y),gt=gr.map(q=>q.t),gxm=(Math.min(...gx)+Math.max(...gx))/2,gym=(Math.min(...gy)+Math.max(...gy))/2,gd=gr.map(q=>Math.hypot((q.x-gxm)/(Math.max(...gx)-Math.min(...gx)||1),(q.y-gym)/(Math.max(...gy)-Math.min(...gy)||1)));
  const r={curve,lastBorn:r2(lastBorn/R.d),bStill,kind:R.k||'',born:n,want:K?K.n:0,peak,b0,bHalf,bEnd,gone:r2(gone),d:R.d,up:r2(mean(p=>p.y0-p.y)),right:r2(mean(p=>p.x-p.x0)),spread:r2(mean(p=>Math.abs(p.x-p.x0))),onFloor:r2(share(p=>Math.abs(p.y-fy)<8)),stars:P_.filter(p=>p.k===1).length,
   cTy:r2(corr(gt,gy)),cTx:r2(corr(gt,gx)),cTd:r2(corr(gt,gd)),keys:[...new Set(P_.map(p=>p.keys))].join(' | '),snd:K?snd.slice(nS0).filter(s=>s===K.snd).length+snd.slice(0,nS0).filter(s=>s===K.snd).length:0,old:snd.filter(s=>s==='rm_crumble').length,mode,won:r2(won),err:scErr};RES[tp]=r;
  rec(nm+': the finisher plays ('+scene+' s) and leaves remains of its kind ('+tp+'), a body of '+b0+' pixels',had&&NEW&&r.kind===tp&&b0>=150&&!scErr,r);
  rec(nm+': its own sound ('+(K?K.snd:'?')+') plays exactly once, and not the old crumbling',NEW&&r.snd===1&&r.old===0,{snd:r.snd,old:r.old});
  rec(nm+': about as many pieces are born as its kind asks for ('+n+' of '+r.want+': 65% to 135%), never more than that at once',NEW&&n>=r.want*.65&&n<=r.want*1.35&&peak<=r.want*1.35,{n,want:r.want,peak});
  rec(nm+': the body lies whole at first ('+Math.round(bStill/b0*100)+'% of it just before the first grain goes), goes bit by bit (45% of the way through between 8% and 97% is left: '+Math.round(bHalf/b0*100)+'%) and nothing of it is left when the last grain has gone',bStill>=b0*.97&&bHalf>b0*.08&&bHalf<b0*.97&&bEnd>=0&&bEnd<=b0*.01,{b0,bStill,bHalf,bEnd,curve});
  rec(nm+(tp==='count'?': the victory screen comes '+r2(won)+' s after the scene (within 8 s), play goes on to it without an error':': all of it is gone '+r.gone+' s after the scene (after the body\'s '+R.d+' s, within 8 s), and play goes on'),tp==='count'?won>0&&won<=8&&mode==='win':gone>=R.d-.05&&gone<=8&&rms.length===0&&mode==='play',{gone:r.gone,won:r.won,mode,left:typeof rms!=='undefined'?rms.length:-1})}
 out.data.res=RES;
 /* ---- each in a way of its own: the numbers of one kind must not fit another ---- */
 if(NEW&&TPS.every(k=>RES[k])){const R=RES;
  rec('Gorrak burns from the feet up (the lower a grain, the sooner it goes: correlation of time and height '+R.warlord.cTy+' < -0.5) and his flames and soot rise ('+R.warlord.up+' px up on average)',R.warlord.cTy<-.5&&R.warlord.up>8,R.warlord);
  rec('Velisca: at least 10 stars fly up to their places in the sky ('+R.archmage.stars+' of them; all her pieces rise '+R.archmage.up+' px on average) and she goes from the feet up ('+R.archmage.cTy+')',R.archmage.stars>=10&&R.archmage.stars<=16&&R.archmage.up>15&&R.archmage.cTy<-.5,R.archmage);
  rec('the golem falls to pieces from the top down (correlation '+R.golem.cTy+' > 0.5); his stones drop ('+(-R.golem.up)+' px down on average) and most end lying on the floor ('+Math.round(R.golem.onFloor*100)+'%)',R.golem.cTy>.5&&R.golem.up<-8&&R.golem.onFloor>.6,R.golem);
  rec('Mortis goes from the edge inward (the farther from his middle, the sooner: '+R.necro.cTd+' < -0.4) and his moths fly up ('+R.necro.up+' px) and apart ('+R.necro.spread+' px sideways)',R.necro.cTd<-.4&&R.necro.up>15&&R.necro.spread>8,R.necro);
  rec('Sable is cut loose from one side to the other (correlation of time and side '+R.duelist.cTx+' > 0.4); her feathers sink ('+(-R.duelist.up)+' px down) and do not shoot away',R.duelist.cTx>.4&&R.duelist.up<0&&Math.abs(R.duelist.right)<60,R.duelist);
  rec('the Champion is torn away by the wind: from one side to the other ('+R.champion.cTx+' > 0.5), and his rags and leaves fly far to the right ('+R.champion.right+' px on average, more than 80)',R.champion.cTx>.5&&R.champion.right>80,R.champion);
  rec('the Count goes from the edge inward ('+R.count.cTd+' < -0.4) into bats that fly up ('+R.count.up+' px)',R.count.cTd<-.4&&R.count.up>15,R.count);
  const sig=TPS.map(k=>R[k].keys),snds=new Set(TPS.map(k=>RK[k].snd)),hot=new Set(TPS.map(k=>RK[k].hot.join()));
  rec('seven kinds: seven different sounds, seven different glows at the edge that eats the body, and no kind\'s pieces only rise slowly as the old ash did (each rises more than 8 px, or sinks more than 4, or flies sideways)',snds.size===7&&hot.size===7&&TPS.every(k=>R[k].up>8||R[k].up<-4||Math.abs(R[k].right)>40),{sig})}
 rec('no error in the page or in a scene',!(window.__errs||[]).length&&!(typeof scErr==='string'&&scErr),(window.__errs||[]).slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
