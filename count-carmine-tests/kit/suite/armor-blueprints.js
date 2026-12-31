/* armour, its rules and its menus: the merchant sells the blueprint only, a forge makes the piece from iron (7, 15, 10, 7), skill points make it stronger there in four stages
   (3, 6, 9 points); old saves keep the armour and the levels they have; the blueprints go through saving, loading and joining two saves; every button tells what is missing */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noCamp=1;
try{const KS=['helm','chest','legs','boots'],J=JSON.stringify;
const put=o=>{localStorage.clear();localStorage.setItem(sKey(1),J(Object.assign({perks:[],relics:[],shs:{},she:'',races:[],race:'human',wf:{},wl:[0],mat:{iron:0,wood:0}},o)));readSave(1);cleanSave();stats()};
const at=(goal,o)=>{o=o||{};mode='play';startPlay();setupStage(5,Object.assign({s:5,kind:goal==='rest'?'rest':'normal',goal,th:goal==='rest'?'dusk':'meadow',name:'Test',haz:'',chest:false,forge:true},o));cut=null;fade=0;gs.ev=null;enemies=[];cleared=true;FG=null};
rec('the four pieces and what they take',J((typeof ARP!=="undefined"?ARP:Object.keys(AR)))===J(KS)&&J(Object.keys(AR).slice(0,4))===J(KS)&&KS.map(k=>AR[k].fe).join()==='7,15,10,7',KS.map(k=>AR[k].fe));
rec('three upgrades, for 3, 6 and 9 points',ARUP===3&&[0,1,2].map(arCost).join()==='3,6,9');
/* the merchant */
put({});at('rest');P.sp=60;
{const seen=new Set();let bad=0;for(let i=0;i<300;i++){const l=mkShop(5).filter(q=>q.k==='armor');if(l.length!==1||l[0].cost!==AR[l[0].id].c)bad++;else seen.add(l[0].id)}rec('he offers one blueprint, each of the four at its price',!bad&&seen.size===4,{bad,seen:[...seen]});}
CUR.shop=[{k:'armor',id:'chest',cost:AR.chest.c}];buy(0);
rec('buying gives the blueprint, not the armour',SAVE.bp.chest===1&&!SAVE.ar.chest&&!SAVE.aw.length&&P.sp===60-AR.chest.c&&CUR.shop[0].sold===1&&P.apr===0,{bp:SAVE.bp,ar:SAVE.ar,sp:P.sp});
CUR.shop=[{k:'armor',id:'chest',cost:AR.chest.c}];{const s=P.sp;buy(0);rec('a blueprint you have is not sold again',P.sp===s&&!CUR.shop[0].sold);}
{let n=0;for(let i=0;i<200;i++)n+=mkShop(5).filter(q=>q.id==='chest').length;rec('nor offered again',n===0,{n});SAVE.bp={helm:1,chest:1,legs:1,boots:1};let m=0;for(let i=0;i<60;i++)m+=mkShop(5).filter(q=>q.k==='armor').length;rec('with all four he offers none',m===0,{m});SAVE.bp={chest:1}}
{P.sp=3;CUR.shop=[{k:'armor',id:'helm',cost:AR.helm.c}];buy(0);rec('too few points: nothing',P.sp===3&&!SAVE.bp.helm);P.sp=60}
/* saving, loading, joining */
save();readSave(1);cleanSave();rec('the blueprint is kept',J(SAVE.bp)==='{"chest":1}'&&arPlan('chest')&&!arPlan('helm'),SAVE.bp);
put({bp:{helm:7,chest:0,crown:1,legs:true}});rec('a save with nonsense in it is tidied up',J(SAVE.bp)==='{"helm":1,"legs":1}',SAVE.bp);
for(const v of ['x',[1,2],null,5]){put({bp:v});rec('and with '+J(v)+' too',J(SAVE.bp)==='{}',SAVE.bp)}
put({bp:{helm:1}});mergeSave({bp:{legs:1,crown:1},t:5});rec('two saves joined: the blueprints of both',J(Object.keys(SAVE.bp).sort())==='["helm","legs"]',SAVE.bp);mergeSave({t:6});rec('an older copy without blueprints takes none away',SAVE.bp.helm===1&&SAVE.bp.legs===1);
/* an old save: armour bought from the merchant before blueprints existed */
put({ar:{helm:1,chest:1,boots:1},aw:['helm','chest'],al:{chest:3,helm:1}});
rec('old saves keep armour, levels and what is worn',worn('helm')&&worn('chest')&&!worn('boots')&&SAVE.ar.boots===1&&armLv('chest')===3&&armLv('helm')===1&&armLv('boots')===0,{ar:SAVE.ar,aw:SAVE.aw,al:SAVE.al});
rec('and its protection: chestplate 35%, helmet 10%',Math.abs(P.apr-.45)<1e-9,{apr:P.apr});rec('its looks follow the levels',arSt('chest')===4&&arSt('helm')===2&&arSt('boots')===0);
at('rest');{let n=0;for(let i=0;i<200;i++)n+=mkShop(5).filter(q=>q.k==='armor'&&q.id!=='legs').length;rec('no blueprint is sold for armour you own',n===0,{n})}
/* a run saved at the old merchant, with an armour on his table at the old price */
{const d=cleanDef({s:5,cur:{goal:'rest',kind:'rest',th:'dusk',name:'Lakeside Rest',forge:true,shop:[{k:'armor',id:'legs',cost:22,sold:0},{k:'armor',id:'crown',cost:3,sold:0}]}});rec('a merchant of an older run sells the blueprint at today\'s price',d.shop.filter(q=>q.k==='armor').length===1&&d.shop[0].id==='legs'&&d.shop[0].k==='armor'&&d.shop[0].cost===AR.legs.c&&(typeof ARL==="undefined"?d.shop.length===1:d.shop.length===2&&d.shop[1].k==='leather'&&d.shop[1].cost===10&&d.shop[1].left===15&&!d.shop[1].sold),d.shop)}
/* what the forge asks for */
put({bp:{boots:1},ar:{legs:1},aw:['legs'],mat:{iron:7,wood:0}});at('clear');P.sp=3;
rec('boots: blueprint, seven iron, a forge',canArm('boots')&&!canArm('helm')&&!canArm('legs'));SAVE.mat.iron=6;rec('six iron are not enough',!canArm('boots'));SAVE.mat.iron=7;CUR.forge=false;rec('not without a forge',!canArm('boots')&&!canArUp('legs'));CUR.forge=true;
rec('leggings: three points for stage 2',canArUp('legs')&&!canArUp('boots'));P.sp=2;rec('two are not enough',!canArUp('legs'));SAVE.al.legs=3;P.sp=99;rec('stage 4 is the last',!canArUp('legs'));
put({ar:{helm:1,chest:1,legs:1,boots:1},aw:KS,al:{helm:3,chest:3,legs:3,boots:3}});rec('all four at stage 4 stop three quarters at most',P.apr<=ARCAP+1e-9&&ARCAP===.75,{apr:P.apr});
/* the Forge tab */
const tx=e=>e?e.textContent.replace(/\s+/g,' ').trim():'',cards=id=>[...$(id).querySelectorAll('.card')],btn=(id,a,k)=>$(id).querySelector('[data-'+a+'="'+k+'"]');
put({mat:{iron:9,wood:0}});at('clear');P.sp=5;openMenu('forge');showMenu();
rec('forge, no blueprint yet: four cards, no buttons, and who sells them',cards('fgal').length===4&&!$('fgal').querySelector('[data-arf],[data-aru]')&&/merchant/.test(tx($('fga')))&&cards('fgal').every(c=>/no blueprint yet/.test(tx(c))),{n:cards('fgal').length,t:tx($('fgal')).slice(0,200)});
SAVE.bp={helm:1,chest:1};SAVE.ar={legs:1,boots:1};SAVE.aw=['legs','boots'];SAVE.al={legs:1,boots:3};stats();render();
{const h=btn('fgal','arf','helm'),c=btn('fgal','arf','chest'),l=btn('fgal','aru','legs'),b=btn('fgal','aru','boots');
 rec('helmet: 7 of 9 iron, can be made',!!h&&!h.disabled&&/^Make it: ?7 iron$/.test(tx(h)),{t:tx(h)});{const tg=tx(c&&c.closest('.card').querySelector('.tg')),old=tx(c)==='You need 6 more iron',now=/^Make it: ?15 iron$/.test(tx(c))&&tg==='Chestplate · you have 9 of 15 iron';   /* 2.18.0: the button stays "Make it (15)", greyed, and the small words say how much iron he has; before, the button said "You need 6 more iron" */
 rec('chestplate: says how much iron is missing',!!c&&c.disabled&&(typeof fgPick==='function'?now:old),{t:tx(c),tg})}
 rec('leggings: stage 2 costs 6 points for the next',!!l&&l.disabled&&/^Upgrade: ?6 SP$/.test(tx(l)),{t:tx(l)});rec('boots: at the top',!!b&&b.disabled&&tx(b)==='Highest stage',{t:tx(b)});
 rec('the cards name the stage',/stage 2 of 4/.test(tx($('fgal')))&&/stage 4 of 4/.test(tx($('fgal'))),{t:tx($('fgal')).slice(0,300)});
 window.__noCamp=0;h.click();rec('the button starts the work and closes the camp',!!FG&&FG.ar==='helm'&&!FG.enh&&!menuOpen);FG=null;window.__noCamp=1}
P.sp=6;openMenu('forge');showMenu();{window.__noCamp=0;const l=btn('fgal','aru','legs');rec('with six points the leggings can be made stronger',!l.disabled);l.click();rec('and that starts too',!!FG&&FG.ar==='legs'&&FG.enh===1&&FG.ns===3&&!menuOpen,FG&&{ar:FG.ar,ns:FG.ns});FG=null;window.__noCamp=1}
/* the inventory only puts on and takes off */
openMenu('inv');showMenu();{const el=$('tab-inv');rec('no upgrading in the inventory',!el.querySelector('[data-aru],[data-arf]')&&/At a forge, skill points make it stronger/.test(tx(el)),{t:tx(el).slice(0,200)});
 rec('it shows the stages',/Leggings · stage 2 of 4/.test(tx(el))&&/Boots · stage 4 of 4/.test(tx(el)));const w=el.querySelector('[data-arw="legs"]');w.click();rec('take off',!worn('legs')&&arSt('legs')===0);$('tab-inv').querySelector('[data-arw="legs"]').click();rec('put on',worn('legs')&&arSt('legs')===2);
 const f=tx($('avl'));rec('still to find: what to make, what to buy',/Helmet · make it from 7 iron/.test(f)&&!/Leggings · (make it from \d+ iron|blueprint)/.test(f)&&!f.includes(AR.legs.n),{f:f.slice(-300)});SAVE.bp={};render();rec('and the price of a blueprint',new RegExp('Helmet · blueprint: '+AR.helm.c+' SP').test(tx($('avl'))))}
/* the merchant's page */
put({});at('rest');P.sp=40;CUR.shop=[{k:'armor',id:'boots',cost:AR.boots.c}];openMenu('shop');showMenu();{const el=$('tab-shop');rec('his card is a blueprint',/Blueprint · boots · yours forever/.test(tx(el))&&/7 iron/.test(tx(el)),{t:tx(el).slice(0,300)});const b=el.querySelector('[data-buy="0"]');b.click();rec('bought with a click',SAVE.bp.boots===1&&/Sold/.test(tx($('tab-shop'))))}
/* the merchant himself: he turns to the hero and holds up the blueprint he sells, and nothing once it is sold */
put({});at('rest');window.__noCamp=1;{const f0=mcFig;let o=null;mcFig=function(q){o=q;return f0(q)};scErr='';const see=x=>{P.x=x;P.y=G;o=null;draw();return o};CUR.shop=[{k:'boon',id:'might',cost:5,sold:0},{k:'armor',id:'legs',cost:AR.legs.c,sold:0}];
 const a=see(WW/2-140),fa=gs.mcf,b=see(WW/2+120),fb=gs.mcf;rec('the merchant holds up the blueprint he sells',!!a&&a.k==='legs'&&!!b&&b.k==='legs',{a,b});rec('and looks at the hero, left or right',fa===-1&&fb===1,{fa,fb});
 CUR.shop[1].sold=1;const c=see(WW/2+120);rec('nothing in the hand once it is sold',!!c&&c.k==='',{c});mcFig=f0;rec('no error in his picture',!scErr&&!window.__errs.length,{scErr})}
/* the Debug tab */
ADM=true;put({});at('clear');openMenu('admin');showMenu();{const b=$('adl').querySelector('[data-adm="add:bp"]');rec('Debug: a button for all blueprints',!!b);b.click();rec('it gives all four and no armour',KS.every(k=>SAVE.bp[k]===1)&&!Object.keys(SAVE.ar).length,{bp:SAVE.bp,ar:SAVE.ar});
 $('adl').querySelector('[data-adm="own:ar:helm"]').click();const lv=()=>armLv('helm'),up=()=>$('adl').querySelector('[data-adm="lv:ar:helm:1"]'),dn=()=>$('adl').querySelector('[data-adm="lv:ar:helm:-1"]');rec('owned at stage 1',SAVE.ar.helm===1&&lv()===0);
 up().click();up().click();up().click();rec('stage 4 is the end of its counter',lv()===3&&up().disabled,{l:lv(),d:up().disabled});dn().click();dn().click();dn().click();rec('and stage 1 its beginning',lv()===0&&dn().disabled,{l:lv()})}
ADM=false;closeMenu();
/* how to play says it */
{const h=tx($('helptx'));rec('how to play: blueprint, iron, forge, skill points',/merchant on rest islands sells blueprints/.test(h)&&/forge from iron/.test(h)&&/stage 4/.test(h))}
/* small pictures: a blueprint is not the piece, every stage another picture */
{const u=k=>[icon('bp',k),icon('armor',k,0),icon('armor',k,1),icon('armor',k,2),icon('armor',k,3)];for(const k of KS){const L=u(k);rec(AR[k].n+': five small pictures, all different',new Set(L).size===5&&L.every(x=>typeof x==='string'&&x.length>20),{n:new Set(L).size})}}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
