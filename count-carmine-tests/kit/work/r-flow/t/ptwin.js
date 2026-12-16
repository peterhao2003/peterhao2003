/* the hero's whole state right after arriving on isle 2, scenes on (journey played / skipped) vs off */
const snap=()=>{const o={};for(const k in P){const v=P[k];if(typeof v==='number'||typeof v==='boolean'||typeof v==='string'||v===null)o[k]=typeof v==='number'?Math.round(v*1000)/1000:v}o.cam=Math.round(cam);o.fade=+fade.toFixed(2);o.msg=msg.t;o.msgl=+msg.l.toFixed(2);return o};
const res={};
for(const m of ['off','play','skip']){window.__noCamp=m==='off'?1:0;window.__reseed(5);newRun(0);arrive();clearIsle();toExit();campPick(1,0);
 if(m!=='off'){until(()=>jnOn(),6,'jn');if(m==='skip'){play(1);tapK('enter')}until(()=>!jnOn(),12,'jn end')}
 arrive();res[m]=snap();press('d');play(.25);rel('d');play(.05);res[m].x2=Math.round(P.x*10)/10}
out.data.dPlay=diff(res.play,res.off);out.data.dSkip=diff(res.skip,res.off);
