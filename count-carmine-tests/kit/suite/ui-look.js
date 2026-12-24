/* the look of the menus and bars (the owner: "could you also imrove on the ui", "i want it to look less slopy"). One design for all of it, block ui.
   Checked here: every picture the style sheet asks for is painted, and all of them differ; every small picture exists, keeps inside its plate and is
   like no other; the bars of small gold plates show the right level; the views of the isles and the portrait of the inventory are painted for
   everything there is, leave the game exactly as it was, and no weapon is cut off in the portrait; the panels of the defeat, the victory and the
   tutorial hold their words; what a victory brought stands beside the hero, never over them; the moon of the title stands only in the title */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.requestAnimationFrame=()=>0;
 /* spx (2026-12-25): the pictures only the camp's book shows are painted right after the title is up, no longer before it; the camp asks for them with spxArt() when it opens, and so does this test before it counts them. Nothing else is changed here */
 if(typeof spxArt==='function')spxArt();
 const RK=Object.keys(RC),fresh=o=>{o=o||{};localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.oq|=4;window.__srOn=1;for(let w=0;w<8;w++)SAVE.wf[w]=1;SAVE.races=RK.slice();SAVE.race=o.race||'human';SAVE.wl=[o.w||0,o.w===1?0:1];SAVE.ar={};SAVE.aw=[];for(const k of o.ar||[]){SAVE.ar[k]=1;SAVE.aw.push(k)}
  SAVE.shs={std:1,thr:1,lng:1};SAVE.she=o.she||'';SAVE.perks=Object.keys(PK);SAVE.relics=Object.keys(RL);SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;P.w=o.w||0;stats();P.on=true;enemies=[];draw()};   /* one picture first: the painters keep a few numbers of their own in P */
 const hash=d=>{let h=2166136261>>>0;for(let i=0;i<d.length;i+=3){h^=d[i];h=Math.imul(h,16777619)>>>0}return h.toString(36)};
 const px=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 const same=a=>{const m={},b=[];for(const k in a){if(m[a[k]])b.push(m[a[k]]+' = '+k);m[a[k]]=k}return b};
 /* a string of everything in the game the painters could have disturbed */
 const state=()=>JSON.stringify({P:Object.keys(P).filter(k=>typeof P[k]!=='object'&&typeof P[k]!=='function').map(k=>[k,P[k]]),sv:SAVE,S,T,cam,camY,mode,il:IZL.length,pz:PZ===null?0:1,ca:CAMPA===null?0:1,th:th===TH[CUR.th]?1:0,w:P.w,g:[g.globalAlpha,g.globalCompositeOperation,g===cv.getContext('2d')?1:0]});

 /* 1. the pictures of the style sheet */
 {const st=document.documentElement.style,css=[...document.querySelectorAll('style')].map(e=>e.textContent).join('\n'),want=[...new Set(css.match(/var\(--u-[a-z]+\d?/g)||[])].map(s=>s.slice(4)),bad=[],u={};
  for(const k of want){const v=st.getPropertyValue(k);if(!/^url\(["']?data:image\/png/.test(v)||v.length<400)bad.push(k);u[k]=v}out.data.css=want.length;
  rec('every picture the style sheet asks for is painted',want.length>=12&&!bad.length,{want,bad});rec('and no two of them are the same',!same(u).length,same(u));
  rec('nothing of the old look is left in the style sheet (see-through tiles and pastel buttons)',!/--m-card|--m-btn|--m-ok:|--m-go:/.test(css),{})}

 /* 2. the small pictures: every one there, inside its plate, like no other of its kind */
 fresh();{const got={},T0=HTMLCanvasElement.prototype.toDataURL;let last=null;HTMLCanvasElement.prototype.toDataURL=function(){if(this.width===176&&this.height===176)last=px(this).slice();return T0.apply(this,arguments)};
  const kinds={skill:SK.map(q=>q.k),weapon:[0,1,2,3,4,5,6,7],shield:Object.keys(SH),perk:Object.keys(PK),relic:Object.keys(RL),armor:Object.keys(AR),race:RK,boon:Object.keys(BOONS),isle:['clear','survive','totems','chase','goblin','climb','rest','mini','boss','clear!','survive!','totems!','chase!','goblin!']},none=[],outside=[],dup=[];let n=0;
  try{for(const k in kinds){const H1={};for(const id of kinds[k]){delete ICN[k+':'+id+':0'];last=null;const u=icon(k,id,0);n++;if(!/^data:image\/png/.test(u)||!last){none.push(k+' '+id);continue}H1[id]=hash(last);
     /* the corners of the paper stay bare, the middle is painted (a white skull may leave the paper bare: 40% of the middle is enough) */
     let c=0,m=0,mm=0;for(let y=0;y<176;y++)for(let x=0;x<176;x++){const a=last[(y*176+x)*4+3],e=Math.min(x,175-x)+Math.min(y,175-y);if(e<20&&a>8)c++;if(Math.abs(x-88)<27&&Math.abs(y-88)<27){mm++;if(a>30)m++}}if(c||m<mm*.4)outside.push([k,id,c,m/mm])}const d=same(H1);if(d.length)dup.push([k,d])}}finally{HTMLCanvasElement.prototype.toDataURL=T0}
  out.data.icons=n;rec('every small picture of the menus is painted ('+n+')',n>60&&!none.length,none);rec('each stays inside its plate with the cut corners',!outside.length,outside.slice(0,8));rec('no two of a kind are the same',!dup.length,dup)}

 /* 3. levels as small gold plates */
 {const n=h=>[(h.match(/class="o"/g)||[]).length,(h.match(/<i/g)||[]).length].join('/');
  rec('a level is shown as that many gold plates',n(uiLvOf('Level 3 of 10'))==='3/10'&&n(uiLvOf('Boon · 1 of 3'))==='1/3'&&n(uiLvOf('Level 0 of 10'))==='0/10'&&uiLvOf('Level 40 of 100')===''&&uiLvOf('Weapon')==='',{a:n(uiLvOf('Level 3 of 10'))});
  P.sk.vit=4;P.sk.mig=10;P.sp=9;openMenu('skills');const c=[...document.querySelectorAll('#sl .card')].map(e=>[e.querySelector('b').textContent,e.querySelectorAll('.lv i.o').length,e.querySelectorAll('.lv i').length]);closeMenu();
  const want=SK.map(q=>[q.n,P.sk[q.k]|0,10]);rec('the camp shows each skill with its own level',JSON.stringify(c)===JSON.stringify(want),{c,want})}

 /* 4. the small views of the isles */
 {fresh();const L=[];for(const t of ['meadow','highsky','volcano','sunset','dusk','autumn','arcane','storm','snow','quarry','grave','night','moon','crimson','lagoon'])L.push({s:5,kind:'normal',goal:'clear',th:t,name:'Test',haz:t==='lagoon'?'flood':''});
  L.push({s:5,kind:'rest',goal:'rest',th:'meadow'},{s:5,kind:'normal',goal:'climb',tall:true,th:'highsky'},{s:22,kind:'boss',goal:'boss',th:'castle'});if(typeof oqDef==='function')L.push(oqDef(1));
  const H2={},bad=[],holes=[],b0=state();for(const d of L){const k=uiViewKey(d);let c=null;try{c=uiViewPic(d)}catch(e){bad.push([k,String(e)]);continue}const p=px(c);let o=0;for(let i=3;i<p.length;i+=4*7)if(p[i]<250)o++;if(o)holes.push([k,o]);H2[k]=hash(p);c.width=c.height=1}
  out.data.views=Object.keys(H2).length;rec('a view of every kind of isle, painted without an error',!bad.length&&Object.keys(H2).length===L.length,{bad,n:Object.keys(H2).length});rec('no view has a hole, and no two are the same',!holes.length&&!same(H2).length,{holes,s:same(H2)});
  const b1=state();rec('painting them leaves the game as it was',b0===b1,{});
  const a=uiViewPic(L[0]),h1=hash(px(a)),b=uiViewPic(L[0]),h2=hash(px(b));rec('a view is always painted the same',h1===h2,{h1,h2});
  const html=uiIsleCard(Object.assign({chest:false,forge:false},L[0]),'Defeat every foe','');rec('the card of an isle names it and leaves the place for its view',/class="vw" data-vw="meadow"/.test(html)&&/Test/.test(html),{html:html.slice(0,300)})}

 /* 5. the portrait in the inventory */
 {const bad=[],H3={},cutOff=[],W0=weapon2;for(let w=0;w<8;w++){fresh({w,ar:['helm','chest'],she:w<2||w===6?'std':''});const b0=state();let c=null;try{c=uiHeroPic()}catch(e){bad.push([w,String(e)]);continue}{const s1=state();if(s1!==b0){let i=0;while(s1[i]===b0[i])i++;bad.push([w,'the game was changed: '+b0.slice(Math.max(0,i-40),i+30)+' -> '+s1.slice(Math.max(0,i-40),i+30)])}}const a=px(c);H3['w'+w]=hash(a);
   weapon2=function(){};let b;try{b=px(uiHeroPic())}finally{weapon2=W0}let x0=1e9,x1=-1,y0=1e9,y1=-1,n=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const i=(y*c.width+x)*4;if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>30){n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
   if(n<300||x0<4||y0<4||x1>c.width-5||y1>c.height-3)cutOff.push([w,n,x0,y0,c.width-x1,c.height-y1])}
  for(const r of RK){fresh({race:r});H3[r]=hash(px(uiHeroPic()))}fresh({ar:['helm','chest','legs','boots']});H3.armour=hash(px(uiHeroPic()));
  rec('the portrait is painted for every weapon and changes nothing in the game',!bad.length,bad);rec('no weapon is cut off in it',!cutOff.length,cutOff);delete H3.human;rec('it shows the weapon, the race and the armour',!same(H3).length,same(H3));
  fresh();openMenu('inv');const e=$('eqp').querySelector('canvas.uh');rec('the inventory shows it',!!e&&e.width>600,{});closeMenu();
  const z0=state();let thrown=0;try{uiStill({},()=>{throw 1})}catch(q){thrown=1}rec('and even when a painter fails the hero is put back',thrown===1&&state()===z0,{})}

 /* 6. the panels the fight paints: every word inside its frame */
 {const words=fn=>{const L=[],f=g.fillText,p=uiPanel,R=[];g.fillText=function(t,x,y,m){const w=Math.min(m||1e9,g.measureText(String(t)).width),a=g.textAlign,l=a==='center'?x-w/2:a==='right'?x-w:x;L.push({t:String(t),l,r:l+w,y});return f.apply(this,arguments)};uiPanel=function(x,y,w,h){R.push([x,y,x+w,y+h]);return p.apply(this,arguments)};try{g.setTransform(S,0,0,S,0,0);fn()}finally{g.fillText=f;uiPanel=p}return{L,R}};
  const over=(L,r)=>L.filter(q=>q.l<r[0]+6||q.r>r[2]-6||q.y<r[1]+10||q.y>r[3]-6).map(q=>[q.t,Math.round(q.l),Math.round(q.r),Math.round(q.y)]);
  fresh({ar:['helm','chest','legs','boots'],she:'thr'});P.pk=Object.keys(PK).slice(0,2);P.eq=Object.keys(RL).slice(0,3);ST.kills=1234;ST.dealt=1234567;ST.time=7654;mode='win';newWeap=0;newSR=0;newPerk='';newRace='';newTier=0;
  let q=words(drawWin);const st=q.R[0],row=q.L.filter(e=>e.r<st[2]+40&&e.y>st[1]&&e.y<st[3]);rec('victory: the statistics stand inside their panel, eleven rows of two',q.R.length===1&&row.length>=23&&!over(row,st).length,{R:q.R,n:row.length,o:over(row,st)});
  newWeap=5;newSR=1;newPerk=Object.keys(PK)[0];newRace='goblin';newTier=5;q=words(drawWin);const wn=q.R[1],nw=wn?q.L.filter(e=>e.l>=wn[0]&&e.y>wn[1]&&e.y<wn[3]):[];
  rec('victory: what was won stands in a panel of its own, five entries at most, every word inside',q.R.length===2&&nw.length===17&&!over(nw,wn).length&&[WP[5].n,WP[7].n,PK[newPerk].n,RC.goblin.n,'Danger 5'].every(t=>nw.some(e=>e.t===t)),{R:q.R,n:nw.length,o:wn&&over(nw,wn)});
  rec('and it leaves the hero on the throne free, as the statistics do',!!wn&&wn[0]>=510&&wn[3]<=344&&st[2]<=290,{wn,st});newWeap=0;newSR=0;newPerk='';newRace='';newTier=0;
  mode='lose';const lo=()=>panel('Defeated','The Sunlit Spires claim another knight.',[['Endless isle reached','1234'],['Kills','12345'],['Time','123m 59s']],['Perks, relics, shields and their upgrades are kept. Skills and boons start over.',"Storm's Rage is yours for good: carry it from the Inventory in the camp."],[['Space','or tap the screen: try again'],['Right click','main menu']]);
  q=words(lo);rec('defeat: every word inside the panel, also with long names of keys',q.R.length===1&&!over(q.L,q.R[0]).length&&q.R[0][1]>60,{R:q.R,o:over(q.L,q.R[0])});mode='play';
  fresh();startTut();cut=null;const bad=[];for(let i=0;i<=TUTS.length;i++){TUT.st=i;TUT.ok=0;const w=words(tutDraw),r=w.R[0];if(!r){bad.push([i,'no panel']);continue}const o=over(w.L.filter(e=>e.y<r[3]+4),r);if(o.length)bad.push([i,o])}rec('tutorial: every step fits its panel',!bad.length,bad);tutLeave(1);mode='play'}

 /* 7. the moon of the title */
 {let n=0;const m=uiMoon;uiMoon=function(){n++;return m.apply(this,arguments)};try{fresh();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'dusk',name:'Test',haz:'',tall:false,chest:false,forge:false});cut=null;dirty=true;kbBuild();const a=n;toTitle();dirty=true;kbBuild();rec('the blood moon stands in the sky of the title, and in no isle of the same kind',a===0&&n>0,{a,n})}finally{uiMoon=m}}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
