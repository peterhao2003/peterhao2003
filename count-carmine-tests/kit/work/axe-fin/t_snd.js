/* axe-fin t_snd (copied from w2-fin-a, the axe finisher's 21 recipes): (copied from the sound team's render test) renders the fa recipes of the new recipes offline (dry chain: no limiter, so the numbers are the recipe's own) and checks each:
   all samples finite, peak 0.05..1.0, length 0.03..3 s, no DC offset. The table goes to a pre element with id __tab (read it from out.html).
   One OfflineAudioContext, each recipe in its own slot of one long mono render at 32 kHz (the pattern of the engine's own render test) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
function spec(x,o,n){const re=new Float64Array(n),im=new Float64Array(n);for(let i=0;i<n;i++)re[i]=(x[o+i]||0)*(.5-.5*Math.cos(2*Math.PI*i/(n-1)));
 for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t}}
 for(let len=2;len<=n;len<<=1){const a=-2*Math.PI/len,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let k=0;k<len/2;k++){const ur=re[i+k],ui=im[i+k],vr=re[i+k+len/2]*cr-im[i+k+len/2]*ci,vi=re[i+k+len/2]*ci+im[i+k+len/2]*cr;re[i+k]=ur+vr;im[i+k]=ui+vi;re[i+k+len/2]=ur-vr;im[i+k+len/2]=ui-vi;const nr=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=nr}}}
 const m=new Float64Array(n/2);for(let i=0;i<n/2;i++)m[i]=Math.hypot(re[i],im[i]);return m}
const SR=32000,LIST=["fin_axe_heft", "fin_axe_heave", "fin_axe_coil", "fin_axe_breath", "fin_axe_step", "fin_axe_leap", "fin_axe_fell", "fin_axe_cleave", "fin_axe_cleave_plate", "fin_axe_quake", "fin_axe_hum", "fin_axe_wrench", "fin_axe_sink", "fin_axe_drag", "fin_axe_shoulder", "fin_axe_shatter", "fin_axe_core_roll", "fin_count_earth", "fin_count_rapier_fly", "fin_count_rapier_twang", "fin_count_bats"];
function meas(name,x,sr){const n=x.length;let fin=true,pk=0,sum=0,ss=0,pi=0;
 for(let i=0;i<n;i++){const v=x[i];if(!isFinite(v))fin=false;const a=Math.abs(v);if(a>pk){pk=a;pi=i}}
 let end=0;for(let i=n-1;i>=0;i--)if(Math.abs(x[i])>pk*.01){end=i;break}   /* the sound ends when it is 40 dB below its peak */
 for(let i=0;i<=end;i++){sum+=x[i];ss+=x[i]*x[i]}const rms=Math.sqrt(ss/Math.max(1,end+1)),dc=Math.abs(sum/Math.max(1,end+1));
 const bl=Math.floor(sr*.05);let bi=0,be=0;for(let i=0;i+bl<=end+1;i+=bl>>1){let e=0;for(let j=i;j<i+bl;j++)e+=x[j]*x[j];if(e>be){be=e;bi=i}}
 const N=2048,o=Math.max(0,Math.min(n-N,bi+(bl>>1)-N/2)),sp=spec(x,o,N);let fs=0,ms=0;for(let i=1;i<N/2;i++){fs+=i*sr/N*sp[i];ms+=sp[i]}
 return{name,fin,pk,len:end/sr,att:pi/sr,rms,db:20*Math.log10(Math.max(1e-9,rms)),dc:dc/Math.max(1e-9,rms),cen:ms>0?fs/ms:0}}
let fin0=0;const T0=performance.now();
(async()=>{try{
 const names=LIST.filter(n=>SFX[n]),sr=SR,res=[],bad=[];out.data.count=names.length;SN.novar=true;
 rec('every name of this batch has a recipe ('+LIST.length+')',names.length===LIST.length,LIST.filter(n=>!SFX[n]));
 const gone=['fin_axe_chop','fin_axe_creak','fin_axe_timber','fin_axe_timber_plate','fin_axe_hook'].filter(n=>SFX[n]);rec('the old scene\'s unused recipes are gone',!gone.length,gone);
 const at=[],ln=[];let T=0;for(const n of names){at.push(T);const l=Math.ceil((snLen(SFX[n])+(SFX[n].rv?2.2:.4))*10)/10;ln.push(l);T+=l}
 const c=new OfflineAudioContext(1,Math.floor(sr*T),sr),dry=snChain(c,true);out.data.audioSecs=T;
 names.forEach((n,i)=>{try{snVoice(c,dry.bus,dry.rvi,SFX[n],1,1,0,at[i])}catch(e){res[i]={name:n,err:String(e)}}});
 let buf=null,er=null,k=0,junk=0;c.startRendering().then(b=>{buf=b},e=>{er=String(e)});
 for(;k<5000&&!buf&&!er;k++){for(let j=0;j<1e7;j++)junk+=j&7;await new Promise(r=>setTimeout(r,2))}
 out.data.waits=k;if(!buf)throw new Error('the render did not finish: '+(er||'timeout'));
 const d=buf.getChannelData(0);out.data.t=Math.round(performance.now()-T0);
 names.forEach((n,i)=>{if(res[i])return;res[i]=meas(n,d.subarray(Math.floor(at[i]*sr),Math.floor((at[i]+ln[i])*sr)),sr)});
 for(const q of res)if(q.err||!q.fin||!(q.pk>=.05&&q.pk<=1)||!(q.len>=.03&&q.len<=3)||!(q.dc<.2))bad.push(q);
 rec('every recipe of the batch renders: finite, peak 0.05..1, length 0.03..3 s, no DC offset ('+names.length+' recipes)',!bad.length,bad.slice(0,8));
 const t=document.createElement('pre');t.id='__tab';
 t.textContent='name                      secs   peak  att    rms dB  centroid Hz\n'+res.map(q=>q.err?q.name+' ERR '+q.err:(q.name.padEnd(24)+(q.len.toFixed(2)).padStart(6)+(q.pk.toFixed(2)).padStart(7)+(q.att.toFixed(2)).padStart(6)+(q.db.toFixed(1)).padStart(9)+Math.round(q.cen).toString().padStart(11)+(q.dc>.1?'  dc '+q.dc.toFixed(2):''))).join('\n');
 document.body.appendChild(t);
 const pks=res.filter(q=>!q.err).map(q=>q.pk).sort((a,b)=>a-b);out.data.peak={min:pks[0],med:pks[pks.length>>1],max:pks[pks.length-1]};
}catch(e){rec('threw',false,String(e&&e.stack||e))}if(!fin0){fin0=1;finish()}})()})();
