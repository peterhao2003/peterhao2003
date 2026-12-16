/* ---------- sound effects: a small synthesizer on Web Audio. Every sound is built from oscillators and noise as it plays: no sound files, no network.
   The AudioContext is made on the first key or pointer press (browsers allow sound only after one), never while the page loads.
   sfx() returns at once while sound is off, not started yet, or the tab is hidden, so calling it then costs nothing, and it never throws.
   Settings (on/off, volume) are kept per browser in localStorage 'cc_sound', never in the save. The recipes are the table SFX just below.
   SN.live: sound can play right now. SN.vox: the sounds playing (at most SNMAX). SN.last: when each sound last started (ms) */
const SN={ctx:null,live:false,on:true,vol:.7,bus:null,rvi:null,last:{},vox:[],nb:{},novar:false,q:'',gq:null,mh:true};
const SNRATE=40,SNMAX=24,SNVR=[.6,12];   /* one sound at most once per 40 ms; at most 24 at once (the quietest is cut); default variation: up to 0.6 semitone and 12% */
function sfx(name,o){try{if(!SN.live)return;snPlay(name,o,false)}catch(e){}}
/* other blocks add their own recipes with sfxDef({name:{...}, ...}); a recipe with the name of an old one replaces it */
function sfxDef(obj){try{for(const k in obj)if(obj[k]&&Array.isArray(obj[k].L))SFX[k]=obj[k]}catch(e){}}
function snLoad(){try{const s=JSON.parse(localStorage.getItem('cc_sound')||'{}')||{};if(typeof s.on==='boolean')SN.on=s.on;if(typeof s.vol==='number'&&isFinite(s.vol))SN.vol=Math.min(1,Math.max(0,s.vol))}catch(e){}}
snLoad();
function snSave(){try{localStorage.setItem('cc_sound',JSON.stringify({on:SN.on,vol:SN.vol}))}catch(e){}}
const snGain=()=>SN.vol*SN.vol;   /* the slider is a loudness feel: half way is a quarter of the power */
function snLive(){const c=SN.ctx;SN.live=!!(c&&SN.bus&&SN.on&&c.state==='running'&&!document.hidden&&!(typeof SLEEP!=='undefined'&&SLEEP))}
/* the master chain on any audio context (the game's, or an offline one in tests): everything -> bus (volume) -> high-pass -> compressor -> soft clipper -> speakers.
   The clipper is straight below 0.7 and bends smoothly above it, so the output never goes past 0.93 however many sounds stack. A shared reverb hall feeds the bus.
   dry (tests only): the bus goes straight out at full volume, to measure the recipes themselves */
function snChain(c,dry){
 /* a 25 Hz high-pass first: it takes out rumble below hearing that only eats headroom (and any offset a deep noise could leave) */
 const bus=c.createGain(),hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=25;hp.Q.value=.7;bus.connect(hp);
 if(dry)hp.connect(c.destination);
 else{const cmp=c.createDynamicsCompressor(),sh=c.createWaveShaper(),N=1025,cu=new Float32Array(N);
  cmp.threshold.value=-6;cmp.knee.value=3;cmp.ratio.value=16;cmp.attack.value=.002;cmp.release.value=.15;
  for(let i=0;i<N;i++){const x=i/(N-1)*2-1,a=Math.abs(x);cu[i]=a<.7?x:Math.sign(x)*(.7+.3*Math.tanh((a-.7)/.3))}
  sh.curve=cu;bus.gain.value=snGain();hp.connect(cmp);cmp.connect(sh);sh.connect(c.destination)}
 const rvi=c.createGain(),cv=c.createConvolver(),sr=c.sampleRate,L=Math.floor(sr*1.7),ir=c.createBuffer(2,L,sr);
 for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let lp=0;for(let i=0;i<L;i++){lp+=(Math.random()*2-1-lp)*.35;d[i]=lp*Math.exp(-i/(sr*.38))*(i<sr*.012?i/(sr*.012):1)}}
 cv.normalize=true;cv.buffer=ir;rvi.gain.value=.5;rvi.connect(cv);cv.connect(bus);
 return{bus,rvi}}
