/* measures every literal banner text (say / hintOnce) at the banner's font, against the banner's 720 px strip */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{const src=[...document.scripts].map(s=>s.textContent).join('\n');const re=/(?:hintOnce\('\w+',|say\()'((?:[^'\\]|\\.)*)'/g;let m;const L=[];
 g.font='700 17px '+FD;while((m=re.exec(src)))L.push([Math.round(g.measureText(m[1]).width),m[1]]);
 const rows=L.sort((a,b)=>b[0]-a[0]).slice(0,40);out.data.font=g.font;out.data.rows=rows;out.data.cinzel=document.fonts?document.fonts.check('700 17px Cinzel'):null}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
