/* The recorded sounds. The owner: "Btw the sound effects are horrendous." Since then most sounds play recordings, kept in ONE sound file inside the page
   (the text block smpd), cut into takes by the table SMPI. This test reads the file in the browser as the game does and checks: every take lies where the
   table says, at 44.1 and at 48 kHz; every recording a recipe asks for exists, and none lies in the file unused; a browser that cannot read the file plays the older sounds, without an
   error; the switch "Sounds: new / old" in Camp > Settings changes them and is kept with the volume. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
let busy=true;const keep=()=>{let x=0;for(let i=0;i<4e5;i++)x+=Math.sqrt(i);window.__x=x;if(busy)setTimeout(keep,1)};keep();   /* the browser's virtual clock must not run out while audio is read */
(async()=>{try{if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));   /* snBank reads the sound file only when all of the page is here */
 const again=()=>{SN.smw=null;SN.smp=null;SN.smo=0},real=Object.keys(SFX).filter(n=>SFX[n].L.some(L=>L.smp));
 rec('before the file is read, a recorded sound has its older recipe to play',real.length>200&&real.every(n=>SFX[n].A?snUse(SFX[n])===SFX[n].A:true)&&!SN.smp,{real:real.length});
 for(const sr of [44100,48000]){again();const ok=await snBank(new OfflineAudioContext(1,1,sr)),b=SN.smp;rec('the sound file is read at '+sr+' Hz',ok&&b&&b.duration>20,{ok});if(!b)continue;
  const d=b.getChannelData(0),bad=[];let n=0;for(const k in SMPI)for(const [s,l,fo] of SMPI[k]){n++;const i0=Math.round((SN.smo+s/1000)*sr),i1=Math.round((SN.smo+(s+l)/1000)*sr);let pk=0,gap=0;for(let i=i0;i<i1;i++)pk=Math.max(pk,Math.abs(d[i]||0));for(let i=i1+Math.round(.012*sr);i<i1+Math.round(.03*sr);i++)gap=Math.max(gap,Math.abs(d[i]||0));if(pk<.12||!fo&&gap>.06||i1>d.length)bad.push([k,s,+pk.toFixed(2),+gap.toFixed(3)])}   /* fo: a part of a longer recording, faded out by the game */
  rec('all '+n+' takes are where the table says, with silence after each, at '+sr+' Hz',!bad.length&&n>150,bad.slice(0,8))}
 const miss=[],used=new Set();for(const n of real)for(const L of SFX[n].L)if(L.smp){used.add(L.smp);if(!SMPI[L.smp])miss.push(n+': '+L.smp)}
 rec('every recording a recipe asks for is in the file',!miss.length,miss.slice(0,8));rec('no recording lies in the file unused',Object.keys(SMPI).every(k=>used.has(k)),Object.keys(SMPI).filter(k=>!used.has(k)));
 rec('with the file read, the recorded recipes are played',real.every(n=>snUse(SFX[n])===SFX[n]));
 rec('every recorded sound has an older recipe to stand in, made without recordings',real.every(n=>SFX[n].A&&Array.isArray(SFX[n].A.L)&&!SFX[n].A.L.some(L=>L.smp)),real.filter(n=>!SFX[n].A).slice(0,8));
 {const syn=Object.keys(SFX).filter(n=>!real.includes(n));out.data.synth=syn;rec('all but a handful of the '+Object.keys(SFX).length+' sounds play recordings',syn.length<=12,syn)}
 /* a take cut into a voice: it sounds at once, and it ends */
 {const sr=44100,c=new OfflineAudioContext(1,sr*2,sr),m=snChain(c,true);SN.novar=true;const q=snVoice(c,m.bus,null,{L:[{smp:Object.keys(SMPI)[0],v:.5}]},1,1,0,.1);SN.novar=false;const d=(await c.startRendering()).getChannelData(0);let pk=0,on=-1,end=0;for(let i=0;i<d.length;i++)pk=Math.max(pk,Math.abs(d[i]));for(let i=0;i<d.length;i++)if(Math.abs(d[i])>pk*.05){if(on<0)on=i;end=i}
  rec('a recorded layer starts within 60 ms of its time and is over when it says',pk>.05&&on/sr>=.098&&on/sr<.16&&end/sr<=q.end+.01,{pk,on:on/sr,end:end/sr,says:q.end})}
 /* the player's switch */
 openMenu('sound');const b=$('sn-set'),t0=b&&b.textContent;b.click();const o1=SN.old,t1=b.textContent,s1=JSON.parse(localStorage.getItem('cc_sound')||'{}').old,u1=snUse(SFX.hit_light)===SFX.hit_light.A;SN.old=false;snLoad();const r1=SN.old;b.click();
 rec('Camp > Settings: "Sounds: new" turns to old and back, and is kept in this browser',t0==='Sounds: new'&&o1===true&&t1==='Sounds: old'&&s1===true&&u1&&r1===true&&SN.old===false&&b.textContent==='Sounds: new'&&JSON.parse(localStorage.getItem('cc_sound')).old===false,{t0,o1,t1,s1,u1,r1,now:SN.old});
 closeMenu&&closeMenu();
 /* a key pressed while the page is still arriving: half a file is not read, the whole one is as soon as it is there */
 {again();const c=new OfflineAudioContext(1,1,44100),e=$('smpd'),all=e.textContent;let st='loading';Object.defineProperty(document,'readyState',{configurable:true,get:()=>st});e.textContent=all.slice(0,121*300);const early=await snBank(c),none=!SN.smp&&!SN.smw;e.textContent=all;st='interactive';document.dispatchEvent(new Event('DOMContentLoaded'));const late=SN.smw?await SN.smw:false;delete document.readyState;
  rec('sound started while the page is still loading: the older sounds first, the whole file once it is here',early===false&&none&&late===true&&!!SN.smp&&SN.smp.duration>20,{early,none,late,dur:SN.smp&&SN.smp.duration})}
 /* a browser that cannot read the file */
 const e=$('smpd'),keepTx=e.textContent;for(const [nm,tx] of [['garbage','QUJDREVGR0g=\n'],['nothing',''],['no base64','***']]){again();e.textContent=tx;const ok=await snBank(new OfflineAudioContext(1,1,44100));rec('a sound file that is '+nm+' is not used, and the older sounds play',ok===false&&!SN.smp&&snUse(SFX.hit_light)===SFX.hit_light.A,{ok})}
 e.textContent=keepTx;again();rec('no page error on the way',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}busy=false;finish()})()})();