/* noise: white (all pitches), pink (softer, more body), brown (deep rumble), made once per sample rate; each play starts at a random place in it */
function snNoise(c,kind){const k=kind+c.sampleRate;if(SN.nb[k])return SN.nb[k];
 const sr=c.sampleRate,n=Math.floor(sr*1.3),b=c.createBuffer(1,n,sr),d=b.getChannelData(0);let b0=0,b1=0,b2=0,br=0,pk=0;
 for(let i=0;i<n;i++){const w=Math.random()*2-1;
  if(kind==='pink'){b0=.99765*b0+w*.099;b1=.963*b1+w*.2965;b2=.57*b2+w*1.0526;d[i]=b0+b1+b2+w*.1848}
  else if(kind==='brown'){br=(br+w*.04)*.985;d[i]=br}else d[i]=w}
 let m=0;for(let i=0;i<n;i++)m+=d[i];m/=n;for(let i=0;i<n;i++){d[i]-=m;pk=Math.max(pk,Math.abs(d[i]))}for(let i=0;i<n;i++)d[i]/=pk;
 return SN.nb[k]=b}
const SNWAVE={sine:'sine',tri:'triangle',square:'square',saw:'sawtooth'};
/* the inharmonic partials of a struck object (multiples of the base pitch): what makes metal ring and a bell sound like a bell */
const SNRING={metal:[1,2.76,5.4,8.93],bell:[.5,1,1.19,1.5,2,2.74],glass:[1,2.32,4.25,6.63],wood:[1,2.57,4.21],gong:[1,1.47,2.09,2.56,3.18,3.9]};
/* a glide list [a,b,c] -> n values spread evenly over the time, gliding smoothly (by ratio) from point to point; mul = a multiplier, mod = a wobble per value */
function snGlide(f,n,mul,mod){const a=Array.isArray(f)?f:[f],k=a.length,out=new Float32Array(n);
 for(let i=0;i<n;i++){const u=n>1?i/(n-1)*(k-1):0,j=Math.max(0,Math.min(k-2,Math.floor(u))),r=u-j;
  const v=k<2?+a[0]:Math.exp(Math.log(Math.max(1,+a[j]))*(1-r)+Math.log(Math.max(1,+a[j+1]))*r);out[i]=Math.min(20000,Math.max(1,v*mul*(mod?mod(i/(n-1||1)):1)))}
 return out}
function snParam(pr,f,ts,d,mul,mod){if(!Array.isArray(f)&&!mod){pr.value=Math.min(20000,Math.max(1,f*mul));return}
 const n=Math.min(1500,Math.max(4,Math.ceil(d*(mod?240:60)))),cu=snGlide(f,n,mul,mod);pr.value=cu[0];pr.setValueCurveAtTime(cu,ts,d)}
