/* the three throws on other races, armour, shields, weapons, facing left and in the air: wind-up (f0), release, follow-through */
try{SHEET.start(3,390);
 const row=(name,o,fr,air)=>{A.setup(o);if(air){P.y=G-90;P.on=false;P.vy=-120}
  const k=o.w===5&&o.race==='vampire'?'O':o.w===4?'D':'K',rel=k==='O'?5:3;
  if(o.dg!==undefined)P.dg=o.dg;
  A.press('q');A.hero(name+' f0');A.tick(rel);A.hero(name+' release');A.tick(fr||5);A.hero(name+' follow')};
 row('knife L human sword',{w:0,f:-1});
 row('knife wolfkin spear armour',{w:1,race:'wolfkin',arm:['helm','chest','legs','boots']});
 row('knife goblin sword+shield',{w:0,race:'goblin',sh:'std'});
 row('knife L sylph bow',{w:3,race:'sylph',f:-1});
 row('knife axe in the air',{w:2,arm:['chest']},5,1);
 row('dagger L goblin chest',{w:4,race:'goblin',arm:['chest'],f:-1});
 row('dagger2 L wolfkin',{w:4,race:'wolfkin',f:-1,dg:1});
 row('orb L vampire helm+chest',{w:5,race:'vampire',arm:['helm','chest'],f:-1});
 row('knife L tower shield',{w:1,f:-1,sh:'lng',arm:['chest','legs']});
}catch(e){SHEET.fail(e)}SHEET.done();
