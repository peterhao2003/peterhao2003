/* the sound engine's rules: sfx() never throws and is cheap (no AudioContext at all, suspended, unknown names, 100000 calls),
   the per-name rate limit, the voice cap, settings kept in localStorage cc_sound (not in SAVE), the O key and the bar button,
   the camp's Sound tab (every recipe listed, before Admin) and the menu sounds (ui_tab, ui_click, ui_open, ui_close, ui_deny) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const tick=()=>new Promise(r=>setTimeout(r,0));
const key=k=>dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
(async()=>{try{
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
 /* (a) no AudioContext at all: the page loads with none made, and nothing throws when there is no Web Audio */
 rec('no AudioContext is made while the page loads',SN.ctx===null&&SN.live===false,{ctx:!!SN.ctx,live:SN.live});
 const AC=window.AudioContext,WAC=window.webkitAudioContext;delete window.AudioContext;delete window.webkitAudioContext;window.AudioContext=undefined;
 let thr=null;try{snWake();snWake(true);key('x');sfx('hit_light');sfx('nope_nothing');sfx();sfx(null,{x:NaN});sfx('hit_heavy',{v:'a',p:-3,x:{}});snTry('ui_click');snSet(false);snSet(true)}catch(e){thr=String(e)}
 rec('with no AudioContext: snWake, sfx and the controls never throw, and no context is made',!thr&&SN.ctx===null,{thr});
 window.AudioContext=AC;if(WAC)window.webkitAudioContext=WAC;
 let t0=performance.now();for(let i=0;i<100000;i++)sfx('hit_light',{x:i});const tOff=performance.now()-t0;
 rec('100000 sfx() calls while sound cannot play cost under 50 ms',tOff<50,{ms:tOff});out.data.ms100kOff=+tOff.toFixed(2);
 /* a context exists but is suspended (or not allowed to start): sfx stays silent and cheap */
 snWake(true);const c=SN.ctx;rec('a key or click makes the one AudioContext',!!c&&!!SN.bus,{c:!!c});
 try{await Promise.race([c.suspend(),new Promise(r=>setTimeout(r,300))])}catch(e){}snLive();
 rec('a suspended context is not live',c.state!=='running'?SN.live===false:true,{state:c.state,live:SN.live});
 thr=null;try{for(let i=0;i<1000;i++){sfx('c_nova');sfx('zzz_'+i);sfx(undefined);sfx(12,{v:-1})}}catch(e){thr=String(e)}
 rec('a suspended context, unknown names, odd options: sfx never throws',!thr,{thr});
 t0=performance.now();for(let i=0;i<100000;i++)sfx('hit_light');const tSus=performance.now()-t0;out.data.ms100kSuspended=+tSus.toFixed(2);
 rec('100000 sfx() calls with a suspended context cost under 50 ms',tSus<50,{ms:tSus});
 /* even when live (forced here: a headless page may not start audio), unknown names and the rate limit keep it cheap */
 SN.live=true;t0=performance.now();for(let i=0;i<100000;i++)sfx('no_such_sound');const tUnk=performance.now()-t0;out.data.ms100kUnknown=+tUnk.toFixed(2);
 rec('100000 sfx() calls of an unknown name while live cost under 80 ms',tUnk<80,{ms:tUnk});
 SN.vox=[];SN.last={};t0=performance.now();let made=0;for(let i=0;i<100000;i++)if(snPlay('hit_light',{},false))made++;const tRate=performance.now()-t0;out.data.ms100kRateLimited=+tRate.toFixed(2);
 rec('100000 plays of one name in a burst start only a few voices (once per 40 ms) and cost under 200 ms',made>=1&&made<=1+Math.ceil(tRate/SNRATE)&&tRate<200,{made,ms:tRate});
 thr=null;try{SN.vox=[];SN.last={};for(let i=0;i<300;i++)sfx(['hit_light','swing_sword','c_nova','hero_step','bomber_boom'][i%5],{x:i*37,v:Math.random()*2,p:.5+Math.random()})}catch(e){thr=String(e)}
 rec('live plays with x, v and p never throw',!thr,{thr});
 /* (c) the rate limit: the same name at most once per 40 ms, other names unaffected */
 SN.vox=[];SN.last={};const a1=snPlay('hit_light'),a2=snPlay('hit_light'),b1=snPlay('hit_heavy');SN.last.hit_light-=41;const a3=snPlay('hit_light');
 rec('the same sound twice within 40 ms plays once; another name or 41 ms later plays',a1&&!a2&&b1&&a3,{a1,a2,b1,a3});
 rec('the Sound tab\'s play button (force) ignores the rate limit',snPlay('hit_light',{},true),{});
 /* the voice cap: 60 different sounds at once keep at most 24 voices, and the loudest stay */
 SN.vox=[];SN.last={};const nm=Object.keys(SFX);for(let i=0;i<60;i++)snPlay(nm[i],{v:i===0?1:.05},true);
 rec('60 sounds at once keep at most '+SNMAX+' voices',SN.vox.length<=SNMAX&&SN.vox.length>=20,{n:SN.vox.length});
 rec('the voice cap drops the quietest first (a loud early sound survives)',SN.vox.some(q=>q.lv>=.5),{lv:SN.vox.map(q=>+q.lv.toFixed(2))});
 /* variants: sfx(name,{k}) picks name_k when it exists */
 SN.vox=[];SN.last={};snPlay('mini_roar',{k:'golem'},true);snPlay('mini_roar',{k:'nobody'},true);
 rec('a variant name_k is picked when it exists, else the plain name',!!SN.last.mini_roar_golem&&!!SN.last.mini_roar,{last:Object.keys(SN.last)});
 /* sfxDef adds a recipe at run time; bad ones are ignored */
 sfxDef({sn_test_beep:{w:'a test',L:[{tone:'sine',f:1000,d:.1}]},sn_bad:{w:'no layers'},sn_bad2:null});
 rec('sfxDef adds a recipe and ignores ones without layers',!!SFX.sn_test_beep&&!SFX.sn_bad&&!SFX.sn_bad2,{});
 /* (d) settings persist per browser and never go into SAVE */
 SN.live=false;snLive();snSet(false);snVol(.3);snSave();const st=JSON.parse(localStorage.getItem('cc_sound')||'null');
 rec('switching off and setting the volume is kept in localStorage cc_sound',st&&st.on===false&&Math.abs(st.vol-.3)<1e-9,{st});
 SN.on=true;SN.vol=.7;snLoad();rec('a new page load reads them back (off, 30%)',SN.on===false&&Math.abs(SN.vol-.3)<1e-9,{on:SN.on,vol:SN.vol});
 localStorage.setItem('cc_sound','{"on":"yes","vol":7}');SN.on=false;SN.vol=.3;snLoad();rec('bad stored values are ignored or clamped',SN.on===false&&SN.vol===1,{on:SN.on,vol:SN.vol});
 localStorage.setItem('cc_sound','not json');snLoad();rec('a broken cc_sound does not throw',true,{});
 save();rec('the sound settings are not in SAVE',!JSON.stringify(SAVE).includes('cc_sound')&&!('snd' in SAVE)&&!('sound' in SAVE),{});
 snSet(false);rec('while off sfx is not live, even with a running context',SN.live===false,{});
 /* the O key and the bar button */
 key('o');rec('O switches sound back on',SN.on===true&&JSON.parse(localStorage.getItem('cc_sound')).on===true,{on:SN.on});
 rec('the bar button says Sound: on',$('snb').textContent==='Sound: on'&&$('snb').getAttribute('aria-pressed')==='true',{t:$('snb').textContent});
 key('O');rec('O again switches it off; the bar button follows',SN.on===false&&$('snb').textContent==='Sound: off',{t:$('snb').textContent});
 $('snb').click();rec('a click on the bar button switches it on',SN.on===true&&$('snb').textContent==='Sound: on',{});
 rec('the Sound button sits next to Full screen',$('fs').nextElementSibling===$('snb'),{});
 const inp=$('sn-q');inp.focus();const e0=SN.on;inp.dispatchEvent(new KeyboardEvent('keydown',{key:'o',bubbles:true}));rec('typing O in a text box does not toggle sound',SN.on===e0,{});inp.blur();
 /* (e) the Sound tab: before Admin, every recipe with a play button, grouped */
 const heard=[];const sf0=window.sfx;window.sfx=(n,o)=>{heard.push(n)};
 setupStage(5);cut=null;enemies=[];clearStage();openMenu('inv');await tick();
 rec('opening the camp plays ui_open',heard.includes('ui_open'),{heard});
 heard.length=0;$('tb-skills').click();await tick();rec('changing tab plays ui_tab',heard.includes('ui_tab')&&mtab==='skills',{heard,mtab});
 heard.length=0;$('tb-skills').click();await tick();rec('pressing the tab already open plays ui_click, not ui_tab',heard.includes('ui_click')&&!heard.includes('ui_tab'),{heard});
 P.sp=0;render();const sb=document.querySelector('#sl button[data-s]');if(sb)sb.disabled=false;heard.length=0;if(sb)sb.click();await tick();
 rec('buying a skill with too few skill points plays ui_deny',!sb||heard.includes('ui_deny'),{heard,has:!!sb});
 P.sp=99;render();const sb2=document.querySelector('#sl button[data-s]');heard.length=0;if(sb2)sb2.click();await tick();
 rec('buying a skill that can be bought plays ui_click',!sb2||heard.includes('ui_click')&&!heard.includes('ui_deny'),{heard});
 /* a refusal a player can really click (the button is not disabled): taking a weapon in hand while the hero is mid attack */
 $('tb-inv').click();await tick();P.act={t:'test'};const wb=document.querySelector('#menu button[data-w]');heard.length=0;if(wb)wb.click();await tick();
 rec('switching weapon in the camp while the hero is busy plays ui_deny (a clickable refusal)',!!wb&&heard.includes('ui_deny'),{heard,has:!!wb});P.act=null;
 const tabs=[...document.querySelectorAll('[role=tab]')].map(b=>b.id);rec('the Sound tab comes right before Admin',tabs.indexOf('tb-sound')>=0&&tabs.indexOf('tb-sound')===tabs.indexOf('tb-admin')-1,{tabs});
 heard.length=0;$('tb-sound').click();await tick();rec('the Sound tab opens',mtab==='sound'&&!$('tab-sound').hidden&&heard.includes('ui_tab'),{mtab});
 const rows=[...document.querySelectorAll('#sn-l .snr')],names=Object.keys(SFX);
 rec('the Sound tab lists every recipe once ('+names.length+')',rows.length===names.length&&names.every(n=>rows.filter(r=>r.dataset.n===n).length===1),{rows:rows.length,names:names.length});
 rec('every row has a play button and a description',rows.every(r=>r.querySelector('button[data-snp]')&&r.querySelector('small').textContent.length>3),{bad:rows.filter(r=>!(r.querySelector('small')||{}).textContent).map(r=>r.dataset.n).slice(0,10)});
 const fams=[...document.querySelectorAll('#sn-l .sng h3')].map(h=>h.firstChild.textContent.trim());out.data.families=fams;
 rec('the list is grouped by family, with none left over',fams.length>=7&&!fams.includes('More sounds')||fams.includes('More sounds')&&!!SFX.sn_test_beep,{fams});
 window.sfx=sf0;SN.vox=[];SN.last={};const pb=document.querySelector('#sn-l button[data-snp="hit_heavy"]');let pthr=null;try{pb.click()}catch(e){pthr=String(e)}await tick();
 rec('a play button plays its sound (even while the camp is open)',!pthr&&(SN.ctx.state!=='running'||!!SN.last.hit_heavy),{pthr,state:SN.ctx.state});
 rec('a play button keeps the Sound tab open',menuOpen&&mtab==='sound',{});
 $('sn-q').value='parry';$('sn-q').dispatchEvent(new Event('input'));const vis=[...document.querySelectorAll('#sn-l .snr')].filter(r=>!r.hidden).map(r=>r.dataset.n);
 rec('the search box filters the list',vis.length>=2&&vis.every(n=>n.includes('parry')||SFX[n].w.toLowerCase().includes('parry')),{vis});
 $('sn-q').value='';$('sn-q').dispatchEvent(new Event('input'));
 $('sn-on').click();rec('the tab\'s on/off button switches sound',SN.on===false&&$('sn-on').textContent==='Sound: off'&&$('snb').textContent==='Sound: off',{});$('sn-on').click();
 const v=$('sn-v');v.value='40';v.dispatchEvent(new Event('input'));v.dispatchEvent(new Event('change'));
 rec('the volume slider sets and keeps the volume',Math.abs(SN.vol-.4)<1e-9&&JSON.parse(localStorage.getItem('cc_sound')).vol===.4&&$('sn-vt').textContent==='40%',{vol:SN.vol});
 window.sfx=(n,o)=>{heard.push(n)};heard.length=0;closeMenu();await tick();rec('closing the camp plays ui_close',heard.includes('ui_close'),{heard});
 window.sfx=sf0;
 /* the game still runs with sound live */
 SN.live=true;let gthr=null;try{for(let i=0;i<600;i++)step(1/120)}catch(e){gthr=String(e)}rec('the game steps 5 s with sound live',!gthr&&isFinite(P.x),{gthr});
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})()})();
