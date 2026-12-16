/* more cases: second dagger facing left, throwing while running, the ready orb in the palm while running, a jump, low frame rate */
try{SHEET.start(3,390);
 const run=d=>{K.d=d>0?1:0;K.a=d<0?1:0};
 A.setup({w:4,race:'wolfkin',f:-1,foe:'zombie',fd:200});A.press('q');A.tick(30);
 A.press('q');A.hero('dagger2 L f0');A.tick(3);A.hero('dagger2 L release');A.tick(5);A.hero('dagger2 L follow');
 A.setup({w:0,arm:['legs','boots']});run(1);A.tick(10);A.press('q');A.hero('knife running f0');A.tick(3);A.hero('knife running release');A.tick(5);A.hero('knife running follow');run(0);
 A.setup({w:5,race:'vampire'});run(-1);A.tick(14);A.hero('orb ready, running L');A.press('q');A.tick(5);A.hero('orb cast running L');A.tick(8);A.hero('orb follow running L');run(0);
 A.setup({w:4});P.vy=-420;P.on=false;A.tick(8);A.press('q');A.hero('dagger in a jump f0');A.tick(3);A.hero('dagger jump release');A.tick(6);A.hero('dagger jump follow');
 A.setup({w:3,race:'goblin'});A.press('q');A.tick(2);A.hero('knife bow f2');A.tick(1);A.hero('knife bow f3');A.tick(17);A.hero('knife bow end f20');
}catch(e){SHEET.fail(e)}SHEET.done();
