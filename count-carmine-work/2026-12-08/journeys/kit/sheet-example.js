/* example for shot.sh: a sheet of four moments of island 1 */
try{SHEET.start(2,520);localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
 for(const t of [0,1,2,3]){let k=0;while(k<60){step(1/60);k++}fade=0;draw();SHEET.grab('t='+t+' s')}}catch(e){SHEET.fail(e)}
SHEET.done();
