# build.py in.html out.html : the 1.4.1 save seal and stronger password locks. Prints only counts, never fingerprints or keys.
import re,sys,hashlib,secrets
s=open(sys.argv[1],encoding='utf-8').read()
PWI=200000
sha=open(sys.argv[0].rsplit('/',1)[0]+'/crypto/sha.js',encoding='utf-8').read().strip()
E=[]
def ed(old,new):E.append((old,new))
ed("const VERSION='1.4.0';","const VERSION='1.4.1';")
ed("const clone=v=>JSON.parse(JSON.stringify(v));\n","const clone=v=>JSON.parse(JSON.stringify(v));\n\n"+sha+"\n"
 "/* the save seal: every save file and save code the game makes carries an HMAC of its contents, so a copy changed by hand is not used.\n"
 "   The key is in this page, so this stops casual edits, not someone who reads the code */\n"
 "const SEALK=hmacKey(u8('count-carmine seal|"+secrets.token_hex(16)+"')),\n"
 " seal=d=>shaHex(hmac(SEALK,u8(stable({v:1,save:(d&&d.save)||{},run:(d&&d.run)||null,rt:(d&&+d.rt)||0})))),\n"
 " sealOk=d=>!!d&&typeof d.seal==='string'&&d.seal===seal(d);\n")
# passwords
ed("/* the lock is a plain game lock, not real security: the password itself is never stored, only a scrambled fingerprint of it */",
   "/* the lock is a plain game lock, not real security: the password itself is never stored, only a scrambled fingerprint of it.\n"
   "   Since 1.4.1 that fingerprint is strengthened with PBKDF2-SHA-256 ('p2$rounds$hex'), so guessing a password from it takes a very long time */")
ed("const pwOk=(n,pw)=>!slotLocked(n)||pwHash(String(pw||''),String(SLOTS.s[n].salt||''))===SLOTS.s[n].ph;",
   "const PWI="+str(PWI)+",pwWrap=(fp,salt)=>'p2$'+PWI+'$'+shaHex(pbk(u8(fp),u8('cc|'+salt),PWI));\n"
   "/* fp: the quick fingerprint of what was typed; ph: the stored one, strengthened (p2$) or from before 1.4.1 */\n"
   "function pwCheck(fp,salt,ph){ph=String(ph||'');if(ph.slice(0,3)!=='p2$')return fp===ph;const p=ph.split('$'),it=+p[1];return it>0&&it<=2e6&&shaHex(pbk(u8(fp),u8('cc|'+salt),it))===p[2]}\n"
   "/* locks from before 1.4.1 are strengthened as they are (no password needed): their quick fingerprint goes into PBKDF2 */\n"
   "function pwUp(){let ch=false;for(let n=1;n<=4;n++){const m=SLOTS.s[n];if(m&&m.ph&&String(m.ph).slice(0,3)!=='p2$'){m.ph=pwWrap(String(m.ph),String(m.salt||''));ch=true}}return ch}\n"
   "const rndHex=k=>{try{return shaHex(crypto.getRandomValues(new Uint8Array(k)))}catch(e){let t='';while(t.length<k*2)t+=Math.random().toString(16).slice(2);return t.slice(0,k*2)}};\n"
   "const pwOk=(n,pw)=>{if(!slotLocked(n))return true;const salt=String(SLOTS.s[n].salt||'');return pwCheck(pwHash(String(pw||''),salt),salt,SLOTS.s[n].ph)};")
ed("if(newPw){m.salt=Math.random().toString(36).slice(2,10);m.ph=pwHash(newPw,m.salt)}",
   "if(newPw){m.salt=rndHex(16);m.ph=pwWrap(pwHash(newPw,m.salt),m.salt)}")
ed("LOCKED=slotLocked(SLOT);SLOTSOK=true;","if(pwUp()&&!SLEEP)try{localStorage.setItem('cc_slots',JSON.stringify(SLOTS))}catch(e){}\nLOCKED=slotLocked(SLOT);SLOTSOK=true;")
ed("if(ch){try{localStorage.setItem('cc_slots',JSON.stringify(SLOTS))}catch(e){}applyDeleted()}return ch}",
   "if(ch){pwUp();try{localStorage.setItem('cc_slots',JSON.stringify(SLOTS))}catch(e){}applyDeleted()}return ch}")
