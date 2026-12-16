/* rs: the engine's "one moment, one sound" rule with a live AudioContext, the click sounds (one name per click), and that every recipe is listed once in the Sound tab */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const tick=ms=>new Promise(r=>setTimeout(r,ms||0));
(async()=>{try{
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
 SN.on=true;snWake(true);for(let i=0;i<50&&!(SN.ctx&&SN.ctx.state==='running');i++){try{SN.ctx&&SN.ctx.resume()}catch(e){}await tick(20)}snLive();if(SN.ctx&&SN.bus)SN.live=true;   /* headless Chrome keeps the context suspended: sounds are still built and scheduled, which is what is checked */
 rec('an audio context exists (the rest needs it)',SN.live,{st:SN.ctx&&SN.ctx.state});
 /* only the names these checks play: the game's own frame loop may sound a foe meanwhile */
 const ours=new Set(['hero_heal','sp_gain','island_clear','zone_burst','m_land','race_unlock','perk_unlock','c_death']);
 const vn=()=>SN.vox.filter(q=>q.end>SN.ctx.currentTime&&ours.has(q.n)).map(q=>q.n);const clr=()=>{const c=SN.ctx;for(const q of SN.vox)snKill(q,c.currentTime);SN.vox=[];SN.last={}};
 if(SN.live){
  if(typeof rsCov==='function'){
  clr();await tick(80);sfx('hero_heal');sfx('sp_gain');sfx('island_clear');rec('an island won: the heal and SP sounds asked for just before are cut, island_clear plays',vn().join()==='island_clear',vn());
  clr();await tick(80);sfx('island_clear');const a=snPlay('hero_heal',{},false);rec('a heal asked for right after island_clear is left out',!a&&vn().join()==='island_clear',vn());
  await tick(120);rec('a heal 120 ms later plays again',snPlay('hero_heal',{},false)===true,vn());
  clr();await tick(80);sfx('hero_heal');rec('a heal on its own (a rest stop, a potion) plays',vn().includes('hero_heal')&&!vn().includes('island_clear'),vn());
  clr();await tick(80);sfx('island_clear');snPlay('hero_heal',{},true);rec('the Sound tab\'s play button is never left out',vn().includes('hero_heal'),vn());
  clr();await tick(80);sfx('zone_burst');sfx('m_land',{k:'golem'});sfx('zone_burst');rec('a mini boss landing carries its circle\'s burst',vn().join()==='m_land',vn());
  clr();await tick(80);sfx('race_unlock');sfx('perk_unlock');sfx('c_death');rec('the Count\'s fall carries his unlock jingles',vn().join()==='c_death',vn());
  clr();await tick(80);sfx('zone_burst');rec('a zone burst on its own plays',vn().join()==='zone_burst',vn());}
  /* clicks: one sound per click, the click sound only when the action has none of its own */
  const heard=[];const sf0=sfx;sfx=(n,o)=>{heard.push(n);return sf0(n,o)};
  setupStage(5);cut=null;enemies=[];clearStage();P.sp=99;openMenu('inv');await tick(20);
  const per={},multi=[],none=[];
  for(const tb of ['inv','skills','race','run','next']){$('tb-'+tb).click();await tick(5);
   for(let i=0;i<14;i++){const bs=[...document.querySelectorAll('#tab-'+tb+' button')].filter(b=>!b.disabled&&b.offsetParent!==null&&b.id!=='go'&&b.id!=='stay'&&b.dataset.sv===undefined);const b=bs[i];if(!b)break;
    heard.length=0;b.click();await tick(5);const k=(tb+': '+(b.textContent||'').trim().slice(0,24)+' '+JSON.stringify(b.dataset)).slice(0,80);per[k]=heard.slice();if(heard.length>1)multi.push([k,heard.slice()]);if(!heard.length)none.push(k);if(!menuOpen)openMenu(tb)}}
  out.data.per=per;rec('every camp button plays exactly one sound per click',!multi.length&&!none.length,{multi:multi.slice(0,8),none:none.slice(0,8)});
  heard.length=0;$('tb-skills').click();await tick(5);rec('a tab change still plays ui_tab',heard.join()==='ui_tab',heard);
  sfx=sf0;}
 /* the Sound tab lists every recipe once */
 openMenu('sound');await tick(5);const rows=[...document.querySelectorAll('#sn-l .snr')].map(r=>r.dataset.n);
 rec('the Sound tab lists every recipe once ('+Object.keys(SFX).length+')',rows.length===Object.keys(SFX).length&&new Set(rows).size===rows.length,{rows:rows.length});
 const gr=[...document.querySelectorAll('#sn-l .sng h3')].map(h=>h.firstChild.textContent.trim()+' '+h.querySelector('.nt').textContent);out.data.groups=gr;
 const big=gr.filter(t=>+t.split(' ').pop()>60);rec('no family holds more than 60 sounds',!big.length,big);
 rec('no family called More sounds',!gr.some(t=>t.startsWith('More sounds')),gr);
 const fo=gr.map(t=>t.replace(/ \d+$/,''));rec('the mini bosses, finishers, executions and journeys each have their families, in order',fo.indexOf('Mini boss: Gorrak the Warlord')>fo.indexOf('Mini boss: any of the six')&&fo.indexOf('Finishing moves: axe')>fo.indexOf('Menus')&&fo.includes('Journeys: the snow pass')&&fo.includes('Executions: The Quarry Golem'),fo);
 const famOf=n=>{const r=document.querySelector('#sn-l .snr[data-n="'+n+'"]');return r&&r.closest('.sng').querySelector('h3').firstChild.textContent.trim()};
 for(const [n,f] of [['m_ray','Mini boss: Archmage Velisca'],['mini_roar_golem','Mini boss: The Quarry Golem'],['m_blink_necro','Mini boss: Mortis the Necromancer'],['m_land','Mini boss: any of the six'],['tel_red','Warnings: blue, red and purple'],['boss_intro','Count Carmine'],['fin_spear_jab','Finishing moves: spear'],['fin_count_earth','Finishing moves: on Count Carmine'],['exe_bite','Executions: shared, and Count Carmine\'s'],['jn_eagle_cry','Journeys: the mountain climb'],['jn_wind','Journeys: shared by every trip']])rec(n+' is listed under '+f,famOf(n)===f,famOf(n));
 for(const [q,want] of [['spear finisher','fin_spear_jab'],['golem execution','exe_gol_crash'],['snow pass','jn_snow_step'],['heartbeat','hero_low_health'],['Finishing moves: bow','fin_bow_hit'],['golem roar','mini_roar_golem'],['duelist feint','m_feint']]){
  $('sn-q').value=q;$('sn-q').dispatchEvent(new Event('input'));const vis=[...document.querySelectorAll('#sn-l .snr')].filter(r=>!r.hidden).map(r=>r.dataset.n);
  rec('searching "'+q+'" finds '+want,vis.includes(want),{n:vis.length})}
 $('sn-q').value='';$('sn-q').dispatchEvent(new Event('input'));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})()})();