/* a smooth random wander, for growls and moans: rate = changes a second */
function snWob(rate,d){const n=Math.ceil(rate*d)+3,p=Array.from({length:n},()=>Math.random()*2-1);return u=>{const x=u*d*rate,i=Math.floor(x),r=x-i,s=(1-Math.cos(r*Math.PI))/2;return p[i]*(1-s)+p[i+1]*s}}
/* one layer of a recipe (see the table SFX), started at time t0 into dst, its pitch x p. S collects its sources; returns when it ends */
function snLayer(c,dst,L,p,t0,S){
 const n=Math.max(1,L.n|0),d=Math.max(.01,+L.d||.2),a=Math.min(d*.9,L.a===undefined?.005:+L.a),h=Math.min(d-a,+L.h||0),cv=L.c===undefined?2.5:+L.c;let end=t0;
 for(let i=0;i<n;i++){
  const ts=t0+(+L.t||0)+i*(+L.s||0),st=Array.isArray(L.ps)?+L.ps[i%L.ps.length]||0:(+L.ps||0)*i,pi=p*Math.pow(2,st/12),vi=(L.v===undefined?.5:+L.v)*Math.pow(L.fa===undefined?1:+L.fa,i);
  /* the volume over time: rise for a, stay for h, then fade to silence by d (c: how fast it falls), with an optional tremolo */
  const eg=c.createGain(),ne=Math.min(1500,Math.ceil(d*400)+4),env=new Float32Array(ne),tr=L.trem;
  for(let j=0;j<ne;j++){const tt=j/(ne-1)*d;let e=tt<a?tt/a:tt<a+h?1:Math.pow(Math.max(0,1-(tt-a-h)/Math.max(.001,d-a-h)),cv);
   if(tr)e*=1-tr[1]*(.5+.5*Math.sin(2*Math.PI*tr[0]*tt));env[j]=e*vi}
  env[ne-1]=0;eg.gain.value=0;eg.gain.setValueCurveAtTime(env,ts,d);
  /* the signal runs source -> high-pass -> band-pass -> low-pass -> grit -> volume */
  let head=eg;
  if(L.x){const ws=c.createWaveShaper(),k=1+(+L.x)*12,cu=new Float32Array(257);for(let j=0;j<257;j++){const x=j/128-1;cu[j]=Math.tanh(k*x)/Math.tanh(k)}ws.curve=cu;ws.connect(head);head=ws}
  for(const [key,ty] of [['lp','lowpass'],['bp','bandpass'],['hp','highpass']])if(L[key]!==undefined){const bq=c.createBiquadFilter();bq.type=ty;bq.Q.value=L.q!==undefined?+L.q:ty==='bandpass'?1:.7;snParam(bq.frequency,L[key],ts,d,pi);bq.connect(head);head=bq}
  eg.connect(dst);
  const vib=L.vib,wob=L.wob?snWob(L.wob[0],d):null,mod=vib||wob?u=>Math.pow(2,((vib?vib[1]*Math.sin(2*Math.PI*vib[0]*u*d):0)+(wob?L.wob[1]*wob(u):0))/12):null;
  const go=(s,off)=>{s.connect(head);s.start(ts,off||0);s.stop(ts+d+.02);S.push(s)};
  if(L.noise){const s=c.createBufferSource(),b=snNoise(c,L.noise);s.buffer=b;s.loop=true;go(s,Math.random()*b.duration*.9)}
  else if(L.ring){const R=Array.isArray(L.ring)?L.ring:SNRING[L.ring]||SNRING.metal,f=L.f||440,ra=Math.min(a,.02)+.001;
   /* each partial rings on its own: the higher ones fade sooner, as in a real struck bar */
   R.forEach((r,k)=>{const o=c.createOscillator(),g2=c.createGain(),dk=d/(1+k*.45);o.type='sine';snParam(o.frequency,Array.isArray(f)?f.map(x=>x*r):f*r,ts,d,pi,mod);
    g2.gain.value=0;g2.gain.setValueAtTime(0,ts);g2.gain.linearRampToValueAtTime(1/(1+k*.7),ts+ra);g2.gain.setTargetAtTime(0,ts+ra,dk/4.5);
    o.connect(g2);g2.connect(head);go2(o)})}
  else{const f=L.f||440,u=+L.u||0,oscs=[];
   for(const dt of u?[-u,u]:[0]){const o=c.createOscillator();o.type=SNWAVE[L.tone]||'sine';o.detune.value=dt;snParam(o.frequency,f,ts,d,pi,mod);oscs.push(o)}
   let into=head;if(u){into=c.createGain();into.gain.value=.6;into.connect(head)}
   if(L.fm){const m=c.createOscillator(),mg=c.createGain(),fr=+L.fm[0]||1,ix=+L.fm[1]||1,fd=+L.fm[2]||0;m.type='sine';snParam(m.frequency,f,ts,d,pi*fr,mod);
    const nm=Math.min(1500,Math.max(4,Math.ceil(d*120))),cu=snGlide(f,nm,pi*fr*ix,u2=>fd?Math.exp(-u2*d/fd*3):1);mg.gain.value=cu[0];mg.gain.setValueCurveAtTime(cu,ts,d);
    m.connect(mg);oscs.forEach(o=>mg.connect(o.frequency));m.start(ts);m.stop(ts+d+.02);S.push(m)}
   oscs.forEach(o=>{o.connect(into);go2(o)})}
  function go2(o){o.start(ts);o.stop(ts+d+.02);S.push(o)}
  end=Math.max(end,ts+d)}
 return end}
