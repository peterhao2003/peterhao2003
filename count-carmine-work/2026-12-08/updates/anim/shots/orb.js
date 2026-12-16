/* blood orbs: blood gathers in the palm as they recharge, held ready, the cast, flight with trail and drops, the splash; vampire, facing right */
try{SHEET.start(3,390);
 A.setup({w:5,race:'vampire',foe:'zombie',fd:220});
 P.kt=.45;P.ktM=5;A.hero('gather (recharge .45 s left)');
 A.tick(12);A.hero('gather (.25 s left)');
 A.tick(14);A.hero('ready: held in the palm');
 A.press('q');A.hero('cast f0 u=0 wind-up');
 A.tick(2);A.hero('f2 u=.033');
 A.tick(2);A.hero('f4 u=.067 snap');
 A.tick(1);A.hero('f5 u=.083 release');
 A.tick(3);A.hero('f8 u=.133 follow',130);
 A.tick(4);A.grab('f12 orbs rise in a fan',P.x+30,P.y-90,200);
 A.tick(10);A.grab('f22 homing, trails, drops',P.x+110,P.y-80,220);
 let n=0;while(knives.length>=3&&n<60){A.tick(1);n++}
 A.grab('first splash +0',A.foe.x,P.y-40,130);
 A.tick(4);A.grab('splash +4',A.foe.x,P.y-40,130);
 A.tick(8);A.grab('splash +12',A.foe.x,P.y-40,130);
 A.tick(4);A.grab('splash +16',A.foe.x,P.y-40,130);
 A.tick(20);A.hero('after (recharging)');
}catch(e){SHEET.fail(e)}SHEET.done();
