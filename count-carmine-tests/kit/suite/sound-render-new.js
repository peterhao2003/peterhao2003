/* The sounds given on 2026-12-22 to the names that had been silent (the ocean quest and its bosses, the climb islands, the bow's quiver,
   one move per weapon, the chest scene, the key settings, the Details button): each is rendered offline, dry (no limiter, so the numbers are
   the recipe's own), and measured: every sample finite, a peak between 0.05 and 0.85, a length between 0.03 and 3 s, no offset.
   A recipe that is silent, endless or far too loud fails here. The last check plays 30 loud sounds at once through the real master chain. */
const ONLY=['oq_','oqv_','oqc_','oqs_','oqh_','ck_','bq_','dz_','hn_','sg_','qf_','ps_','hd_',
 /* and the sounds of the moments that asked for nothing (sound-moments.js) that sit in older families */
 'tri_twister','tri_tide_land','tri_aegis_down','sr_tear','rm_crumble','c_smash_leap',
 /* and the six older moments (the sixth, oqc_claw_land, is in the oqc_ family above) */
 'm_rock_break','m_bone_fall','m_whirl_cut','water_shot_plip','m_skull_out'];
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
/* magnitude spectrum of n samples (n a power of two), Hann window */
function spec(x,o,n){const re=new Float64Array(n),im=new Float64Array(n);for(let i=0;i<n;i++)re[i]=(x[o+i]||0)*(.5-.5*Math.cos(2*Math.PI*i/(n-1)));
 for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t}}
 for(let len=2;len<=n;len<<=1){const a=-2*Math.PI/len,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let k=0;k<len/2;k++){const ur=re[i+k],ui=im[i+k],vr=re[i+k+len/2]*cr-im[i+k+len/2]*ci,vi=re[i+k+len/2]*ci+im[i+k+len/2]*cr;re[i+k]=ur+vr;im[i+k]=ui+vi;re[i+k+len/2]=ur-vr;im[i+k+len/2]=ui-vi;const nr=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=nr}}}
 const m=new Float64Array(n/2);for(let i=0;i<n/2;i++)m[i]=Math.hypot(re[i],im[i]);return m}
/* every recipe gets its own slot (its length + 0.4 s, + 2.2 s of hall when it has echo) in ONE long mono render at 32 kHz, then each slot is
   measured on its own; the last slot holds the stack test through the real master chain. The page waits for the render with short timers
   and a little CPU work each, so headless Chrome's virtual clock cannot race ahead to the end of its budget while audio renders */
const SR=32000;
function meas(name,x,sr){const n=x.length;let fin=true,pk=0,sum=0,ss=0,pi=0;
 for(let i=0;i<n;i++){const v=x[i];if(!isFinite(v))fin=false;const a=Math.abs(v);if(a>pk){pk=a;pi=i}}
 let end=0;for(let i=n-1;i>=0;i--)if(Math.abs(x[i])>pk*.01){end=i;break}   /* the sound ends when it is 40 dB below its peak */
 for(let i=0;i<=end;i++){sum+=x[i];ss+=x[i]*x[i]}const rms=Math.sqrt(ss/Math.max(1,end+1)),dc=Math.abs(sum/Math.max(1,end+1));
 /* loudest 50 ms block, and the spectral centroid there (2048 points) */
 const bl=Math.floor(sr*.05);let bi=0,be=0;for(let i=0;i+bl<=end+1;i+=bl>>1){let e=0;for(let j=i;j<i+bl;j++)e+=x[j]*x[j];if(e>be){be=e;bi=i}}
 const N=2048,o=Math.max(0,Math.min(n-N,bi+(bl>>1)-N/2)),sp=spec(x,o,N);let fs=0,ms=0;for(let i=1;i<N/2;i++){fs+=i*sr/N*sp[i];ms+=sp[i]}
 return{name,fin,pk,len:end/sr,att:pi/sr,rms,db:20*Math.log10(Math.max(1e-9,rms)),dc:dc/Math.max(1e-9,rms),cen:ms>0?fs/ms:0}}
