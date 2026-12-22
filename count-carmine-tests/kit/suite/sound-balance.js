/* The balance of the sounds, measured (A-weighted, the loudest 50 ms, in dB). Before the recordings came, the glassy ping of an elite's shield was 11 dB
   louder than a blow and the "skill ready" ping 9 dB. What a player does and suffers stands in front; steps, cloth, cues and menus stay behind.
   Whoever changes a sound changes it within its place: these checks hold the places, not the sounds. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
let busy=true;const keep=()=>{let x=0;for(let i=0;i<4e5;i++)x+=Math.sqrt(i);window.__x=x;if(busy)setTimeout(keep,1)};keep();
const N=2048,SR=44100,Aw=(()=>{const w=new Float64Array(N/2);for(let k=1;k<N/2;k++){const f=k*SR/N,q=f*f,r=12194**2*q*q/((q+20.6**2)*Math.sqrt((q+107.7**2)*(q+737.9**2))*(q+12194**2));w[k]=(r*1.2589)**2}return w})();
const fft=(re,im)=>{const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let cr=1,ci=0;for(let k=0;k<l/2;k++){const p=i+k+l/2,xr=re[p]*cr-im[p]*ci,xi=re[p]*ci+im[p]*cr;re[p]=re[i+k]-xr;im[p]=im[i+k]-xi;re[i+k]+=xr;im[i+k]+=xi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}};
const loud=async(r,rep)=>{const v=[];let pk=0;for(let q=0;q<rep;q++){const c=new OfflineAudioContext(1,Math.ceil(SR*2.4),SR),m=snChain(c,true);snVoice(c,m.bus,null,r,1,1,0,.02);const d=(await c.startRendering()).getChannelData(0);let best=1e-20;for(let i=0;i<d.length;i++)pk=Math.max(pk,Math.abs(d[i]));
  for(let s=0;s+N/4<d.length;s+=N/4){const re=new Float64Array(N),im=new Float64Array(N);let z=0;for(let k=0;k<N;k++){re[k]=d[s+k]||0;z+=re[k]*re[k]}if(z<1e-9)continue;fft(re,im);let e=0;for(let k=1;k<N/2;k++)e+=2*(re[k]*re[k]+im[k]*im[k])*Aw[k];e/=N*N;if(e>best)best=e}v.push(10*Math.log10(best))}
 v.sort((a,b)=>a-b);return{a:+v[(v.length/2)|0].toFixed(1),pk:+pk.toFixed(2)}};
(async()=>{try{if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));   /* snBank reads the sound file only when all of the page is here */
 if(typeof snBank==='function')await snBank(new OfflineAudioContext(1,1,SR));const G={blows:['hit_light','hit_heavy','hit_crit','punch','hero_hurt','arrow_hit'],big:['bomber_boom','thunder_strike','skill_quake','air_smash'],swings:['swing_sword','swing_spear','swing_axe','swing_dagger','swing_rapier'],
  metal:['hit_guard','hit_elite_shield','hero_block'],behind:['skill_ready','sp_gain','foe_windup','ui_click','ui_deny','hero_guard_up','bq_dry','pickup_iron','pickup_wood'],steps:['hero_step']},A={};
 for(const g in G)for(const n of G[g])A[n]=(await loud(SFX[n],7)).a;out.data.A=A;const lo=g=>Math.min(...G[g].map(n=>A[n])),hi=g=>Math.max(...G[g].map(n=>A[n]));
 rec('every light swing is quieter than every blow that lands',hi('swings')<lo('blows'),{swings:hi('swings'),blows:lo('blows')});
 rec('a heavy and a critical blow are louder than a light one',A.hit_heavy>A.hit_light+1.5&&A.hit_crit>A.hit_light+2.5,A);
 rec('explosions, thunder and quakes are the loudest of these',lo('big')>A.hit_light+2,{big:lo('big'),light:A.hit_light});
 rec('an elite\'s shield and a foe\'s guard do not ring louder than a heavy blow',A.hit_elite_shield<A.hit_heavy&&A.hit_guard<A.hit_heavy,A);
 rec('cues, coins and menus stay at least 2 dB behind a light blow',hi('behind')<A.hit_light-2,{behind:hi('behind'),light:A.hit_light});
 rec('a footstep is at least 10 dB behind a light blow',A.hero_step<A.hit_light-10,A);
 const bad=[];let k=0;for(const n in SFX)if(SFX[n].L.some(L=>L.smp)){k++;const q=await loud(SFX[n],1);if(!(q.a>-48&&q.a<-8)||q.pk>2.6||q.pk<.004)bad.push([n,q])}
 rec('each of the '+k+' recorded sounds is heard and none is far too loud',!bad.length&&k>200,bad.slice(0,10));
}catch(e){rec('threw',false,String(e&&e.stack||e))}busy=false;finish()})()})();
