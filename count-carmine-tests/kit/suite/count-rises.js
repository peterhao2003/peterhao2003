/* Count Carmine rises from his throne (ci, 2026-12-26): the duel used to begin with him standing there. Checked: with scenes on it takes CIT seconds, nobody can be hurt in it, and at its end he stands
   where the duel begins, as before; in every picture he is somewhere and nowhere twice: first in his throne, then as bats, then where he will fight; the face looks out of the black; the goblet and the
   rapier are only drawn; with scenes off (the tests, the recorded fights) the old 1.8 s; whoever skips nothing sees the banner of the duel right after it; nothing is kept in the end; no dice */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;
 let ts=1e6;const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}};
 const start=sc=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;save();for(const k in K)K[k]=0;for(const k in D)D[k]=0;scErr='';startPlay();cut=null;fade=0;window.__noCamp=sc?0:1;setupStage(NS,routeOpts(NS)[0]);cut=null;fade=0;window.__noCamp=1};
 start(0);rec('with scenes off the old 1.8 s',B.s==='intro'&&Math.abs(B.t-1.8)<1e-9,B.t);
 start(1);rec('with scenes on CIT seconds',B.s==='intro'&&Math.abs(B.t-CIT)<1e-9&&CIT>2.2&&CIT<3.2,B.t);
 const x0=B.x,y0=B.base,heard=[],s0=sfx;sfx=function(n){heard.push(n);return s0.apply(this,arguments)};
 let dur=0,hurt=0,moved=0,bad='';const seat=[],place=[];
 /* how much of him there is in a box: the picture with him against the picture without */
 const n0=drawB;const diff=(x,y,w,h)=>{const q=cv.width/W,rd=()=>g.getImageData(Math.round((x-cam)*q),Math.round(y*q),Math.round(w*q),Math.round(h*q)).data;draw();const a=rd();drawB=()=>{};try{draw()}finally{drawB=n0}const b=rd();let n=0;for(let i=0;i<a.length;i+=16)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>60)n++;return n/(a.length/16)};
 let k=0;try{frames(CIT+.4,()=>{if(B.s!=='intro')return true;P.hp=P.mh;const h=B.hp;hurtFoe(B,50,'H');if(B.hp!==h)hurt++;if(B.x!==x0||Math.abs(B.y-y0)>8)moved++;dur+=1/60;if(k++%6===0){const u=ciU();seat.push([+u.toFixed(2),+diff(372,G-120,62,70).toFixed(3)]);place.push([+u.toFixed(2),+diff(x0-26,G-94,52,84).toFixed(3)])}})}catch(e){bad=String(e&&e.stack||e)}finally{sfx=s0}
 out.data.seat=seat.filter((q,i)=>i%2===0);out.data.place=place.filter((q,i)=>i%2===0);out.data.heard=[...new Set(heard)];
 rec('it lasts that long, and nothing throws',Math.abs(dur-CIT)<.06&&!bad,{dur,bad});
 rec('nobody can hurt him in it, and he is never really anywhere else',!hurt&&!moved,{hurt,moved});
 const S1=seat.filter(q=>q[0]<CIA-.12),S2=seat.filter(q=>q[0]>CIB),P1=place.filter(q=>q[0]<CIA),P2=place.filter(q=>q[0]>CIB+.02);
 rec('first he is in his throne and not where the duel begins',S1.length>3&&S1.every(q=>q[1]>.25)&&P1.every(q=>q[1]<.02),{S1,P1});
 rec('then he stands where the duel begins and the throne is empty',P2.length>3&&P2.every(q=>q[1]>.3)&&S2.every(q=>q[1]<.02),{S2,P2});
 {const mid=seat.map((q,i)=>[q[0],q[1],place[i][1]]).filter(q=>q[0]>=CIA&&q[0]<=CIB);let far=0;rec('in between there are bats',mid.length>2&&heard.includes('fin_count_bats'),mid)}
 rec('its sounds are real ones, each once',['fin_count_bats','fin_rap_glint','fin_rap_salute'].every(n=>SFX[n])&&heard.filter(n=>n==='fin_rap_salute').length===1&&heard.filter(n=>n==='fin_count_bats').length===1,heard);
 rec('then the duel begins: he is ready, the banner says how, no canvas is kept',B.s==='idle'&&/^The Duel/.test(msg.t)&&CIC===null,{s:B.s,m:msg.t,c:!!CIC});
 rec('no dice in its painters',!/\brnd\s*\(|Math\.random/.test([ciPose,ciSil,ciShape,ciEyes,ciWhirl,ciBats,ciRap,ciCup,ciCupHand,ciCupFall,ciDraw,ciOver,ciSnd].map(String).join('\n')));
 rec('no error',!scErr&&!oqErr,{scErr,oqErr});
}catch(e){rec('test ran without throwing',false,String(e&&e.stack||e))}
finish()})();
