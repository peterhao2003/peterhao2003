(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const res={};
 for(const [k,t,gl] of (window.JCK||[['cave','quarry','mini'],['forest','night','clear']])){
 fresh();const from=CUR;const d={s:10,kind:gl==='mini'?'mini':'normal',goal:gl,th:t,name:'X',haz:'',chest:false,forge:false};if(gl==='mini'){d.mini=Object.keys(MTH).find(m=>MTH[m]===t)}
 setupStage(10,d);jnBegin(from,k);const s=cut;
 const P0=CanvasRenderingContext2D.prototype,di=P0.drawImage,fi=P0.fill,st=P0.stroke,fr=P0.fillRect;
 for(const at of [.5,3,5]){cut=s;s.t=at;jnStep(1/120);cut=s;let n={di:0,area:0,fill:0,stroke:0,fr:0,frA:0};
  P0.drawImage=function(...a){if(this===g){n.di++;const w=a.length>=9?a[7]:a.length>=5?a[3]:a[0].width,h=a.length>=9?a[8]:a.length>=5?a[4]:a[0].height;n.area+=Math.round(w*h)}return di.apply(this,a)};
  P0.fill=function(...a){if(this===g)n.fill++;return fi.apply(this,a)};P0.stroke=function(...a){if(this===g)n.stroke++;return st.apply(this,a)};
  P0.fillRect=function(...a){if(this===g){n.fr++;n.frA+=Math.round(a[2]*a[3])}return fr.apply(this,a)};
  draw();P0.drawImage=di;P0.fill=fi;P0.stroke=st;P0.fillRect=fr;n.area=Math.round(n.area/(W*H)*100)/100;n.frA=Math.round(n.frA/(W*H)*100)/100;res[k+t+at]=n}}
 out.data=res;cut=null;
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
