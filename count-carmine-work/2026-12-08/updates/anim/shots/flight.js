/* close-ups in flight: the knife turning end over end, the dagger rolling with its glint, the orb wobbling with trail and drops;
   then a knife into the floor and an orb that runs out */
try{SHEET.start(4,290);
 const K=()=>knives[0];
 A.setup({w:0});A.press('q');A.tick(5);
 for(let i=0;i<4;i++){A.tick(1);A.grab('knife +'+(6+i),K().x-6,K().y,56)}
 A.setup({w:4});A.press('q');A.tick(5);
 for(let i=0;i<4;i++){A.tick(2);A.grab('dagger +'+(7+2*i),K().x-10,K().y,70)}
 A.setup({w:5,race:'vampire',foe:'zombie',fd:420});A.press('q');A.tick(14);
 for(let i=0;i<4;i++){A.tick(3);const k=K();A.grab('orb +'+(17+3*i),k.x-8,k.y,64)}
 A.setup({w:0,foe:'zombie',fd:230});P.y=G-200;P.on=false;P.vy=0;A.press('q');
 let n=0;while(knives.length&&n<60){P.y=G-200;P.vy=0;A.tick(1);n++}
 A.grab('knife into floor +0',thwL.length?thwL[0].x:P.x,G-12,90);A.tick(4);A.grab('floor +4 (quiver)',thwL.length?thwL[0].x:P.x,G-12,90);A.tick(14);A.grab('floor +18',thwL.length?thwL[0].x:P.x,G-12,90);
 A.tick(40);A.grab('floor +58 (faded)',P.x+150,G-12,90);
 A.setup({w:5,race:'vampire'});A.press('q');A.tick(20);const o=K(),ox=o.x,oy=o.y;o.tr=1500;A.tick(1);A.grab('orb runs out +0',ox,oy,90);A.tick(5);A.grab('orb runs out +5',ox,oy,90);
 A.setup({w:0,foe:'zombie',fd:200});A.press('q');n=0;while(knives.length&&n<40){A.tick(1);n++}A.tick(8);A.grab('knife glances off +8',A.foe.x-20,G-60,110);A.tick(8);A.grab('+16',A.foe.x-20,G-50,110);
}catch(e){SHEET.fail(e)}SHEET.done();
