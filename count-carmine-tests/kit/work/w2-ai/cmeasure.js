/* measure: damage per minute (share of max health, %) for the scripted heroes, per phase, a few seeds; idle share. Rows go in rec names. */
const SEC=+(window.__SEC||60),SEEDS=window.__SEEDS||[1,2,3],D0=window.__D===undefined?1:+window.__D;
const bots={ledge:()=>mkJumper('ledge'),steer:()=>mkJumper('steer'),ground:()=>mkGround()};
const R={};
for(const ph of (window.__PHS||[1,2,3]))for(const bn in bots)if(!window.__BOTS||window.__BOTS.includes(bn))for(const hold of (window.__HOLDS||[1,.3])){if(bn==='ground'&&hold<1&&!window.__GLOW)continue;
 let dpm=0,idle=0,mpm=0,hits=0,stag=0;const by={},cnt={};
 for(const sd of SEEDS){window.__rs=sd*7919;bs=sd*104729;const r=fight(D0,ph,bots[bn](),SEC,{hold});dpm+=r.dpm;idle+=r.idle;mpm+=r.mpm;hits+=r.hits;stag+=r.stag;
  for(const k in r.by)by[k]=R2((by[k]||0)+r.by[k]/SEEDS.length);for(const k in r.cnt)cnt[k]=(cnt[k]||0)+r.cnt[k]}
 const n=SEEDS.length,row={ph,bot:bn,hold,dpm:R2(dpm/n),idle:R2(idle/n),mpm:R2(mpm/n),hits:R2(hits/n),parried:R2(stag/n)};
 R[ph+bn+hold]=row;
 rec(`ROW ph${ph} ${bn} hp${hold}: dmg/min ${row.dpm}% idle ${row.idle}% moves/min ${row.mpm} hits ${row.hits} parried ${row.parried} | by ${JSON.stringify(by)} | cnt ${JSON.stringify(cnt)}`,true)}
out.data.R=R;
