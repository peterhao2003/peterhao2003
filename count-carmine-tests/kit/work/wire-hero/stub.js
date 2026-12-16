/* JavaScriptCore stand-in for the browser: every DOM thing is a harmless catch-all */
var window={},self=window;
function mkAny(name){const f=function(){};const p=new Proxy(f,{
 get(t,k){if(k===Symbol.toPrimitive)return h=>h==='string'?'':0;if(k==='then')return undefined;if(k==='length')return 0;
  if(k==='forEach')return()=>{};if(k==='width'||k==='height'||k==='clientWidth'||k==='clientHeight'||k==='innerWidth')return 800;
  if(k==='style'||k==='dataset'||k==='classList')return t[k]||(t[k]=mkAny(k));if(k in t&&k!=='name'&&k!=='prototype')return t[k];return t['_'+String(k)]||(t['_'+String(k)]=mkAny(k))},
 set(t,k,v){t[k]=v;return true},apply(){return mkAny('r')},construct(){return mkAny('n')}});return p}
var document=mkAny('document');
document.querySelectorAll=()=>[];document.getElementById=id=>(document['#'+id]||(document['#'+id]=mkAny(id)));
var _ls={};var localStorage={getItem:k=>k in _ls?_ls[k]:null,setItem:(k,v)=>{_ls[k]=String(v)},removeItem:k=>{delete _ls[k]},clear:()=>{_ls={}},key:i=>Object.keys(_ls)[i]||null,get length(){return Object.keys(_ls).length}};
var sessionStorage=localStorage;
function addEventListener(){}function removeEventListener(){}
function requestAnimationFrame(){return 0}function cancelAnimationFrame(){}
function setTimeout(){return 0}function clearTimeout(){}function setInterval(){return 0}function clearInterval(){}
var performance={now:()=>Date.now()};var navigator={userAgent:'jsc',clipboard:mkAny('cb'),maxTouchPoints:0};
var location={hostname:'',protocol:'file:',reload(){},href:'file:///x',search:''};
function matchMedia(){return{matches:false,addEventListener(){},addListener(){}}}
function fetch(){return new Promise(()=>{})}
function ResizeObserver(){return{observe(){}}}function MessageChannel(){return{port1:{},port2:{postMessage(){}}}}
var innerWidth=1200,innerHeight=800,devicePixelRatio=1,screen={width:1200,height:800};
function btoa(s){return s}function unescape(s){return s}function encodeURIComponent(s){return s}
var __OUT=null;
