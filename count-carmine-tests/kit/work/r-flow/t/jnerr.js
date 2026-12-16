/* a journey that throws in start, step or draw: the trip ends into the usual arrival, the game goes on */
window.__quiet=1;
const jb0=jnBegin;let FORCE='';jnBegin=function(from,k){return jb0(from,FORCE||k)};
const bs=JN.bridge.step,bd=JN.bridge.draw,bst=JN.bridge.start;
for(const where of ['start','step','draw']){LBL='throw in '+where;FORCE='bridge';
 JN.bridge.start=where==='start'?(s=>{throw new Error('test start')}):bst;
 JN.bridge.step=where==='step'?((s,dt)=>{if(s.t>1)throw new Error('test step');return bs(s,dt)}):bs;
 JN.bridge.draw=where==='draw'?(s=>{if(s.t>.5)throw new Error('test draw');return bd(s)}):bd;
 window.__noCamp=0;newRun(0);arrive();clearIsle();toExit();campPick(1,0);const e0=ERRS.length;
 const ok=until(()=>wv===2&&!cut&&mode==='play',12,'arrives after the error');
 rec(LBL+': arrives on isle 2 at rest',ok&&!SCN&&!PZ,state());
 rec(LBL+': the error is kept in scErr, no uncaught error',ERRS.slice(e0).length>=1&&ERRS.slice(e0).every(x=>/scErr/.test(x)),ERRS.slice(e0));
 const x0=P.x;press('d');play(.3);rel('d');rec(LBL+': walk',P.x>x0+5,state());
 rec(LBL+': checkpoint is isle 2',RUN&&RUN.s===1,{RUN:RUN&&RUN.s})}
JN.bridge.start=bst;JN.bridge.step=bs;JN.bridge.draw=bd;ERRS.length=0;
