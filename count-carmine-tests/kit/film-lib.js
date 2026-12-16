/* FILM: drive the real game loop frame by frame and collect pictures of the screen into one contact sheet.
   FILM.play(sec,each)   run the real frame() loop for sec seconds at 60 fps (each(t) is called before every frame; return true to stop)
   FILM.grab(label)      copy the screen as it is now into the sheet
   FILM.crop(label,x,y,w,h)  copy a part of the screen (game units: the screen is 800 x 450), enlarged to the cell width
   FILM.shoot(sec,every,label,each)  play sec seconds and grab a picture every `every` seconds
   FILM.zoom(cx,cy,w)    from now on shoot() crops a w-wide 16:9 window centred on screen point cx,cy (null = whole screen)
   FILM.size(px)         cell width in pixels (default 400)
   FILM.done(cols)       finish: must be called last */
window.requestAnimationFrame=()=>0;window.__noFast=1;
const FILM=(()=>{const cells=[];let cw=400,ts=1e6,zm=null;
 const cell=(label,sx,sy,sw,sh)=>{const k=cv.width/W,c=document.createElement('canvas');c.width=cw;c.height=Math.round(cw*sh/sw);c.getContext('2d').drawImage(cv,sx*k,sy*k,sw*k,sh*k,0,0,c.width,c.height);cells.push({c,label:String(label===undefined?'':label)})};
 const F={
  size(w){cw=w},
  zoom(cx,cy,w){zm=cx===null||cx===undefined?null:{x:clamp(cx-w/2,0,W-w),y:clamp(cy-w*9/32,0,H-w*9/16),w}},
  grab(label){if(zm)cell(label,zm.x,zm.y,zm.w,zm.w*9/16);else cell(label,0,0,W,H)},
  crop(label,x,y,w,h){cell(label,x,y,w,h)},
  play(sec,each){let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;ts+=1000/60;frame(ts);t+=1/60}return t},
  shoot(sec,every,label,each){let t=0,next=0;while(t<sec-1e-9){if(each&&each(t)===true)break;ts+=1000/60;frame(ts);t+=1/60;if(t>=next-1e-9){F.grab((label||'')+' t='+t.toFixed(2));next+=every}}},
  done(cols){cols=cols||4;if(!cells.length)cell('(nothing grabbed)',0,0,W,H);const rows=Math.ceil(cells.length/cols),ch=Math.max(...cells.map(q=>q.c.height))+18,s=document.createElement('canvas');s.width=cols*(cw+4);s.height=rows*(ch+4);
   const x=s.getContext('2d');x.fillStyle='#15121c';x.fillRect(0,0,s.width,s.height);x.font='12px sans-serif';
   cells.forEach((q,i)=>{const cx=(i%cols)*(cw+4),cy=Math.floor(i/cols)*(ch+4);x.drawImage(q.c,cx,cy+16);x.fillStyle='#ffffff';x.fillText(q.label,cx+4,cy+12)});
   const p=document.createElement('pre');p.id='__film';p.textContent=s.toDataURL('image/png')+'|'+cells.length+' pictures, '+s.width+'x'+s.height;document.body.appendChild(p)}};
 return F})();