ed("ADM=pwHash(v,'cc-admin')===ADMH;","ADM=pwCheck(pwHash(v,'cc-admin'),'cc-admin',ADMH);")
# the admin fingerprint, wrapped the same way (computed here, never printed)
m=re.findall(r"const ADMH='([0-9a-f]{16})',",s);assert len(m)==1,'ADMH not found once'
ed("const ADMH='"+m[0]+"',","const ADMH='p2$"+str(PWI)+"$"+hashlib.pbkdf2_hmac('sha256',m[0].encode(),b'cc|cc-admin',PWI).hex()+"',")
# the file: sealed on the way out, checked on the way in
ed("const r=await fetch('/__save/'+n,{method,cache:'no-store',keepalive:method!=='GET',headers:h,body:body?JSON.stringify(body):undefined});",
   "const r=await fetch('/__save/'+n,{method,cache:'no-store',keepalive:method!=='GET',headers:h,body:body?JSON.stringify(Object.assign({},body,{seal:seal(body)})):undefined});")
ed("   The helper is dressed up as the data store above, so the same merge rules apply. Slot names and passwords stay in the browser ---------- */",
   "   The helper is dressed up as the data store above, so the same merge rules apply. Slot names and passwords stay in the browser.\n"
   "   Every file the game writes carries the seal; a file without a right one is used only if it is exactly what a game last wrote (files from before 1.4.1) ---------- */")
ed("const fileEdited=(n,edit,mine,gfp)=>",
   "/* is this file the game's own? sealed, or exactly what a game last wrote there (gfp: the helper's record), what this browser last saw there, or this browser's own copy */\n"
   "const fileOk=(n,d,gfp,mine)=>!!d&&(sealOk(d)||[String(gfp||''),fLast(n),mine?fHash(mine):''].includes(fHash(d)));\n"
   "const fileEdited=(n,edit,mine,gfp)=>")
ed("  const snap=await withTO(ref.get(),12000),remote=snap&&snap.exists?clone(snap.data()):null;\n  if(same()&&!SLEEP){\n   const mine0=localDoc(),edit=CL.file&&remote?+snap.edit||0:0,fresh=edit>fEdit(slot),gone=CL.file?+snap.del||0:0,\n    was=(snap&&snap.gfp)||was0,took=fresh&&!!was&&fHash(mine0)===was&&mode!=='play';let noted=false;",
   "  const snap=await withTO(ref.get(),12000);let remote=snap&&snap.exists?clone(snap.data()):null;\n  if(same()&&!SLEEP){\n   const mine0=localDoc(),edit=CL.file&&remote?+snap.edit||0:0,fresh=edit>fEdit(slot),gone=CL.file?+snap.del||0:0,was=(snap&&snap.gfp)||was0;\n"
   "   /* a file changed outside the game is not used: with progress in this browser the game writes its own over it (the helper keeps the changed one in old/), without any it leaves the file alone */\n"
   "   let sealed=false;if(CL.file&&remote&&!fileOk(slot,remote,snap.gfp,mine0)){if(docT(mine0)>0){remote=null;sealed=true}else{const e=new Error('sealed');e.code='sealed';throw e}}\n"
   "   const took=!!remote&&fresh&&!!was&&fHash(mine0)===was&&mode!=='play';let noted=false;")
ed("put=took||!remote||stable(","put=took||!remote||CL.file&&!sealOk(remote)||stable(")
ed("if(same()){if(fresh&&!took&&put)CL.note={n:slot,k:'kept'};","if(same()){if(fresh&&!took&&put)CL.note={n:slot,k:'kept'};if(sealed)CL.note={n:slot,k:'seal'};")
ed("else CL.state=CL.file&&c==='unreadable'?'bad':'err'}","else{CL.state=CL.file&&(c==='unreadable'||c==='sealed')?'bad':'err';CL.why=c}}")
ed("   const edit=+j.edit||0;\n   if(d&&fileEdited(n,edit,mine,String(j.gfp||''))){\n    /* changed by hand: this browser takes the file as it is, and writes it back so the helper knows the game has seen it */",
   "   const edit=+j.edit||0;\n   /* changed outside the game: not used; this browser's own progress goes over it below (the helper keeps the changed one in old/), and without any it is left alone */\n"
   "   let bad=false;if(d&&!fileOk(n,d,j.gfp,mine)){d=null;bad=true}\n"
   "   if(d&&fileEdited(n,edit,mine,String(j.gfp||''))){\n    /* replaced outside the game by a copy the game made (it has the seal, say from the old folder): this browser takes it as it is, and writes it back so the helper knows the game has seen it */")
