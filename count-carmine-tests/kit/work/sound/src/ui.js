/* ---------- sound controls: the "Sound: on/off" button under the game, the O key, and the camp's Sound tab with every recipe and a play button ---------- */
const snGroup=n=>{const r=SFX[n];if(r&&r.g)return r.g;for(const [t,ks] of SNG)for(const k of ks.split(' '))if(k.endsWith('_')?n.startsWith(k):n===k)return t;return'More sounds'};
/* how long a recipe sounds, in seconds (its longest layer, with repeats and delays) */
const snLen=r=>{let d=0;if(r&&Array.isArray(r.L))for(const L of r.L)d=Math.max(d,(+L.t||0)+((L.n|0)>1?((L.n|0)-1)*(+L.s||0):0)+(+L.d||.2));return d};
const SNTX=()=>'Game sounds are '+(SN.on?'on':'off')+'. Press O at any time to switch them on or off. These settings are kept in this browser only.';
function snSet(on){SN.on=!!on;snSave();
 if(SN.on){snWake();snPlay('ui_click',{},true)}
 else{const c=SN.ctx;SN.gq=null;if(c){for(const q of SN.vox)snKill(q,c.currentTime);SN.vox=[];try{const pr=c.suspend();if(pr&&pr.catch)pr.catch(()=>{})}catch(e){}}}
 snLive();snBtn();if(menuOpen&&mtab==='sound'){snCtl();$('sn-i').textContent=SNTX()}}
function snVol(v){SN.vol=Math.min(1,Math.max(0,+v||0));const c=SN.ctx;if(c&&SN.bus)try{SN.bus.gain.setTargetAtTime(snGain(),c.currentTime,.03)}catch(e){}}
function snBtn(){const b=$('snb');if(!b)return;b.textContent=SN.on?'Sound: on':'Sound: off';b.setAttribute('aria-pressed',SN.on?'true':'false')}
/* a play button of the list: makes the audio if need be and plays at once, even while game sound is switched off */
function snTry(name){snWake(true);const c=SN.ctx;if(!c)return;if(c.state==='running')snPlay(name,{},true);else try{c.resume().then(()=>snPlay(name,{},true),()=>{})}catch(e){}}
/* "Play all" of a family: one after another, each when the last has rung out; it stops when the tab is left or another button is pressed */
function snSeq(list){const tok={};SN.gq=tok;let i=0;const nx=()=>{if(SN.gq!==tok||!menuOpen||mtab!=='sound'||i>=list.length){if(SN.gq===tok){SN.gq=null;snMark('')}return}
 const n=list[i++];snTry(n);snMark(n);setTimeout(nx,Math.min(3,snLen(SFX[n]))*1000+350)};nx()}
function snMark(n){const m=$('tab-sound');if(!m||!m.querySelectorAll)return;m.querySelectorAll('.snr.pl').forEach(e=>e.classList.remove('pl'));const e=n&&m.querySelector('.snr[data-n="'+n+'"]');if(e)e.classList.add('pl')}
function snCtl(){const b=$('sn-on');b.textContent=SN.on?'Sound: on':'Sound: off';b.className=SN.on?'on':'';b.setAttribute('aria-pressed',SN.on?'true':'false');
 $('sn-v').value=Math.round(SN.vol*100);$('sn-vt').textContent=Math.round(SN.vol*100)+'%'}
function snFilter(){const q=String(SN.q||'').trim().toLowerCase(),m=$('sn-l');if(!m||!m.querySelectorAll)return;let k=0;
 m.querySelectorAll('.sng').forEach(g=>{let any=0;g.querySelectorAll('.snr').forEach(r=>{const on=!q||r.dataset.n.includes(q)||r.textContent.toLowerCase().includes(q);r.hidden=!on;if(on){any=1;k++}});g.hidden=!any});
 $('sn-c').textContent=q?k+' of '+Object.keys(SFX).length+' match':''}
