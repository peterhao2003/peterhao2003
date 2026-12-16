LBL='probe';rec('new run starts',newRun(0),state());
let t0=performance.now();arrive();play(3);out.data.msPlay=(performance.now()-t0)/FN;
clearIsle();toExit();campPick(1,0);const f0=FN;t0=performance.now();travel(-1);out.data.msJn=(performance.now()-t0)/(FN-f0);
rest('after first journey');out.data.st=state();out.data.snd=SL.slice(-30);
