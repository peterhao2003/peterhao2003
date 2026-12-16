window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;
const s=+Object.keys(MINI).find(k=>MINI[k]==='warlord');setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);o.x=560;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;P.x=480;P.y=G;P.on=true;P.f=1;SAVE.wf[2]=1;P.w=2;stats();fade=0;eshots=[];zones=[];
FILM.play(.6);window.__noCamp=0;o.hp=1;hurtFoe(o,999,'H');
const px=()=>{const x=cv.getContext('2d');const d=x.getImageData(Math.round(cv.width*.1),Math.round(cv.height*.3),1,1).data;return d[0]+','+d[1]+','+d[2]};
const out=[];let t=0;while(t<1.5){FILM.play(1/60);t+=1/60;if(Math.abs(t-.35)<.009||Math.abs(t-1.25)<.009)out.push('t'+t.toFixed(2)+' px '+px()+' SCN '+(SCN?SCN.t.toFixed(2):'-')+' zs '+(SCN?SCN.zs.toFixed(2):'-'))}
window.__errs.push(out.join(' | '));FILM.grab('x');FILM.done(1);
