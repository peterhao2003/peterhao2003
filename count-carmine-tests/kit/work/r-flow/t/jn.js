/* EVERY JOURNEY forced in turn from a real hop off, played whole and skipped; then the endless isles after a win (journeys, a mini boss) */
window.__quiet=1;
const jb0=jnBegin;let FORCE='';jnBegin=function(from,k){return jb0(from,FORCE||k)};
out.data.JNL=JNL.slice();
for(const k of JNL)for(const m of ['play','skip']){LBL='jn '+k+' '+m;FORCE=k;
 window.__noCamp=0;newRun(0);arrive();
 /* an island whose next route fits this journey */
 let fs=-1,ri=0;for(let q=0;q<NS&&fs<0;q++){const f=routeOpts(q)[0],o=routeOpts(q+1);for(let j=0;j<o.length;j++)if(!!JN[k].castle===(o[j].goal==='boss')&&JN[k].pick(f,o[j])>0){fs=q;ri=j;break}}
 if(fs<0){rec(LBL+' a route fits',false,{});continue}
 if(fs>0){setupStage(fs);arrive()}
 clearIsle();toExit();const ok=campPick(1,ri);
 if(!until(()=>jnOn(),6,'journey starts'))continue;const s=cut,dest=wv,r0=RUN&&RUN.s;
 rec(LBL+' forced journey plays',s.jn===k,{jn:s.jn});rec(LBL+' arrival checkpoint written at the start',RUN&&RUN.s===wv-1&&RUN.st==='a',{RUN:RUN&&[RUN.s,RUN.st],wv});
 if(m==='skip'){play(R()*s.dur);tapK('enter')}
 until(()=>!jnOn(),s.dur+1,'journey ends');until(()=>!cut,6,'arrival hop ends');rest(LBL);
 rec(LBL+' arrived on the island',wv===dest&&P.x>=60&&P.x<=200&&P.on&&mode==='play',state());
 if(JN[k].castle)rec(LBL+' the Count is there',!!B&&B.hp>0&&!B.scGone,state());
 {const x0=P.x;press('d');play(.3);rel('d');if(!JN[k].castle)rec(LBL+' walk',P.x>x0+5,state())}}
FORCE='';
/* endless: win, E, then six endless isles (a mini boss on the fifth) */
{LBL='endless';window.__noCamp=0;newRun(0);setupStage(NS,routeOpts(NS)[0]);arrive();arm(0);B.s='idle';B.t=9;B.hp=1;hurtFoe(B,999,'H');
 until(()=>mode==='win',9,'win');play(.5);tapK('e');play(.1);
 for(let n=0;n<7;n++){LBL='endless '+wv+' '+CUR.goal;if(!arrive())break;rest(LBL);
  if(CUR.goal==='mini'){const o=enemies.find(e=>e.mini);o.hp=1;o.inv=0;hurtFoe(o,999,'H');rec(LBL+' finisher',!!SCN,state());until(()=>!SCN,6,'fin');until(()=>cleared,2,'cleared')}
  else clearIsle();
  play(.1);if(!toExit())break;if(!campPick(1+RI(3),RI(2)))break;if(!travel(R()<.5?-1:R()*4))break}
 rec('endless reached '+wv,wv>=NS+8,state())}
