try{SHEET.start(4,280);const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s)=>({s,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const crop=(label)=>{fade=0;cam=camP=Math.max(0,P.x-W/2);if(typeof camY!=='undefined')camY=0;draw();const k=cv.width/W,c=document.createElement('canvas');c.width=280;c.height=158;c.getContext('2d').drawImage(cv,(P.x-cam-70)*k,(P.y-92)*k,140*k,79*k,0,0,280,158);SHEET.cells.push({c,label})};
 const setup=(w,k,race)=>{fresh();keys();setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[w];SAVE.shs={std:3,thr:3,lng:3};SAVE.she=k;SAVE.race=race||'human';P.w=w;stats();P.hp=P.mh;P.x=300;P.y=G;P.on=true;P.f=1;P.wsw=0;if(w===4)P.dg=2;for(let i=0;i<30;i++)step(DT)};
 const NM=['sword','spear','axe','bow','daggers','rapier'];
 for(let w=0;w<6;w++){setup(w,'std',w===5?'vampire':'');crop(NM[w]+' + Knight: idle');
  press('e');for(let i=0;i<(w===3?14:8);i++)step(DT);crop(NM[w]+' + Knight: attack');rel('e');for(let i=0;i<60;i++)step(DT)}
 setup(3,'std');press('r');for(let i=0;i<40;i++)step(DT);crop('bow + Knight: heavy draw');rel('r');
 setup(2,'lng');crop('axe + Tower: idle');press('d');for(let i=0;i<20;i++)step(DT);crop('axe + Tower: walk');rel('d');
 setup(2,'lng');press('f');for(let i=0;i<10;i++)step(DT);crop('axe + Tower: block');rel('f');
 setup(1,'thr');crop('spear + Throwing: idle');setup(2,'thr');crop('axe + Throwing: slung on back');
 setup(4,'std');press('f');for(let i=0;i<10;i++)step(DT);crop('daggers + Knight: block');rel('f');
}catch(e){SHEET.fail(e)}
SHEET.done();
