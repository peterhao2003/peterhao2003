/* one admin button. Returns true when it left the camp (a teleport), so the caller does not redraw the menu.
   The lock is checked first: while it is locked every button but Unlock is refused. A line that starts with ! from adDo is a refusal */
function admAct(a){
 if(a==='unlock'){const el=$('ad-pw'),v=String(el.value||'');el.value='';ADM=pwHash(v,'cc-admin')===ADMH;admM=ADM?'':'That password is not right.';adNo=!ADM;sfx(ADM?'ui_click':'ui_deny');if(ADM&&el.blur)el.blur();return false}
 if(!ADM){sfx('ui_deny');return false}
 const i=a.indexOf(':'),c=i<0?a:a.slice(0,i),k=i<0?'':a.slice(i+1);admM='';adNo=false;
 if(c==='lock'){ADM=false;sfx('ui_click');return false}
 if(c==='tp'){const r=/^\d{1,2}$/.test(k)&&admGo(+k);sfx(r?'ui_click':'ui_deny');return r}
 const m=adDo(c,k);adNo=!m||m[0]==='!';admM=m.replace(/^!/,'');sfx(adNo?'ui_deny':'ui_click');
 return false}
