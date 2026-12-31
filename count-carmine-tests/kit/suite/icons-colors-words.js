/* simple icons, colors that mean something, simple words (the owner, 2026-12-23: "also try to simpfy words for the ui", "also revamp the icons ... simple icons",
   "also for the ui can you use more colors to symbize things"). Block ic.
   Checked here: everything the menus can show has a picture of its own, on a blot of water color in the hue its table names; the rim changes with the level; a card, a slot and a
   heading take the color of what they show; the words of a text get the color of their meaning and keys and tags stay as they are; the buttons of a kind have the
   color of that kind; no page, card, banner or hint says foe, isle or Peril; the signs of the tabs and prices are there.
   2.18.0: a second pass with the hero in the whole leather set; the four leather pieces and the hide are named in the list of pictures and their tiles' colours are checked */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.requestAnimationFrame=()=>0;
 const RK=Object.keys(RC),fresh=o=>{o=o||{};localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.oq=o.oq===undefined?4:o.oq;for(const k in SAVE.wf)SAVE.wf[k]=o.few?(+k?0:1):1;SAVE.races=o.few?[]:RK.slice();SAVE.race='human';SAVE.wl=o.few?[0]:[0,1];SAVE.ar={};SAVE.aw=[];
  SAVE.shs=o.few?{}:{std:1,thr:2,lng:5};SAVE.she=o.few?'':'thr';SAVE.perks=o.few?[]:Object.keys(PK);SAVE.relics=o.few?[]:Object.keys(RL);if(!o.few)for(const k of AWP||['helm','chest','legs','boots']/* the plate set: one piece per place (2.18.0 has leather too) */){SAVE.ar[k]=1;SAVE.aw.push(k)}if(AWP&&!o.few)SAVE.mat.leather=12;SAVE.dsel=1;DIFF=2;save();startPlay();cut=null;P.w=0;P.sp=9;SAVE.mat.iron=40;SAVE.mat.wood=40;stats();P.on=true;enemies=[];cleared=true;draw()};
 const px=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data,hash=d=>{let h=2166136261>>>0;for(let i=0;i<d.length;i++){h^=d[i];h=Math.imul(h,16777619)>>>0}return h.toString(36)};
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hue=c=>{const [r,g0,b]=c.map(v=>v/255),mx=Math.max(r,g0,b),d=mx-Math.min(r,g0,b);if(d<.001)return[0,0];return[60*(mx===r?((g0-b)/d+6)%6:mx===g0?(b-r)/d+2:(r-g0)/d+4),d/mx]};
 /* 2.18.0: two passes: the hero in plate (as before, its names unchanged), then in the whole leather set */
 const rec0=rec,out0=out,LEA=typeof ARL!=='undefined'&&typeof LTH!=='undefined';let AWP=null;
 for(const [tag,AW] of [['',null],['in the leather set: ',['lhelm','lchest','llegs','lboots']]]){
 if(tag&&!LEA){rec0(tag+'the build has the leather armor',false);continue}
 const rec=(n,ok,info)=>rec0(tag+n,ok,info),out={data:tag?(out0.data[tag]={}):out0.data};AWP=AW;try{if(menuOpen)closeMenu()}catch(e){}pending=false;
 fresh();if(tag)rec('he wears the four leather pieces',JSON.stringify(SAVE.aw)===JSON.stringify(AW)&&P.ltn===4,{aw:SAVE.aw,ltn:P.ltn});
 /* 1. a picture for everything, on a tile of its color */
 const kinds={skill:SK.map(q=>q.k),weapon:[0,1,2,3,4,5,6,7],shield:Object.keys(SH),perk:Object.keys(PK),relic:Object.keys(RL),armor:Object.keys(AR),race:RK,boon:Object.keys(BOONS),isle:['clear','survive','totems','chase','goblin','climb','rest','mini','boss','clear!','survive!','totems!','chase!','goblin!'],diff:[0,1,2,3]};
 const LTP=LEA?['armor lhelm','armor lchest','armor llegs','armor lboots','mat leather']:[],tile={};if(LEA&&ICS['mat:leather'])kinds.mat=['leather'];   /* 2.18.0: the hide's picture joins the list; the four leather pieces are in it through AR */
 {const none=[],wrong=[],dup=[],rim=[],sym={},T0=HTMLCanvasElement.prototype.toDataURL;let last=null,n=0;HTMLCanvasElement.prototype.toDataURL=function(){if(this.width===176&&this.height===176)last=px(this).slice();return T0.apply(this,arguments)};
  try{for(const k in kinds)for(const id of kinds[k]){const el=String(id).endsWith('!'),q=ICS[k+':'+(el?id.slice(0,-1):id)];n++;if(!q){none.push(k+' '+id);continue}
    for(const l of [0,1,2,3,5,10])for(let r=0;r<3;r++)delete ICN[k+':'+id+':'+r];last=null;const u=icon(k,id,0);if(!/^data:image\/png/.test(u)||!last){none.push(k+' '+id);continue}
    /* the ring outside the symbol: at least 45% of its painted dots have the hue of the table (greys have none) */
    const C=hue(rgb(ICH[el?'bad':q[0]][1]));let m=0,mm=0;for(let y=0;y<176;y++)for(let x=0;x<176;x++){const i=(y*176+x)*4,r=Math.hypot(x-87.5,y-87.5)/4;if(r<13.5||r>18.5||last[i+3]<=40)continue;mm++;const h=hue([last[i],last[i+1],last[i+2]]),dh=Math.abs(h[0]-C[0]);if(h[1]>.12&&Math.min(dh,360-dh)<30)m++}if(mm<2500||C[1]>.25&&m<mm*.45)wrong.push([k,id,mm,+(m/mm).toFixed(2)]);tile[k+' '+id]=[q[0],ICH[q[0]][1],mm,+(m/mm).toFixed(2)];
    if(ICM[u]!==icInk(el?'bad':q[0]))wrong.push([k,id,'words '+ICM[u]]);
    if(k!=='isle'&&k!=='diff'){UINB=1;let c;try{c=icon(k,id,0)}finally{UINB=0}const h=hash(px(c));if(sym[h])dup.push(sym[h]+' = '+k+' '+id);sym[h]=k+' '+id}
    if(ICLV[k]){const a=icon(k,id,0),b=icon(k,id,ICLV[k][0]),c=icon(k,id,ICLV[k][1]);if(a===b||b===c||a===c)rim.push(k+' '+id)}}}
  finally{HTMLCanvasElement.prototype.toDataURL=T0}
  out.data.icons=n;rec('everything the menus can show has a picture ('+n+')',n>75&&!none.length,none);rec('its tile and its words have the color of the table',!wrong.length,wrong.slice(0,8));rec('no symbol is used for two things',!dup.length,dup);rec('the rim shows the level: none, silver, gold',!rim.length,rim);
  if(LEA){const all=Object.keys(kinds).flatMap(k=>kinds[k].map(id=>k+' '+id)),miss=LTP.filter(k=>!all.includes(k)||!tile[k]||none.includes(k)),off=LTP.filter(k=>tile[k]&&(wrong.some(w=>w[0]+' '+w[1]===k)||!(tile[k][2]>=2500)));out.data.leatherTiles=LTP.map(k=>[k].concat(tile[k]||['no picture']));
   rec('the four leather pieces and the hide are in the list "a picture for everything", each with a picture',!miss.length,miss);rec('their tiles have their colours (the ring in the hue the table names) and their words the ink of that colour',!off.length,[off,out.data.leatherTiles]);
   rec('the hide has its small sign too',/^<img class="uc" alt="" src="data:image\/png/.test(icU('leather')),String(icU('leather')).slice(0,60))}
  else rec0('the build has the leather armor (its pictures are looked for)',false)}
 {const bad=[];for(const k in ICU){const u=icU(k);if(!/^<img class="uc" alt="" src="data:image\/png/.test(u))bad.push(k)}rec('every small sign is painted',!bad.length&&Object.keys(ICU).length>15,bad)}
 /* 2. the color goes from the picture to the card, the slot and the heading */
 {const c=card(icon('perk','vamp',1),'Perk','Test','Text',''),s=slot('Shield',icon('shield','thr',1),'X');rec('a card and a slot take the color of their picture',c.includes('--h:'+icInk('hp'))&&s.includes('--h:'+icInk('def')),{c:c.slice(0,120),s:s.slice(0,120)});
  const st=document.documentElement.style,b=Object.keys(ICH).filter(k=>st.getPropertyValue('--i-'+k)!==icInk(k));rec('the style sheet knows the same colors',!b.length,b);
  openMenu('inv');const H={};for(const h of document.querySelectorAll('#tab-inv h3'))H[h.firstChild.textContent.trim()]=h.style.getPropertyValue('--h');closeMenu();out.data.heads=H;rec('headings have the color of what they hold',H.Weapons===icInk('atk')&&H.Shields===icInk('def')&&H.Perks===icInk('mag')&&H.Relics===icInk('gold'),H)}
 /* 3. words with a meaning, numbers, keys */
 {const h=uiCw('+25 max health. <kbd>G</kbd> skill: 5% less damage, more damage <b title="health 5">dash</b>'),w=(c,t)=>h.includes('<i class="w-'+c+'">'+t+'</i>');
  rec('words get the color of their meaning, numbers stand out, tags and keys stay',w('hp','health')&&w('mag','skill')&&w('def','less damage')&&w('atk','damage')&&w('spd','dash')&&h.includes('<i class="wn">+25</i>')&&h.includes('<i class="wn">5%</i>')&&h.includes('<kbd>G</kbd>')&&h.includes('<b title="health 5">'),{h});
  const t=sgTx('<kbd>G</kbd> Lunge · hold <kbd>G</kbd> Charge');rec('a key cap in a text is left alone with the usual keys',t==='<kbd>G</kbd> Lunge · hold <kbd>G</kbd> Charge',{t})}
 /* 4. buttons of a kind have one color */
 {const src=b=>getComputedStyle(b).borderImageSource,V=k=>{const e=document.createElement('button');e.style.cssText='border:5px solid;border-image:var(--u-'+k+') 36 fill';$('menu').appendChild(e);const s=src(e);e.remove();return s},R={},want={'[data-s]':'bgd','[data-w]:not(.on)':'bgn','[data-boon]':'bgn','[data-route]':'btv','#go':'bgn'};
  fresh();pending=true;BOFF={ids:rollBoons(3),done:null};if(typeof offerRoutes==='function')offerRoutes();
  for(const tab of ['next','inv','skills','race']){try{openMenu(tab)}catch(e){continue}for(const q in want){const b=document.querySelector('#menu .tab:not([hidden]) '+q+',#menu '+q);if(b&&b.offsetParent!==null&&!(q in R))R[q]=src(b)===V(want[q])||(b.disabled?'off':src(b).slice(0,20))}closeMenu()}
  out.data.buttons=R;rec('buttons of a kind have the color of that kind',R['[data-s]']===true&&!Object.keys(R).filter(k=>R[k]!==true).length&&Object.keys(R).length>=3,R)}
 /* 5. no text says foe, isle or Peril */
 {const BAD=/\b(foes?|isles?|peril)\b/i,bad=[],look=(n,t)=>{const m=String(t).match(new RegExp('.{0,40}'+BAD.source+'.{0,40}','i'));if(m)bad.push([n,m[0]])};let n=0;
  for(const few of [0,1]){fresh({few,oq:few?0:4});for(const cl of [true,false]){cleared=cl;for(const t of ['inv','skills','race','run','save','sound','forge','shop']){try{openMenu(t);showMenu()}catch(e){continue}const e=$('tab-'+(t==='forge'?'forge':t));n++;look(t,(e||$('menu')).textContent);look('note',$('menu').textContent.slice(0,600));closeMenu()}}}
  look('how to play',$('helptx').textContent);look('ocean help',oqHelpHTML());
  for(const v of ['','saves','diff','first','how']){toTitle();TS.view=v;renderTitle();n++;look('title '+v,$('title').textContent)}
  for(const w of WP)look('weapon',w.info);for(const k in PK)look(k,PK[k].d);for(const k in RL)look(k,RL[k].d);for(const k in SH)look(k,SH[k].d);for(const k in RC)look(k,RC[k].d);for(const k in BOONS)look(k,BOONS[k].d+' '+BOONS[k].x.join(' '));for(const k in GOALS)look(k,GOALS[k]);for(const k in HZN)look(k,HZN[k]);for(const k in EVN)look(k,EVN[k]);for(const a of SGACT)look('key',a.n||a[1]);
  const S0=[...document.scripts].map(s=>s.textContent).join('\n'),re=/\b(?:say|hintOnce|prompt)\(/g;let m,q=0;while((m=re.exec(S0))){const s=S0.slice(m.index,m.index+320),L=s.match(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/g)||[];for(const l of L.slice(0,3))if(/ /.test(l)){q++;look('banner',l)}}
  out.data.pages=n;out.data.banners=q;rec('no page, card, banner or hint says foe, isle or Peril',!bad.length&&n>20&&q>60,{bad:bad.slice(0,10),n,q})}
 /* 6. the tabs carry their signs, prices their sign */
 {const no=[];for(const k of ['next','shop','forge','inv','skills','race','run','save','sound','admin'])if(!document.querySelector('#tb-'+k+' img.ti'))no.push(k);rec('every tab has its sign',!no.length,no);
  rec('a price shows its sign and its number',/<img[^>]*>/.test(uiSP(4))&&/4 SP/.test(uiSP(4).replace(/<[^>]*>/g,''))&&/10 iron/.test(uiFe(10).replace(/<[^>]*>/g,''))&&/<img/.test(uiFe(10)),{a:uiSP(4).replace(/src="[^"]*"/,''),b:uiFe(10).replace(/src="[^"]*"/,'')})}
 }
}catch(e){out.steps.push({name:'the test ran to its end',ok:false,info:String(e&&e.stack||e)})}
finish()})();
