/* full body with the ground: does the dropped weapon reach under the feet during a knife or orb throw? spear, axe, sword, rapier, both ways */
try{SHEET.start(4,290);
 const body=l=>A.grab(l,P.x+P.f*14,P.y-28,120);
 const row=(n,o)=>{A.setup(o);A.press('q');A.tick(3);body(n+' u=.05');A.tick(3);body(n+' u=.1');A.tick(4);body(n+' u=.17');A.tick(5);body(n+' u=.25')};
 row('spear',{w:1});row('axe L',{w:2,f:-1});row('sword',{w:0});row('rapier vamp L',{w:5,race:'vampire',f:-1});row('rapier human (knife)',{w:5});
 A.setup({w:0});P.sk.kni=4;stats();A.press('q');A.tick(2);A.hero('kni 4: fan f2');A.tick(1);A.hero('fan f3');A.tick(2);A.grab('fan f5',P.x+50,P.y-36,140);A.tick(4);A.grab('fan f9',P.x+90,P.y-36,180);
}catch(e){SHEET.fail(e)}SHEET.done();
