/* contact sheet helper for shot.sh. In your script:
   SHEET.start(cols, cellWidth)      stop the game loop; cells are cellWidth wide, 16:9 like the game
   ... set up the game state, then draw() ...
   SHEET.grab('label')               copy the game canvas (as drawn now) into the next cell
   SHEET.done()                      show the sheet over the page (call once at the end)
   If something throws, SHEET.fail(e) writes the error big on the sheet so you see it in the PNG. */
window.SHEET={cells:[],cols:3,cw:390,start(cols,cw){window.requestAnimationFrame=()=>0;this.cols=cols||3;this.cw=cw||390;window.__noCamp=1},
 grab(label){const c=document.createElement('canvas');c.width=this.cw;c.height=Math.round(this.cw*9/16);c.getContext('2d').drawImage(cv,0,0,c.width,c.height);this.cells.push({c,label:String(label||'')})},
 fail(e){this.err=String(e&&e.stack||e)},
 done(){const cols=this.cols,cw=this.cw,ch=Math.round(cw*9/16)+18,rows=Math.ceil(Math.max(1,this.cells.length)/cols),o=document.createElement('canvas');o.width=cols*cw+(cols+1)*4;o.height=rows*ch+(rows+1)*4+(this.err?120:0);
  const x=o.getContext('2d');x.fillStyle='#15121c';x.fillRect(0,0,o.width,o.height);x.font='13px sans-serif';
  this.cells.forEach((k,i)=>{const cx=4+(i%cols)*(cw+4),cy=4+Math.floor(i/cols)*(ch+4);x.drawImage(k.c,cx,cy+16);x.fillStyle='#f0e8ff';x.fillText(k.label,cx+3,cy+12)});
  if(this.err){x.fillStyle='#ff5a5a';x.font='14px monospace';this.err.split('\n').slice(0,6).forEach((l,i)=>x.fillText(l.slice(0,140),8,o.height-110+i*17))}
  Object.assign(o.style,{position:'fixed',left:'0',top:'0',zIndex:999999,background:'#15121c'});document.body.appendChild(o);document.title='SHEET '+this.cells.length}};
