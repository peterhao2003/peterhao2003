/* contact sheet: the leave walk on an island and on a tower summit, the start of a journey, the arrival (needs lib.js first) */
try{SHEET.start(3,400);const g2=l=>SHEET.grab(l+' fade='+fade.toFixed(2));
 leaveFrom(5,'clear');frames(1);g2('leave island start');frames(12);g2('leave island');frames(400,()=>cut.kind==='leave'?undefined:false);g2('journey start');
 frames(40);g2('journey t~.7');
 leaveFrom(6,'clear');frames(1);D.enter=1;frames(1);g2('after Enter in leave (arrive)');
 leaveFrom(6,'climb');frames(1);g2('leave tower start');frames(18);g2('leave tower mid');frames(400,()=>cut.kind==='leave'?undefined:false);g2('tower -> journey');
 frames(400,()=>cut.kind==='journey'?undefined:false);g2('arrive start');frames(12);g2('arrive mid');frames(200,()=>cut?undefined:false);g2('arrived');
}catch(e){SHEET.fail(e)}
SHEET.done();
