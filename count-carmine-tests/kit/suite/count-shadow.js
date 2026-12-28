/* The owner (2026-12-28): "can you make it so that all apearences of count in outside the game, like the outside game padge on github and the menu only have a shodow with glowing red eyes". Whoever has not
   stood before him must not know his face. Checked: on the title page and on every page of the menu none of the painters of his real look is asked; what stands behind the castle is one dark shape in which only
   two red eyes are bright; they are shut while he rises and open when he is up; his bats are dark too; the Vampire race shows no face until it is won.
   Then (same day): "only make a shadow on phase one", and to my question "one and 3": so he is one in the first phase of the fight too (the throne included), the black runs off him when the second begins, and
   from then on, in every finishing move and in the third he is himself. His blade, its reach and all rules are the same with and without the shadow. And two things that came with it: every tilted button of
   the start menu lies on a layer of its own (tilt and soft shadow together made some graphics chips lose its words) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);let ts=1e6;const frames=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
 toTitle();frames(10);
 /* 1. nobody asks for his real look */
 const NM=['drawB','cnHead','cnCollar','cnRuby','cnCoat','cnCloak','cnDrape','cnFlap','cnLin','cnArm','cnHand','cnGrip','cnLeg','cnLegH','mcWings'].filter(n=>typeof window[n]==='function'),old={},calls={};
 for(const n of NM){old[n]=window[n];window[n]=function(){calls[n]=(calls[n]||0)+1;return old[n].apply(this,arguments)}}
 try{let k=0;for(let t=0;t<TLCY;t+=.25){TLS.t=t;TLS.T0=-1;TLS.vT=-9;ts+=1000/60;frame(ts);k++}out.data.title=k;rec('the title page never asks for his real look, in '+k+' pictures of the whole loop',!Object.keys(calls).length&&k>200&&NM.length>=14,{calls,n:NM.length});
  for(const v of ['saves','diff','how','menu']){TS.view=v;TLS.t=7*TLD+4.3;TLS.snK='';frames(2)}for(const n in calls)delete calls[n];openMenu();const tabs=[...document.querySelectorAll('#menu [id^=tb-]')].map(b=>b.id.slice(3));for(const b of tabs){$('tb-'+b).click();frames(1)}
  rec('nor does any panel of the start menu or any page of the camp ('+tabs.length+' tabs)',!Object.keys(calls).length&&tabs.length>=6,{calls,tabs})}
 finally{for(const n of NM)window[n]=old[n]}
 closeMenu();TS.view='menu';frames(2);
 /* 2. one dark shape, two red eyes. His layer alone, read dot by dot */
 tlBuild();const L=TLS.L,q=L.q,look=u=>{TLS.vT=-9;TLS.vK='';let E=[];const e0=eyeFire;eyeFire=function(x,y){const m=g.getTransform();E.push([m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]);return e0.apply(this,arguments)};g=cv.getContext('2d',{willReadFrequently:true});g.setTransform(S,0,0,S,0,0);try{tlVis(tlWho(7*TLD+u),7*TLD+u,1)}finally{eyeFire=e0}
  const w=L.c.width,h=L.c.height,d=L.c.getContext('2d').getImageData(0,0,w,h).data;let n=0,far=0,farBright=0,pale=0,red=0;for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const i=(y*w+x)*4;if(d[i+3]<200)continue;n++;const r=d[i],b=d[i+1],c=d[i+2],m=Math.max(r,b,c),near=E.some(p=>Math.hypot(p[0]-x,p[1]-y)<62*q);if(!near){far++;if(m>120)farBright++}if(r>150&&b>140&&c>130&&!near)pale++;if(r>200&&b<120)red++}
  return{n,far,farBright,pale,red,eyes:E.map(p=>Array.from(d.slice((Math.round(p[1])*w+Math.round(p[0]))*4,(Math.round(p[1])*w+Math.round(p[0]))*4+4)))}};
 const up=look(4.3);out.data.up=up;rec('behind his castle stands one dark shape: away from the eyes not one dot in a hundred is bright, no skin, no white, no gold',up.n>4000&&up.far>2000&&up.farBright<=up.far*.01&&up.pale===0,up);
 rec('two eyes glow in it, red with a white heart',up.eyes.length===2&&up.eyes.every(e=>e[3]>240&&e[0]>230&&e[0]+e[1]+e[2]>330)&&up.red>40,up);
 {const lo=[1.4,1.9,2.4].map(look),bad=lo.filter(o=>o.farBright+o.red>0||(o.n>0&&o.n<50));out.data.rising=lo.map(o=>[o.n,o.red]);rec('while he rises the eyes are shut: nothing but the dark shape',!bad.length&&lo[2].n>1500&&lo[2].n<up.n*1.2,out.data.rising)}
 {const w=[];for(let u=2.95;u<6;u+=.05)w.push(look(u).red>20?1:0);const shut=w.filter(v=>!v).length;out.data.open=w.join('');rec('up there they stay open, but for one short blink',w[0]===1&&w[w.length-1]===1&&shut>=1&&shut<=6,out.data.open)}
 /* 3. his bats */
 {const c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(2,0,0,2,0,0);let n=0,pale=0,red=0,cr=0;for(const u of [3.4,4.3,5.2]){onto(x,()=>tlBats(tlWho(7*TLD+u),7*TLD+u))}const d=x.getImageData(0,0,c.width,c.height).data;for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;n++;if(d[i]>150&&d[i+1]>140)pale++;if(d[i]>150&&d[i+1]<90)red++}out.data.bats={n,pale,red};rec('his bats are dark shapes too, with a red spark for each eye',n>1500&&pale===0&&red>10&&red<n*.12,out.data.bats)}
 /* 4. the Vampire race */
 {openMenu();$('tb-race').click();frames(1);const pic=()=>{const c=[...document.querySelectorAll('#rcl .card')].find(e=>/Vampire/.test(e.textContent)),i=c&&c.querySelector('img');return{src:i?i.src:'',t:c?c.textContent:''}},a=pic(),face=icon('race','vampire');SAVE.races.push('vampire');render();const b=pic();out.data.race=[a.src.length,b.src.length,a.src===face,b.src===face];
  rec('the Vampire race: no face while it is locked, the face when it is won',a.src.length>1000&&/Locked/.test(a.t)&&a.src!==face&&b.src===face&&!/Locked/.test(b.t),out.data.race);SAVE.races=SAVE.races.filter(k=>k!=='vampire');closeMenu();frames(2)}
 /* 5. the words on the start menu's buttons */
 {const B2=[...document.querySelectorAll('#tmain>button')],bad=B2.filter(b=>{const s=getComputedStyle(b);return s.transform!=='none'&&s.filter!=='none'&&!/transform/.test(s.willChange)});rec('every tilted button of the start menu lies on a layer of its own, or some graphics chips lose its words',B2.length>=4&&!bad.length,bad.map(b=>b.textContent.slice(0,20)))}
 /* 6. in the fight. His body alone (no blade), painted large, read dot by dot */
 {TS.view='menu';startPlay();cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];for(let i=0;i<400&&B.s==='intro';i++)step(1/120);
  const q=5,c=document.createElement('canvas');c.width=190*q;c.height=150*q;const x=c.getContext('2d',{willReadFrequently:true}),KEEP=['s','t','hf','ph','guard','stuck','x','y','f','svx','svy','base','cg','re','hp','kind'];
  const see=(ph,s,o,pic)=>{const k={},T0=T,e0=eyeFire;let E=[];for(const n of KEEP)k[n]=B[n];x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,c.width,c.height);x.setTransform(q,0,0,q,-(B.x-95)*q,-(B.y-95)*q);
   eyeFire=function(a,b){const m=g.getTransform();E.push([m.a*a+m.c*b+m.e,m.b*a+m.d*b+m.f]);return e0.apply(this,arguments)};let tip;Object.assign(B,{s,t:.3,ph,hf:0,guard:0,stuck:0,svx:0,svy:0,cg:null},o||{});T=1;drawB.nb=1;drawB.gh=pic?1:0;CBG=null;
   try{B.gxtp=null;onto(x,()=>drawB());tip=B.gxtp&&B.gxtp.map(v=>Math.round(v*10)/10)}finally{drawB.nb=0;drawB.gh=0;eyeFire=e0;T=T0;for(const n of KEEP){if(k[n]===undefined)delete B[n];else B[n]=k[n]}}
   const d=x.getImageData(0,0,c.width,c.height).data;let n=0,dark=0,skin=0,gold=0,red=0;for(let y=0;y<c.height;y+=2)for(let X=0;X<c.width;X+=2){const i=(y*c.width+X)*4;if(d[i+3]<220)continue;const r=d[i],b=d[i+1],u=d[i+2];if(E.some(p=>Math.hypot(p[0]-X,p[1]-y)<9*q)){if(r>200&&b<120)red++;continue}n++;if(Math.max(r,b,u)<60)dark++;if(r>170&&b>150&&u>140)skin++;if(r>150&&b>110&&u<90)gold++}
   return{n,dark:n?Math.round(dark/n*1000)/1000:0,skin,gold,red,eyes:E.length,tip}};
  const P1=['idle','recover','wind','strike','blades','grab1','stagger'],A=P1.map(s=>[s,see(1,s,{},1)]);out.data.phase1=A;
  rec('in the first phase he is a shadow in every pose: dark but for a thin red edge, no skin, no gold',A.every(([,o])=>o.n>2500&&o.dark>.72&&o.skin===0&&o.gold<6),A);
  rec('and two red eyes burn in it',A.every(([,o])=>o.eyes===2&&o.red>8),A.map(([s,o])=>[s,o.eyes,o.red]));
  const sit=(()=>{const c0=drawB.ci,b0=B.base;drawB.ci=1;B.base=B.y;try{return see(1,'intro',{t:CIT-.2})}finally{drawB.ci=c0;B.base=b0}})();out.data.throne=sit;rec('in his throne he is one too, his goblet is gold',sit.eyes===2&&sit.skin===0&&sit.gold>60&&sit.dark>.6,sit);
  const run=[1.78,1.3,1.05,.7].map(t=>see(2,'trans',{t,re:1}));out.data.run=run;rec('when the second phase begins the black runs off him, his face first, and then he stands there as he is',run[0].gold<20&&run[0].eyes===2&&run[1].gold>run[0].gold&&run[2].gold>run[1].gold&&run[3].gold>200&&run[3].skin>300&&run[3].eyes===0&&run[0].dark>run[2].dark,run);
  const L8=[2,3].flatMap(p=>['idle','wind','strike'].map(s=>[p,s,see(p,s,{re:1},1)]));rec('in the second and the third he is no shadow',L8.every(([,,o])=>o.eyes===0&&o.skin>60),L8);
  /* pictures cut of him: a finishing move poses him as in the first phase */
  const cutP=o=>{const k={};for(const n of KEEP)k[n]=B[n];Object.assign(B,o);let p;try{p=scSnap({cnt:1,o:B}).cv}finally{for(const n of KEEP){if(k[n]===undefined)delete B[n];else B[n]=k[n]}}const d=p.getContext('2d').getImageData(0,0,p.width,p.height).data;let s=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>220&&d[i]>170&&d[i+1]>150&&d[i+2]>140)s++;return s};
  const cp=[cutP({ph:1}),cutP({ph:1,re:1}),cutP({ph:3})],px=S*S;out.data.cut=cp;rec('a picture cut of him (a scene, the "Wanted" poster) is a shadow in the first phase, the man once he is beaten or has been seen',cp[0]<cp[1]*.5&&cp[1]>30*px/4&&cp[2]>30*px/4,cp);
  /* the rules do not know of it */
  {const tp=on=>{CNSH.on=on;try{return P1.map(s=>see(1,s).tip)}finally{CNSH.on=1}},a=tp(1),b=tp(0);rec('the point of his blade is where it was',JSON.stringify(a)===JSON.stringify(b)&&a.every(v=>v),{a,b})}
  {B.hp=B.mh*2/3+5;B.guard=0;B.s='idle';B.t=2;hurtFoe(B,60,'H');const a=[B.ph,B.s,B.re];B.hp=1;B.guard=0;B.ph=2;B.s='idle';hurtFoe(B,60,'H');rec('the blow that ends the first phase shows him, and so does the last one',a[0]===2&&a[1]==='trans'&&a[2]===1&&B.re===1,[a,B.re])}
  {const ms=on=>{CNSH.on=on;const a=[];B.ph=1;B.re=0;B.s='idle';B.t=99;for(let i=0;i<70;i++){T+=1/60;const t0=performance.now();onto(x,()=>drawB());x.getImageData(0,0,1,1);a.push(performance.now()-t0)}a.sort((p,r)=>p-r);CNSH.on=1;return Math.round(a[35]*100)/100},a=ms(0),b=ms(1);out.data.ms=[a,b];rec('and it costs little: under 9 ms more a picture, painted twice as large as in the game and without a graphics chip (it was 16 before it got a tight frame)',b<a+9,[a,b])}}
 rec('nothing went wrong while painting',!TLS.err&&!(window.__errs||[]).length,{t:TLS.err,e:window.__errs});
}catch(e){rec('test ran without throwing',false,String(e&&e.stack||e))}
finish()})();
