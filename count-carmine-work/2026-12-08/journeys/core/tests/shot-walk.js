/* contact sheet: the fallback 'walk' journey in several themes, the castle approach and an endless isle */
try{SHEET.start(3,400);
 const R=[[{th:'meadow'},'meadow'],[{th:'volcano'},'volcano'],[{th:'snow',w:3,race:'sylph'},'snow'],[{s:NS-1},'castle'],[{s:NS+3,th:'night'},'endless night'],[{th:'grave',w:2},'grave']];
 for(const [o,l] of R){jTest('',Object.assign({},o));const J=cut.j;
  for(const t of [.7,3.6,5.2]){jShot(t,l+' '+J.k+'>'+J.use+' t='+t)}}
}catch(e){SHEET.fail(e)}
SHEET.done();
