/* robustness: a scene that throws, a scene that is missing, a change of screen scale mid-journey, every theme and kind name */
(function(){try{
 window.__jerr=[];
 JNY.badinit={init(J){throw new Error('boom in init')}};
 let J=jTest('badinit');rec('a scene whose init throws falls back to the walk',J.use==='walk'&&J.sc===JNY.walk&&window.__jerr.length===1&&J.segs.length>0,{use:J.use,jerr:window.__jerr.length});
 frames(30);rec('... and keeps running',cut&&cut.kind==='journey'&&cut.j.t>.4,{kind:cut&&cut.kind});
 JNY.baddraw={init(J){JNY.walk.init(J)},world(J){if(J.t>1)throw new Error('boom in world')}};
 jTest('baddraw');const w0=wv;frames(120);rec('a scene that throws while drawing ends the journey, the game goes on',(!cut||cut.kind==='arrive')&&wv===w0+1&&window.__jerr.length===2,{kind:cut&&cut.kind,jerr:window.__jerr.length});
 JNY.badstep={init(J){JNY.walk.init(J)},step(J){if(J.t>.5)throw new Error('boom in step')}};
 jTest('badstep');const w1=wv;frames(60);rec('a scene that throws in step ends the journey too',(!cut||cut.kind==='arrive')&&wv===w1+1&&window.__jerr.length===3,{kind:cut&&cut.kind});
 J=jTest('nosuchkind');rec('a missing kind uses the walk fallback',J.k==='nosuchkind'&&J.use==='walk',{k:J.k,use:J.use});
 window.__jerr=[];
 {const J=jTest('demo');const w0=wv;frames(600,()=>cut?undefined:false);rec('the skeleton scene from JOURNEY-API.md runs to the next island',J.use==='demo'&&wv===w0+1&&!window.__jerr.length,{use:J.use,jerr:window.__jerr})}
 /* screen scale: the scene's cached pictures are rebuilt */
 J=jTest('');jAt(1);draw();const c0=J.cv.walk;J.S=-1;draw();rec('a new screen scale empties J.cv and the scene rebuilds its pictures',J.S===S&&J.cv.walk&&J.cv.walk!==c0,{S:J.S});
 /* every theme with every kind name (missing kinds fall back), drawn at a few moments */
 const kinds=['walk','bridge','climb','trail','cave','stairs','ridge','ruins','falls'],ths=Object.keys(TH).filter(k=>k!=='castle');let n=0,fails=[];
 for(const th0 of ths)for(const k of kinds){try{jTest(k,{th:th0});for(const t of [.5,3]){jAt(t);draw()}dirty=true;draw();n++}catch(e){fails.push(th0+'/'+k+': '+e)}}
 rec('every theme with every kind runs and draws (also after a resize marks the caches dirty)',!fails.length&&n===ths.length*kinds.length&&!window.__jerr.length,{n,fails:fails.slice(0,3),jerr:window.__jerr.slice(0,2)});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
