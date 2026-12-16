(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;
 rec('the admin fingerprint in the page is in the strong format',/^p2\$200000\$[0-9a-f]{64}$/.test(ADMH),'');
 rec('the page wraps an old fingerprint exactly as the build script did (made-up value)',pwWrap('abcdef0123456789','cc-admin')==='p2$200000$22efd1ec2d8c74956a6214e0157c0112c7db58b3967c36a864739fa248c766a8','');
 const fake=pwWrap(pwHash('letmein','cc-admin'),'cc-admin');
 rec('a wrapped admin fingerprint opens with the right password, not a wrong one',pwCheck(pwHash('letmein','cc-admin'),'cc-admin',fake)&&!pwCheck(pwHash('letmeout','cc-admin'),'cc-admin',fake),'');
 toTitle();
 let t0=performance.now();setPw(2,'','hunter2');const ms=performance.now()-t0,m=SLOTS.s[2];
 rec('a new lock is stored strengthened, with a 32-character random salt',/^p2\$200000\$[0-9a-f]{64}$/.test(m.ph)&&/^[0-9a-f]{32}$/.test(m.salt)&&!JSON.stringify(SLOTS).includes('hunter2'),{ph:m.ph.slice(0,12),salt:m.salt.length});
 out.data.setMs=Math.round(ms);
 t0=performance.now();const right=pwOk(2,'hunter2');out.data.checkMs=Math.round(performance.now()-t0);
 rec('the right password opens it, a wrong or empty one does not',right&&!pwOk(2,'hunter3')&&!pwOk(2,''),'');
 rec('opening, renaming and deleting with a wrong password are refused',!openSlot(2,'nope')&&!renameSlot(2,'nope','X')&&!deleteSlot(2,'nope'),'');
 rec('opening with the right password works',openSlot(2,'hunter2')&&SLOT===2,{SLOT});
 rec('changing the password needs the old one',!setPw(2,'wrong','new1')&&setPw(2,'hunter2','new1')&&pwOk(2,'new1')&&!pwOk(2,'hunter2'),'');
 rec('removing the password works',setPw(2,'new1','')&&!slotLocked(2),'');
 /* a lock from before 1.4.1: quick fingerprint only */
 SLOTS.s[3]={n:'Old',t:5,salt:'k3j4h5g6',ph:pwHash('oldpass','k3j4h5g6')};const old=SLOTS.s[3].ph;
 rec('set up: an old-style lock opens before the upgrade',pwOk(3,'oldpass')&&!pwOk(3,'x'),'');
 rec('the upgrade strengthens it without the password',pwUp()&&SLOTS.s[3].ph!==old&&SLOTS.s[3].ph.startsWith('p2$')&&!pwUp(),'');
 rec('the same password still opens it afterwards, a wrong one does not',pwOk(3,'oldpass')&&!pwOk(3,'oldpas'),'');
 rec('the slot list keeps its time (the upgrade does not count as a change)',SLOTS.s[3].t===5,'');
 SLOTS.s[4]={n:'',t:1,salt:'a',ph:'p2$99999999$00'};t0=performance.now();const huge=pwOk(4,'x');
 rec('a lock with a silly number of rounds is refused at once (no freeze)',!huge&&performance.now()-t0<50,'');
 rec('the page code no longer compares the admin password the quick way',!/pwHash\(v,'cc-admin'\)===ADMH/.test(document.documentElement.innerHTML),'');
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
