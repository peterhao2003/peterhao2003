/* r-jn: cost model of the screen canvas in this browser (ms per call, 200 calls, one pixel read back) */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const mk=(w,h,op)=>{const p=mkCv(w,h,op);p[1].fillStyle='#456';p[1].fillRect(0,0,w,h);p[1].fillStyle='rgba(200,100,50,.5)';for(let i=0;i<50;i++)p[1].fillRect(Math.random()*w,Math.random()*h,30,30);return p[0]};
 const big=mk(1100,450),bigo=mk(1100,450,1),strip=mk(1300,150),small=mk(200,113),sil=mk(160,150);
 const tm=fn=>{for(let i=0;i<10;i++){g.save();fn();g.restore()}g.getImageData(0,0,1,1);const t0=performance.now();for(let i=0;i<200;i++){g.save();fn();g.restore()}g.getImageData(0,0,1,1);return +((performance.now()-t0)/200).toFixed(4)};
 const r={S};
 r.full_int=tm(()=>g.drawImage(big,0,0,big.lw,big.lh));
 r.full_int_opaque=tm(()=>g.drawImage(bigo,0,0,bigo.lw,bigo.lh));
 r.full_frac=tm(()=>g.drawImage(big,-.37,.21,big.lw,big.lh));
 r.full_z125=tm(()=>{g.translate(400,225);g.scale(1.25,1.25);g.translate(-410.3,-250.7);g.drawImage(big,0,0,big.lw,big.lh)});
 r.full_z125_opaque=tm(()=>{g.translate(400,225);g.scale(1.25,1.25);g.translate(-410.3,-250.7);g.drawImage(bigo,0,0,bigo.lw,bigo.lh)});
 r.full_z125_part=tm(()=>{g.translate(400,225);g.scale(1.25,1.25);g.translate(-410.3,-250.7);jnPart(big,0,0,[90,70,730,430])});
 r.full_z125_lowq=tm(()=>{g.imageSmoothingQuality='low';g.translate(400,225);g.scale(1.25,1.25);g.translate(-410.3,-250.7);g.drawImage(big,0,0,big.lw,big.lh)});
 r.full_z125_nosmooth=tm(()=>{g.imageSmoothingEnabled=false;g.translate(400,225);g.scale(1.25,1.25);g.translate(-410.3,-250.7);g.drawImage(big,0,0,big.lw,big.lh)});
 r.dark_up4=tm(()=>g.drawImage(small,0,0,W,H));
 r.dark_up4_z=tm(()=>{g.translate(400,225);g.scale(1.25,1.25);g.translate(-410.3,-250.7);g.drawImage(small,0,0,W,H)});
 r.strip_z=tm(()=>{g.translate(400,225);g.scale(1.25,1.25);g.translate(-410.3,-250.7);jnTile(strip,-3.3,0)});
 r.strip_int=tm(()=>{jnTile(strip,-3,0)});
 r.fillrect=tm(()=>{g.fillStyle='#234';g.fillRect(0,0,W,H)});
 r.fillrect_a=tm(()=>{g.globalAlpha=.5;g.fillStyle='#234';g.fillRect(0,0,W,H)});
 r.sil_a_z=tm(()=>{g.translate(400,225);g.scale(1.25,1.25);g.globalAlpha=.4;g.drawImage(sil,-150,-140,300,280)});
 r.clip_pool=tm(()=>{g.translate(400,225);g.scale(1.25,1.25);g.translate(-410.3,-250.7);g.beginPath();g.arc(300,250,150,0,TAU);g.clip();jbTileR(big,0,0,[150,100,450,400])});
 r.noclip_pool=tm(()=>{g.translate(400,225);g.scale(1.25,1.25);g.translate(-410.3,-250.7);jbTileR(big,0,0,[150,100,450,400])});
 r.halo_lighter=tm(()=>{halo(300,250,60,'#ffa046',.5)});
 r.hero=tm(()=>{jnHero(300,360,{f:1,sc:1.2})});
 out.data=r;
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();
