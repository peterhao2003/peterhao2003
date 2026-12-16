import json, sys
E = []
def ed(i, old, new):
    E.append({'id': i, 'old_text': old, 'new_text': new})

ed('version', "const VERSION='1.2.0';", "const VERSION='1.3.0';")
ed('heading-id', '<h3>Sync between your devices</h3>', '<h3 id="sv-h">Sync between your devices</h3>')

ed('init-branch',
   "try{const c=window.claude;if(!c||typeof c.use!=='function'){CL.state='off';return}",
   "try{const c=window.claude;if(!c||typeof c.use!=='function'){await fileInit();if(menuOpen)render();return}")

ed('file-store',
   "\n/* ---------- save slots: names, password locks, opening, deleting ---------- */",
   """
/* ---------- the save file: when the game is served by its own helper (server.py) on this computer, each save is also kept as a JSON file.
   The helper is dressed up as the data store above, so the same merge rules apply. Slot names and passwords stay in the browser ---------- */
const onThisMac=()=>typeof location==='object'&&location.protocol==='http:'&&(location.hostname==='localhost'||location.hostname==='127.0.0.1');
async function fileReq(method,n,body){
 const r=await fetch('/__save/'+n,{method,cache:'no-store',keepalive:method!=='GET',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
 if(!r.ok)throw new Error('save file '+r.status);
 return r.json()}
/* a copy older than the slot's deletion is not brought back */
const fileDead=(n,d)=>{const m=SLOTS.s[n];return!!(m&&m.del&&((d&&d.save&&+d.save.t)||0)<m.del)};
const fileDB={doc(path){const n=['save','save2','save3','save4'].indexOf(path.split('/').pop())+1;   /* 0: the slot list, which has no file */
 return{
  async get(){if(!n)return{exists:false};const j=await fileReq('GET',n);return{exists:!!j.exists&&!fileDead(n,j.data),data:()=>j.data}},
  async set(d){if(n)await fileReq('PUT',n,d)},
  async delete(){if(n)await fileReq('DELETE',n)}}}};
async function fileInit(){
 CL.state='off';
 if(!onThisMac())return;
 CL.local=true;
 let info=null;try{const r=await fetch('/__save/info',{cache:'no-store'});info=r.ok?await r.json():null}catch(e){}
 if(!info||info.app!=='count-carmine')return;
 CL.file=String(info.folder||'');CL.state='sync';CL.db=fileDB;CL.uid='local';
 /* a browser that has lost its data: put the other slots back first, so the save menu shows them (the open slot is merged below) */
 for(let n=1;n<=4;n++){
  try{if(n===SLOT||localStorage.getItem(sKey(n))||localStorage.getItem(rKey(n)))continue;
   const q=await fileDB.doc(slotPath(n)).get(),d=q.exists&&q.data();
   if(d&&d.save){localStorage.setItem(sKey(n),JSON.stringify(d.save));if(d.run)localStorage.setItem(rKey(n),JSON.stringify({rt:+d.rt||0,run:d.run}))}}catch(e){}}
 TSIG='';CL.ref=fileDB.doc(slotPath(SLOT));await cloudSync()}

/* ---------- save slots: names, password locks, opening, deleting ---------- */""")

ed('status-text',
   "$('sv-cl').textContent={wait:'Connecting to your Claude account…',",
   """$('sv-h').textContent=CL.file?'Save file':'Sync between your devices';$('sv-sync').textContent=CL.file?'Save to the file now':'Sync now';
 $('sv-cl').textContent=CL.file?{wait:'Looking for the save file…',sync:'Writing the save file…',ok:'Saved at '+clock(CL.last)+' to '+CL.file+'/save'+SLOT+'.json.',err:'The save file could not be read or written just now. Your progress is still saved in this browser. Check that the window that started the game is still open.',off:'The save file is not available just now.'}[CL.state]+' The game keeps this file up to date by itself and reads it back if the browser loses its data. Save names and passwords are not in it.':CL.local?'No save file here. Start the game with start-game.command to also keep your progress in a JSON file. The save code below works everywhere.':{wait:'Connecting to your Claude account…',""")

ed('delete-warning',
   "(CL.db?', on every device you play on':'')",
   "(CL.file?' (a copy of its save file is kept in the \"old\" folder)':CL.db?', on every device you play on':'')")

json.dump(E, open(sys.argv[1], 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(E), 'edits')
