/* the throwing knife: wind-up, release, follow-through, flight, impact; human, facing right */
try{SHEET.start(3,390);
 A.setup({w:0,foe:'zombie',fd:190});
 A.hero('idle before Q',100);
 A.press('q');A.hero('f0 u=0 wind-up',100);
 A.tick(1);A.hero('f1 u=.017',100);
 A.tick(1);A.hero('f2 u=.033 snap',100);
 A.tick(1);A.hero('f3 u=.05 release',100);
 A.tick(2);A.hero('f5 u=.083 follow',100);
 A.tick(3);A.hero('f8 u=.133',100);
 A.tick(5);A.grab('14/60 flight',P.x+90,P.y-40,200);
 let n=0;while(knives.length&&n<40){A.tick(1);n++}
 A.grab('impact +0 ('+(14+n)+'/60)',A.foe.x,P.y-40,150);
 A.tick(3);A.grab('impact +3',A.foe.x,P.y-40,150);
 A.tick(6);A.grab('impact +9',A.foe.x,P.y-40,150);
 A.tick(10);A.hero('after 0.5s+',100);
}catch(e){SHEET.fail(e)}SHEET.done();
