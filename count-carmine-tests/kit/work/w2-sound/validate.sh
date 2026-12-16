#!/bin/bash
# static check of block.js without a browser (macOS JavaScript for Automation): it parses, every recipe uses only known keys and kinds,
# has w and g, and together with base.html's table covers every name in miss3.txt (+ mini_grasp)
W=$(cd "$(dirname "$0")" && pwd)
osascript -l JavaScript - "$W" <<'EOF'
ObjC.import('Foundation');
function read(p){return $.NSString.stringWithContentsOfFileEncodingError(p,$.NSUTF8StringEncoding,null).js}
function run(argv){const W=argv[0];let SFX={};const sfxDef=o=>{for(const k in o)SFX[k]=o[k]};
 new Function('sfxDef',read(W+'/block.js'))(sfxDef);
 const LK=new Set('tone noise ring f lp hp bp q a h d c v t n s fa ps vib trem wob fm u x'.split(' ')),RK=new Set('w g v rv vr L'.split(' '));
 const TONE=new Set(['sine','tri','square','saw']),NOISE=new Set(['white','pink','brown']),RING=new Set(['metal','bell','glass','wood','gong']);
 const bad=[];let n=0;
 for(const k in SFX){n++;const r=SFX[k];
  for(const q in r)if(!RK.has(q))bad.push(k+': key '+q);
  if(!r.w||!r.g)bad.push(k+': no w or g');if(!Array.isArray(r.L)||!r.L.length)bad.push(k+': no layers');
  (r.L||[]).forEach((L,i)=>{for(const q in L)if(!LK.has(q))bad.push(k+' L'+i+': key '+q);
   const kinds=['tone','noise','ring'].filter(q=>L[q]!==undefined);if(kinds.length!==1)bad.push(k+' L'+i+': kinds '+kinds);
   if(L.tone!==undefined&&!TONE.has(L.tone))bad.push(k+' L'+i+': tone '+L.tone);if(L.noise!==undefined&&!NOISE.has(L.noise))bad.push(k+' L'+i+': noise '+L.noise);
   if(L.ring!==undefined&&!RING.has(L.ring))bad.push(k+' L'+i+': ring '+L.ring);
   if(L.ring!==undefined&&(L.v===undefined?.5:L.v)>.4)bad.push(k+' L'+i+': ring v>.4');
   if(!(L.d>0))bad.push(k+' L'+i+': no d');})}
 const need=read(W+'/miss3.txt').split('\n').filter(Boolean).concat(['mini_grasp']),miss=need.filter(x=>!SFX[x]);
 const extra=Object.keys(SFX).filter(x=>!need.includes(x));
 return 'recipes '+n+' | problems '+bad.length+(bad.length?': '+bad.join('; '):'')+' | needed '+need.length+' missing '+miss.length+(miss.length?': '+miss:'')+(extra.length?' | not needed: '+extra:'')}
EOF