function snRender(){
 const names=Object.keys(SFX),fam={};for(const n of names)(fam[snGroup(n)]=fam[snGroup(n)]||[]).push(n);
 const order=SNG.map(g=>g[0]).concat(Object.keys(fam).filter(t=>!SNG.some(g=>g[0]===t)));
 $('sn-i').textContent=(SN.ctx?'':'Sound starts with your first key or click. ')+SNTX();
 $('sn-lh').innerHTML='Sound list <span class="nt">'+names.length+' sounds · press &#9654; to hear one, and tell us its name to change it</span>';
 $('sn-l').innerHTML=order.filter(t=>fam[t]).map(t=>'<div class="sng"><h3>'+esc(t)+' <span class="nt">'+fam[t].length+'</span><button data-sng="'+esc(t)+'">Play all</button></h3><div class="sngr">'
  +fam[t].map(n=>'<div class="snr" data-n="'+esc(n)+'"><button data-snp="'+esc(n)+'" aria-label="Play '+esc(n)+'">&#9654;</button><span><code>'+esc(n)+'</code> <i>'+snLen(SFX[n]).toFixed(2)+' s</i><small>'+esc(SFX[n].w||'')+'</small></span></div>').join('')+'</div></div>').join('');
 snCtl();snFilter()}
$('tab-sound').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 /* these buttons are the Sound tab's own: they stop here, so the camp does not redraw the list under the pointer */
 if(d.snp){e.stopPropagation();SN.gq=null;snTry(d.snp);snMark(d.snp)}
 else if(d.sng){e.stopPropagation();snSeq(Object.keys(SFX).filter(n=>snGroup(n)===d.sng))}
 else if(b.id==='sn-stop'){e.stopPropagation();SN.gq=null;snMark('');const c=SN.ctx;if(c){for(const q of SN.vox)snKill(q,c.currentTime);SN.vox=[]}}
 else if(b.id==='sn-on'){e.stopPropagation();snSet(!SN.on)}});
$('sn-v').addEventListener('input',e=>{snVol(e.target.value/100);$('sn-vt').textContent=Math.round(SN.vol*100)+'%'});
$('sn-v').addEventListener('change',()=>{snSave();snTry('ui_click')});
$('sn-q').addEventListener('input',e=>{SN.q=e.target.value;snFilter()});
/* the bar button lets go of the focus after a mouse click, so Space and Enter go on playing the game instead of pressing it again */
$('snb').addEventListener('click',e=>{snSet(!SN.on);if(e.detail>0)try{e.currentTarget.blur()}catch(x){}});snBtn();
/* O switches sound on and off (the game does not use O for anything else); not while typing in a box */
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const tg=e.target&&e.target.tagName;if(tg==='TEXTAREA'||tg==='INPUT')return;
 if(e.key==='o'||e.key==='O'){snSet(!SN.on);if(mode==='play'&&!menuOpen)say(SN.on?'Sound on':'Sound off',1.2)}});
/* the camp unrolling and closing: watched on the menu itself, so every way of opening or closing it sounds the same */
if(typeof MutationObserver==='function')new MutationObserver(()=>{const h=$('menu').hidden;if(h===SN.mh)return;SN.mh=h;sfx(h?'ui_close':'ui_open')}).observe($('menu'),{attributes:true,attributeFilter:['hidden']});
/* menu sounds: a capture listener hears each click before the camp acts on it, so it can tell a tab change from a refusal
   (gear is locked while foes remain, too few skill points or iron, all slots full, the hero busy, the forge cannot work) */
function snDeny(d){try{
 if(!campFull()&&GEARK.some(k=>d[k]!==undefined))return true;
 if(d.forge)return!canForge(+d.forge);
 if(d.enh!==undefined)return!canEnh(+d.enh);
 if(d.w!==undefined)return!!(P.act||P.sk0)||!carried().includes(+d.w);
 if(d.s){const l=P.sk[d.s];return!(P.sp>=scost(l)&&l<10)}
 if(d.p)return!P.pk.includes(d.p)&&P.pk.length>=2;
 if(d.r)return!P.eq.includes(d.r)&&P.eq.length>=relCap();
 if(d.pu){const l=P.pls[d.pu]||1;return!(P.sp>=pcost(l)&&l<5)}
 if(d.shu){const l=SAVE.shs[d.shu]|0;return!(l>0&&l<5&&P.sp>=pcost(l))}
 if(d.aru)return!(armLv(d.aru)<ARUP&&SAVE.mat.iron>=ARCOST);
 return false}catch(e){return false}}
$('menu').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled||!menuOpen||campBusy())return;const d=b.dataset;
 if(d.snp||d.sng||b.id==='sn-stop'||b.id==='sn-on')return;   /* the Sound tab's own buttons */
 if(b.id==='go'||b.id==='stay'||d.sv==='cont'||d.sv==='quit')return;   /* these close the camp: ui_close plays */
 sfx(d.tab?(d.tab!==mtab?'ui_tab':'ui_click'):snDeny(d)?'ui_deny':'ui_click')},true);
$('title').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.disabled)sfx('ui_click')},true);