/* one play of a recipe: its own gain (volume and left/right), sent to the bus and, by rv, to the reverb hall */
function snVoice(c,out,rvi,r,v,p,pan,t0){
 const vr=r.vr||SNVR,rp=SN.novar?0:Math.random()*2-1,rq=SN.novar?0:Math.random()*2-1,vg=c.createGain(),S=[];
 p*=Math.pow(2,rp*(+vr[0]||0)/12);vg.gain.value=Math.max(0,v*(r.v===undefined?1:+r.v)*(1+rq*(+vr[1]||0)/100));
 let o=vg;if(pan&&c.createStereoPanner){const pn=c.createStereoPanner();pn.pan.value=pan;vg.connect(pn);o=pn}
 o.connect(out);if(r.rv&&rvi){const sg=c.createGain();sg.gain.value=+r.rv;o.connect(sg);sg.connect(rvi)}
 let end=t0;for(const L of r.L)end=Math.max(end,snLayer(c,vg,L,p,t0,S));
 return{g:vg,s:S,t0,end:end+(r.rv?.4:0),lv:vg.gain.value}}
/* stop a playing sound quickly but without a click */
function snKill(q,now){try{q.g.gain.cancelScheduledValues(now);q.g.gain.setValueAtTime(q.lv,now);q.g.gain.linearRampToValueAtTime(0,now+.03)}catch(e){}for(const s of q.s)try{s.stop(now+.04)}catch(e){}}
/* the voice cap: finished sounds leave the list; when it is full the sound with the least left to give (volume x share of time left) is cut */
function snCap(now){const V=SN.vox;for(let i=V.length-1;i>=0;i--)if(V[i].end<=now)V.splice(i,1);
 while(V.length>=SNMAX){let j=0,lo=1e9;for(let i=0;i<V.length;i++){const q=V[i],l=q.lv*Math.max(0,(q.end-now)/Math.max(.01,q.end-q.t0));if(l<lo){lo=l;j=i}}snKill(V[j],now);V.splice(j,1)}}
/* o.k picks a variant: sfx('mini_roar',{k:'golem'}) plays mini_roar_golem when there is one. o.v volume, o.p pitch, o.x world x -> left/right, quieter far off screen.
   force (the Sound tab's play buttons): play even when the same sound just played */
function snPlay(name,o,force){o=o||{};const vk=o.k?name+'_'+o.k:'',key=vk&&SFX[vk]?vk:name,r=SFX[key];if(!r||!Array.isArray(r.L))return false;
 const tm=performance.now();if(!force&&tm-(SN.last[key]||-1e9)<SNRATE)return false;
 const c=SN.ctx;if(!c||!SN.bus)return false;let v=o.v===undefined?1:+o.v,pan=0;
 if(typeof o.x==='number'&&isFinite(o.x)&&typeof cam==='number'){const rel=(o.x-cam-W/2)/(W/2),ab=Math.abs(rel);pan=Math.max(-.8,Math.min(.8,rel*.7));if(ab>1)v*=Math.max(.3,1-(ab-1)*.6)}
 if(!(v>.001))return false;SN.last[key]=tm;const now=c.currentTime;snCap(now);
 SN.vox.push(snVoice(c,SN.bus,SN.rvi,r,v,+o.p>0?+o.p:1,pan,now+.004));return true}
/* the AudioContext, made on the first key or pointer press while sound is on (or by the Sound tab's play buttons) */
function snWake(force){try{
 if(typeof SLEEP!=='undefined'&&SLEEP)return;
 if(!SN.ctx&&(SN.on||force)){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=new A({latencyHint:'interactive'}),m=snChain(c);SN.ctx=c;SN.bus=m.bus;SN.rvi=m.rvi;c.onstatechange=snLive}
 const c=SN.ctx;if(c&&c.state!=='running'&&c.state!=='closed'&&(SN.on||force)&&!document.hidden){const pr=c.resume();if(pr&&pr.then)pr.then(snLive,()=>{})}snLive()}catch(e){}}
addEventListener('keydown',()=>snWake(),true);addEventListener('pointerdown',()=>snWake(),true);
/* a hidden tab goes quiet (and its audio stops costing anything) until it is shown again */
document.addEventListener('visibilitychange',()=>{try{const c=SN.ctx;if(c){if(document.hidden){const pr=c.suspend();if(pr&&pr.catch)pr.catch(()=>{})}else if(SN.on)snWake()}snLive()}catch(e){}});
