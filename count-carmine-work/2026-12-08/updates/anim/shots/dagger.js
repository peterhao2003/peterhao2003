/* the daggers: first throw (side-arm from the hip), second throw (backhand), flight, metal glints on impact; human, facing right */
try{SHEET.start(3,390);
 A.setup({w:4,foe:'zombie',fd:200});
 A.hero('idle, 2 daggers');
 A.press('q');A.hero('1st f0 u=0 wind-up');
 A.tick(1);A.hero('1st f1 u=.017');
 A.tick(1);A.hero('1st f2 u=.033 snap');
 A.tick(1);A.hero('1st f3 u=.05 release');
 A.tick(3);A.hero('1st f6 u=.1 follow');
 A.tick(4);A.grab('1st flight f10',P.x+80,P.y-40,190);
 let n=0;while(knives.length&&n<40){A.tick(1);n++}
 A.grab('impact +0',A.foe.x,P.y-40,130);
 A.tick(3);A.grab('impact +3',A.foe.x,P.y-40,130);
 A.tick(6);A.grab('impact +9 (stuck)',A.foe.x,P.y-40,130);
 A.tick(12);P.kt=0;A.hero('idle, 1 dagger');
 A.press('q');A.hero('2nd f0 u=0 wind-up');
 A.tick(1);A.hero('2nd f1');
 A.tick(1);A.hero('2nd f2 snap');
 A.tick(1);A.hero('2nd f3 release');
 A.tick(3);A.hero('2nd f6 follow');
 A.tick(4);A.hero('2nd f10');
 A.tick(4);A.grab('2nd flight f14',P.x+100,P.y-40,190);
 n=0;while(knives.length&&n<40){A.tick(1);n++}
 A.tick(2);A.grab('2nd impact +2',A.foe.x,P.y-40,130);
 A.tick(20);A.hero('fists after');
}catch(e){SHEET.fail(e)}SHEET.done();
