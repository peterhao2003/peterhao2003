/* contact sheet: for each variant in __V, the review journey at each time in __TS, zoomed __Z times around the hero */
try{SHEET.start(4,380);
 for(const v of window.__V){jTest('rv',v);for(const [t,l] of window.__TS){const J=rvAt(t);if(!J){SHEET.fail('journey ended at '+t);break}rvCell(v.label+' / '+l+' ('+J.seg.k+' u='+J.u.toFixed(2)+')',window.__Z||3,window.__DY)}}
}catch(e){SHEET.fail(e)}
SHEET.done();
