sfxDef({rs_ca:{L:[{noise:'white',bp:[1500,3200],q:3,a:.008,d:.09,c:2,v:.6},{noise:'white',hp:5000,d:.04,v:.15},{ring:'wood',f:340,d:.07,v:.18}]},
rs_cb:{L:[{noise:'white',bp:[3000,1300],q:2.5,a:.005,d:.1,c:2.2,v:.6},{noise:'white',hp:5000,d:.03,v:.15},{ring:'wood',f:340,d:.07,v:.18}]},
rs_cc:{L:[{noise:'white',bp:2500,q:4,a:.005,d:.08,c:2,v:.6},{ring:'wood',f:300,d:.08,v:.2}]},
rs_cd:{L:[{noise:'white',bp:[1800,3600],q:3,a:.01,d:.09,c:2,v:.6},{noise:'white',hp:5000,d:.04,v:.18},{ring:'wood',f:340,d:.07,v:.2},{tone:'sine',f:[200,120],d:.04,c:3,v:.15}]}});/* rs: renders one batch of recipes offline (dry chain: no limiter, so the numbers are the recipe's own) and measures each:
   peak, length (until 40 dB below peak), rms over the sound, loudest 50 ms rms, centroid of the loudest part, 8 octave band energies and a 20 ms envelope.
   Batch = names of Object.keys(SFX) sorted, slice [__A__, __B__). Results go to the pre element __tab as JSON. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
function spec(x,o,n){const re=new Float64Array(n),im=new Float64Array(n);for(let i=0;i<n;i++)re[i]=(x[o+i]||0)*(.5-.5*Math.cos(2*Math.PI*i/(n-1)));
 for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t}}
 for(let len=2;len<=n;len<<=1){const a=-2*Math.PI/len,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let k=0;k<len/2;k++){const ur=re[i+k],ui=im[i+k],vr=re[i+k+len/2]*cr-im[i+k+len/2]*ci,vi=re[i+k+len/2]*ci+im[i+k+len/2]*cr;re[i+k]=ur+vr;im[i+k]=ui+vi;re[i+k+len/2]=ur-vr;im[i+k+len/2]=ui-vi;const nr=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=nr}}}
 const m=new Float64Array(n/2);for(let i=0;i<n/2;i++)m[i]=Math.hypot(re[i],im[i]);return m}
const SR=32000;
function meas(name,x,sr){const n=x.length;let fin=true,pk=0,ss=0,pi=0;
 for(let i=0;i<n;i++){const v=x[i];if(!isFinite(v))fin=false;const a=Math.abs(v);if(a>pk){pk=a;pi=i}}
 let end=0;for(let i=n-1;i>=0;i--)if(Math.abs(x[i])>pk*.01){end=i;break}
 for(let i=0;i<=end;i++)ss+=x[i]*x[i];const rms=Math.sqrt(ss/Math.max(1,end+1));
 const bl=Math.floor(sr*.05);let bi=0,be=0;for(let i=0;i+bl<=end+1;i+=bl>>1){let e=0;for(let j=i;j<i+bl;j++)e+=x[j]*x[j];if(e>be){be=e;bi=i}}
 const N=2048,o=Math.max(0,Math.min(n-N,bi+(bl>>1)-N/2));
 /* spectrum averaged over the whole sound in 2048 frames, for the centroid and the octave bands */
 const acc=new Float64Array(N/2);let fr=0;for(let s=0;s+N<=Math.max(N,end+1);s+=N){const sp=spec(x,s,N);for(let i=0;i<N/2;i++)acc[i]+=sp[i]*sp[i];fr++}
 const spL=spec(x,o,N);let fs=0,ms=0;for(let i=1;i<N/2;i++){fs+=i*sr/N*spL[i];ms+=spL[i]}
 const bands=[];for(let b=0;b<9;b++){const lo=31.25*Math.pow(2,b),hi=lo*2;let e=0;for(let i=Math.floor(lo*N/sr);i<Math.min(N/2,Math.floor(hi*N/sr));i++)e+=acc[i];bands.push(e)}
 const bt=bands.reduce((a,b)=>a+b,0)||1;
 const env=[];const fl=Math.floor(sr*.02);for(let i=0;i<Math.min(end+1,sr*3);i+=fl){let e=0;for(let j=i;j<i+fl&&j<n;j++)e+=x[j]*x[j];env.push(+Math.sqrt(e/fl).toFixed(4))}
 return{name,fin,pk:+pk.toFixed(3),len:+(end/sr).toFixed(3),att:+(pi/sr).toFixed(3),db:+(20*Math.log10(Math.max(1e-9,rms))).toFixed(1),
  ldb:+(10*Math.log10(Math.max(1e-12,be/bl))).toFixed(1),cen:Math.round(ms>0?fs/ms:0),bands:bands.map(e=>+(e/bt).toFixed(3)),env}}
let fin0=0;
(async()=>{try{
 const all=Object.keys(SFX).sort(),names=["rs_ca", "rs_cb", "rs_cc", "rs_cd", "swing_sword", "swing_dagger", "swing_rapier"].filter(n=>SFX[n]),res=[];out.data.total=all.length;out.data.count=names.length;SN.novar=true;
 const at=[],ln=[];let T=0;for(const n of names){at.push(T);const l=Math.ceil((snLen(SFX[n])+(SFX[n].rv?2.2:.4))*10)/10;ln.push(l);T+=l}
 const c=new OfflineAudioContext(1,Math.floor(SR*T),SR),dry=snChain(c,true);out.data.audioSecs=T;
 names.forEach((n,i)=>{try{snVoice(c,dry.bus,dry.rvi,SFX[n],1,1,0,at[i])}catch(e){res[i]={name:n,err:String(e)}}});
 let buf=null,er=null,k=0,junk=0;c.startRendering().then(b=>{buf=b},e=>{er=String(e)});
 for(;k<5000&&!buf&&!er;k++){for(let j=0;j<1e7;j++)junk+=j&7;await new Promise(r=>setTimeout(r,2))}
 out.data.waits=k;if(!buf)throw new Error('the render did not finish: '+(er||'timeout'));
 const d=buf.getChannelData(0);
 names.forEach((n,i)=>{if(res[i])return;res[i]=meas(n,d.subarray(Math.floor(at[i]*SR),Math.floor((at[i]+ln[i])*SR)),SR);res[i].w=SFX[n].w||'';res[i].g=snGroup(n);res[i].v=SFX[n].v;res[i].rv=SFX[n].rv||0});
 rec('rendered '+names.length,res.length===names.length&&res.every(q=>q&&!q.err),res.filter(q=>q&&q.err).slice(0,5));
 const t=document.createElement('pre');t.id='__tab';t.textContent=JSON.stringify(res);document.body.appendChild(t);
}catch(e){rec('threw',false,String(e&&e.stack||e))}if(!fin0){fin0=1;finish()}})()})();
