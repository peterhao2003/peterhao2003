/* how loud each recipe is to an ear: rendered offline and dry, the loudest 50 ms after A-weighting (dB), the peak, the length, how shrill it is. window.__names: which ones (all when unset) */
(function(){const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const N=2048,SR=44100,Aw=(()=>{const w=new Float64Array(N/2);for(let k=1;k<N/2;k++){const f=k*SR/N,q=f*f,r=12194**2*q*q/((q+20.6**2)*Math.sqrt((q+107.7**2)*(q+737.9**2))*(q+12194**2));w[k]=(r*1.2589)**2}return w})();
const fft=(re,im)=>{const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let cr=1,ci=0;for(let k=0;k<l/2;k++){const p=i+k+l/2,xr=re[p]*cr-im[p]*ci,xi=re[p]*ci+im[p]*cr;re[p]=re[i+k]-xr;im[p]=im[i+k]-xi;re[i+k]+=xr;im[i+k]+=xi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}};
const meas=d=>{let pk=0,best=1e-20,ce=0,tot=0;for(let i=0;i<d.length;i++){const a=Math.abs(d[i]);if(a>pk)pk=a}
 for(let s=0;s+N/4<d.length||s===0;s+=N/4){const re=new Float64Array(N),im=new Float64Array(N);let z=0;for(let k=0;k<N;k++){re[k]=s+k<d.length?d[s+k]:0;z+=re[k]*re[k]}if(z<1e-9)continue;fft(re,im);let e=0;for(let k=1;k<N/2;k++){const q=re[k]*re[k]+im[k]*im[k];e+=2*q*Aw[k];ce+=q*k*SR/N;tot+=q}e/=N*N;if(e>best)best=e}
 let last=d.length-1;while(last>0&&Math.abs(d[last])<pk*.01)last--;return{a:+(10*Math.log10(best)).toFixed(1),pk:+pk.toFixed(3),len:+(last/SR).toFixed(2),cent:Math.round(ce/(tot||1))}};
const render=async(r,rep)=>{const res=[];for(let i=0;i<rep;i++){const c=new OfflineAudioContext(1,Math.ceil(SR*4.5),SR),m=snChain(c,true);snVoice(c,m.bus,null,r,1,1,0,.02);const b=await c.startRendering();res.push(meas(b.getChannelData(0)))}
 const md=k=>{const v=res.map(q=>q[k]).sort((x,y)=>x-y);return v[(v.length/2)|0]};return{a:md('a'),pk:Math.max(...res.map(q=>q.pk)),len:md('len'),cent:md('cent'),lo:Math.min(...res.map(q=>q.a)),hi:Math.max(...res.map(q=>q.a))}};
let busy=true;const keep=()=>{let x=0;for(let i=0;i<4e5;i++)x+=Math.sqrt(i);window.__x=x;if(busy)setTimeout(keep,1)};keep();   /* keeps the browser's virtual clock from running to its end while audio renders */
(async()=>{try{if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));   /* snBank reads the sound file only when all of the page is here */
 let bank=null;if(typeof snBank==='function'){bank=await snBank(new OfflineAudioContext(1,1,SR));out.data.bank={ok:bank,off:SN.smo,sec:SN.smp&&+SN.smp.duration.toFixed(2)}}
 const names=(window.__names||Object.keys(SFX)).filter(n=>SFX[n]),R={};for(const n of names){const r=SFX[n],q={};if(r.A){SN.old=true;q.old=await render(r,3);SN.old=false}q.now=await render(r,r.A?5:3);R[n]=q}
 out.data.R=R;out.steps.push({name:'measured '+names.length+' sounds',ok:true})}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}busy=false;finish()})()})();
