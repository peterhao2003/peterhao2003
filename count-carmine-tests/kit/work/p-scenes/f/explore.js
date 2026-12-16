/* p-scenes: pose lab for the bite. Draws the Count (leaning, like EXE.count's bk) and the hero (a PZ pose) side by side in several layouts, 3x */
FILM.size((window.__o&&window.__o.sz)||400);window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.race=(window.__o&&window.__o.race)||'human';save();startPlay();cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;stats();
B.s='scx';B.hf=0;B.ph=1;B.guard=0;B.cg=null;
const td=-1,hx=400,y1=G;
const CF=(window.__o&&window.__o.cf)||[];
for(const q of CF){
 const k=3,wx=hx,wy=y1-60;g.setTransform(S*k,0,0,S*k,S*(W/2-wx*k),S*(H/2-wy*k));
 g.fillStyle='#2a2238';g.fillRect(wx-200,wy-200,400,400);g.fillStyle='#4a4258';g.fillRect(wx-200,y1,400,40);
 const lean=q.lean||0,bx=hx-td*(q.bd||15),by=y1-(q.bf||34);B.x=bx;B.y=by;B.f=td;if(q.bs)B.s=q.bs;else B.s='scx';
 const hp={x:hx-td*3,y:y1-(q.lift||30)};P.x=hx;P.y=y1;P.f=td;P.w=q.w||0;
 const cnt=()=>{g.save();g.translate(B.x,B.y-20);g.rotate(B.f*lean);g.translate(-B.x,-(B.y-20));drawB();g.restore()};
 const hero=()=>{scHero(hp.x,hp.y,Object.assign({f:td,ang:1.2,lean:-.12,limp:.5,back:[-1,-44]},q.pz||{}));drawP();PZ=null};
 if(q.solo){scHero(hx,y1,Object.assign({f:1,nb:1},q.pz||{}));drawP();PZ=null;g.setTransform(S,0,0,S,0,0);FILM.grab(q.n||JSON.stringify(q.pz).slice(0,60));continue}
 if(q.front){hero();cnt()}else{cnt();hero()}
 if(q.hd){g.save();g.translate(B.x,B.y-20);g.rotate(B.f*lean);g.translate(-B.x,-(B.y-20));g.beginPath();g.arc(B.x+B.f*(q.hcx||2),B.y-(q.hcy||44),q.hd,0,TAU);g.clip();drawB();g.restore()}
 if(q.arm){const a=td*lean,sx=B.x+td*7,sy=B.y-30,nx=hp.x+td*(q.ax||1.6),ny=hp.y-(q.ay||42);g.lineCap='round';g.strokeStyle='#12060c';g.lineWidth=6.6;g.beginPath();g.moveTo(sx,sy);g.lineTo(nx,ny);g.stroke();g.strokeStyle='#7a1030';g.lineWidth=4.4;g.stroke()}
 /* the mouth (red) and the neck (green) */
 const a=td*lean,dx=td*5,dy=-19,m={x:B.x+dx*Math.cos(a)-dy*Math.sin(a),y:B.y-20+dx*Math.sin(a)+dy*Math.cos(a)};
 g.fillStyle='#ff0000';g.fillRect(m.x-1,m.y-1,2,2);g.fillStyle='#00ff00';g.fillRect(hp.x+td*1.6-1,hp.y-42-1,2,2);
 g.setTransform(S,0,0,S,0,0);FILM.grab(q.n||JSON.stringify(q).slice(0,60))}
FILM.done(window.__o.cols||3);