let fin0=0;const T0=performance.now();
(async()=>{try{
 const names=Object.keys(SFX).filter(n=>ONLY.some(p=>n===p||n.startsWith(p))),sr=SR,res=[],bad=[];out.data.count=names.length;SN.novar=true;
 const at=[],ln=[];let T=0;for(const n of names){at.push(T);const l=Math.ceil((snLen(SFX[n])+(SFX[n].rv?2.2:.4))*10)/10;ln.push(l);T+=l}
 const st=T;T+=3;const c=new OfflineAudioContext(1,Math.floor(sr*T),sr),dry=snChain(c,true),wet=snChain(c,false);out.data.audioSecs=T;
 names.forEach((n,i)=>{try{snVoice(c,dry.bus,dry.rvi,SFX[n],1,1,0,at[i])}catch(e){res[i]={name:n,err:String(e)}}});
 /* the live master chain: 30 loud sounds stacked at once never go past 0.95 */
 ['bomber_boom','m_smash','c_nova','hit_heavy','air_smash','thunder_strike','skill_quake','c_smash','mini_roar_golem','boss_intro'].forEach(k=>{for(let j=0;j<3;j++)snVoice(c,wet.bus,wet.rvi,SFX[k],1,1,0,st+j*.01)});
 let buf=null,er=null,k=0,junk=0;c.startRendering().then(b=>{buf=b},e=>{er=String(e)});
 for(;k<40000&&!buf&&!er;k++){for(let j=0;j<1e7;j++)junk+=j&7;await new Promise(r=>setTimeout(r,2))}
 out.data.waits=k;if(!buf)throw new Error('the render did not finish: '+(er||'timeout'));
 const d=buf.getChannelData(0);out.data.t=performance.now()-T0;
 names.forEach((n,i)=>{if(res[i])return;res[i]=meas(n,d.subarray(Math.floor(at[i]*sr),Math.floor((at[i]+ln[i])*sr)),sr)});
 for(const q of res)if(q.err||!q.fin||!(q.pk>=.05&&q.pk<=.85)||!(q.len>=.03&&q.len<=3)||!(q.dc<.2))bad.push(q);
 rec('the families that were silent, and the moments that asked for nothing, hold 160 recipes or more',names.length>=160,{n:names.length});
 rec('each of them renders: finite, peak 0.05..0.85, length 0.03..3 s, no offset ('+names.length+' recipes)',names.length>0&&!bad.length,bad.slice(0,8));
 out.data.log=['name                      secs   peak  att    rms dB  centroid Hz'].concat(res.map(q=>q.err?q.name+' ERR '+q.err:(q.name.padEnd(24)+(q.len.toFixed(2)).padStart(6)+(q.pk.toFixed(2)).padStart(7)+(q.att.toFixed(2)).padStart(6)+(q.db.toFixed(1)).padStart(9)+Math.round(q.cen).toString().padStart(11)+(q.dc>.1?'  dc '+q.dc.toFixed(2):''))));
 const t=document.createElement('pre');t.id='__tab';
 t.textContent='name                      secs   peak  att    rms dB  centroid Hz\n'+res.map(q=>q.err?q.name+' ERR '+q.err:(q.name.padEnd(24)+(q.len.toFixed(2)).padStart(6)+(q.pk.toFixed(2)).padStart(7)+(q.att.toFixed(2)).padStart(6)+(q.db.toFixed(1)).padStart(9)+Math.round(q.cen).toString().padStart(11)+(q.dc>.1?'  dc '+q.dc.toFixed(2):''))).join('\n');
 document.body.appendChild(t);
 const pks=res.filter(q=>!q.err).map(q=>q.pk).sort((a,b)=>a-b);out.data.peak={min:pks[0],med:pks[pks.length>>1],max:pks[pks.length-1]};
 let mp=0,fin=true;for(let i=Math.floor(st*sr);i<d.length;i++){if(!isFinite(d[i]))fin=false;mp=Math.max(mp,Math.abs(d[i]))}
 rec('30 loud sounds stacked through the master limiter stay below 0.95 (no clipping)',fin&&mp<.95&&mp>.2,{mp,fin});out.data.stackPeak=mp;
}catch(e){rec('threw',false,String(e&&e.stack||e))}if(!fin0){fin0=1;finish()}})()})();