ed("   else if(mine){if(docT(mine)>docT(d)&&!(d&&edit>fEdit(n)))await fileDB.doc(slotPath(n)).set(mine);else if(d&&fHash(d)===fHash(mine)){fSeen(n,d);fEditSet(n,edit)}}",
   "   else if(mine){if(docT(mine)>docT(d)&&!(d&&edit>fEdit(n))){await fileDB.doc(slotPath(n)).set(mine);if(bad)fEditSet(n,edit)}else if(d&&fHash(d)===fHash(mine)){if(!sealOk(d))await fileDB.doc(slotPath(n)).set(d);fSeen(n,d);fEditSet(n,edit)}}")
ed("   else if(d){localStorage.setItem(sKey(n),JSON.stringify(d.save));if(d.run)localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run}));fSeen(n,d)}}catch(e){}}",
   "   else if(d){localStorage.setItem(sKey(n),JSON.stringify(d.save));if(d.run)localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run}));fSeen(n,d);if(!sealOk(d))await fileDB.doc(slotPath(n)).set(d)}}catch(e){}}")
# save codes
ed("function makeCode(){try{return'CC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(localDoc()))))}catch(e){return''}}",
   "function makeCode(){try{const d=localDoc();d.seal=seal(d);return'CC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(d))))}catch(e){return''}}")
ed("if(!d||typeof d!=='object'||d.v!==1)return false;\n  const run=d.run;","if(!d||typeof d!=='object'||d.v!==1)return false;\n  if(!sealOk(d))return'seal';   /* changed by hand, or made before 1.4.1 */\n  const run=d.run;")
ed("svMsg(ok?(play?","svMsg(ok==='seal'?'This code was changed by hand, or made by a version of the game from before 1.4.1, so it cannot be loaded.':ok?(play?")
# texts
ed("bad:'save'+SLOT+'.json in '+CL.file+' cannot be read:","bad:CL.why==='sealed'?'save'+SLOT+'.json in '+CL.file+' was changed outside the game, so the game does not use it. It is left as it is for now: once you play this save, the game writes its own progress over it and keeps the changed file in the \"old\" folder.':'save'+SLOT+'.json in '+CL.file+' cannot be read:")
ed("{took:' The file had been changed outside the game, so the game now uses it as it is.',kept:' The file had been changed outside the game while this save was in use, so the game combined it with its own progress (that way things can be added, not taken away). The changed file is kept in the \"old\" folder.',",
   "{took:' The file had been replaced outside the game with a copy the game made itself (from the \"old\" folder, say), so the game now uses it as it is.',kept:' The file had been replaced outside the game with a copy the game made itself while this save was in use, so the game combined the two (that way things can be added, not taken away). The replaced file is kept in the \"old\" folder.',seal:' The file had been changed outside the game, so the game did not use it and saved its own progress over it. The changed file is kept in the \"old\" folder.',")
ed("reads it back if the browser loses its data. Save names and passwords are not in it.'","reads it back if the browser loses its data. It carries a seal, so a copy changed by hand is not used. Save names and passwords are not in it.'")
ed("Loading a code adds its unlocks to that device and never removes anything.</p>","Loading a code adds its unlocks to that device and never removes anything. A code changed by hand does not load.</p>")
for i,(o,n) in enumerate(E):
    c=s.count(o)
    if c!=1:print('edit',i,'found',c,'times:',repr(o[:100]));sys.exit(1)
    s=s.replace(o,n,1)
assert "pwHash(v,'cc-admin')===ADMH" not in s
open(sys.argv[2],'w',encoding='utf-8').write(s);print(len(E),'edits applied')
