# Rebuilds the final gameplay suite: takes the recovered a.js (the whole-file write of 2026-12-07 03:34) and replays, in order,
# every recorded change of history-a.txt that touched it. Every old text must occur exactly once at that moment.
# usage: python3 -I replay.py <recovered a.js> <out gameplay.js>
import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
STEPS = []
def step(when, pairs): STEPS.append((when, pairs))

# 2026-12-07 03:35:40 (source 0:7808): four checks brought in line with the game
step('12-07 03:35:40', [
 ("castle(0,2);zones=[];B.x=P.x;B.s='dive3';B.y=G-60;upB(DT);const dz=zones[zones.length-1];",
  "castle(0,2);zones=[];B.x=P.x;B.s='dive3';B.y=G-60;for(let i=0;i<60&&B.s==='dive3';i++)upB(DT);const dz=zones[zones.length-1];"),
 ("const sw=touchLoss('wraith',0,undefined,o=>{o.y=P.y-26;o.phz=0});",
  "const sw=touchLoss('wraith',0,undefined,o=>{o.y=P.y-26;o.phz=0;o.s='solid';o.tm=1});"),
 ("const blk=(face)=>{stage(7,'clear',0);P.f=face;const o=foe('zombie',410);press('f');step(DT);log=[];run(.2);rel('f');return touches().length};",
  "const blk=(face)=>{stage(7,'clear',0);P.f=face;const o=foe('zombie',410);log=[];press('f');step(DT);run(.2);rel('f');return touches().length};"),
 ("castle(0,1);const p0=PL.find(q=>!q.mvx&&!q.cr&&!q.bo&&q.w>60);P.x=p0.x+p0.w/2;P.y=p0.y-30;P.vy=200;P.on=false;press('w');let tt=0,bounce=0;while(tt<.5){safe();step(DT);tt+=DT;if(P.vy<-400&&p0.dead>0)bounce=1}rel('w');\n rec('a jump pressed just before landing still springs you off the breaking platform',bounce===1,{bounce,dead:p0.dead});",
  "castle(0,1);const p0=PL.find(q=>!q.mvx&&!q.cr&&!q.bo&&q.w>60);P.x=p0.x+p0.w/2;P.y=p0.y-30;P.vy=200;P.on=false;P.jc=P.maxj;let tt=0,bounce=0,fr=-1;while(tt<.6){safe();step(DT);tt+=DT;if(p0.dead>0&&fr<0)fr=0;if(fr>=0)fr++;if(fr===4)press('w');if(fr===5)rel('w');if(fr>4&&P.vy<-400)bounce=1}\n rec('landing on it gives your jumps back: a jump pressed as it falls away still lifts you',bounce===1,{bounce,dead:p0.dead,fr});"),
])
# 2026-12-07 03:36:15 (source 0:7862): the counter fr clashed with an earlier const fr, renamed to fz
step('12-07 03:36:15', [
 ("let tt=0,bounce=0,fr=-1;while(tt<.6){safe();step(DT);tt+=DT;if(p0.dead>0&&fr<0)fr=0;if(fr>=0)fr++;if(fr===4)press('w');if(fr===5)rel('w');if(fr>4&&P.vy<-400)bounce=1}",
  "let tt=0,bounce=0,fz=-1;while(tt<.6){safe();step(DT);tt+=DT;if(p0.dead>0&&fz<0)fz=0;if(fz>=0)fz++;if(fz===4)press('w');if(fz===5)rel('w');if(fz>4&&P.vy<-400)bounce=1}"),
 ("{bounce,dead:p0.dead,fr});", "{bounce,dead:p0.dead,fz});"),
])
# 2026-12-07 03:54:17 (source 0:8513): the knife has its own timer (P.ktk); version 1.1.1
step('12-07 03:54:17', [
 ("stage(7,'clear',0);P.w=0;stats();P.kt=0;press('q');step(DT);rel('q');const kk=P.kt,kd=P.kd;",
  "stage(7,'clear',0);P.w=0;stats();P.kt=0;P.ktk=0;press('q');step(DT);rel('q');const kk=P.ktk,kd=P.kd;"),
 ("rec('the version is 1.1.0',VERSION==='1.1.0');", "rec('the version is 1.1.1',VERSION==='1.1.1');"),
])
# the version check followed every release (sources 0:9376, 0:11417, 0:12474, 0:15718, 0:16909, 0:17065, 0:17398, 0:18196)
for when, a, b in [('12-07 04:24:25', '1.1.1', '1.2.0'), ('12-07 07:15:40', '1.2.0', '1.3.0'), ('12-07 11:45:11', '1.3.0', '1.3.1'),
                   ('12-07 15:43:23', '1.3.1', '1.3.2'), ('12-08 02:19:21', '1.3.2', '1.3.3'), ('12-08 02:22:56', '1.3.3', '1.3.4'),
                   ('12-08 02:28:22', '1.3.4', '1.3.5'), ('12-08 03:40:03', '1.3.5', '1.4.0')]:
    step(when, [("rec('the version is %s',VERSION==='%s');" % (a, a), "rec('the version is %s',VERSION==='%s');" % (b, b))])
# 2026-12-08 03:40:54 (source 0:18223): 1.4.0 made the bosses deadlier (heavy-move floors 30/35/40% and 25%, damage x1.6)
step('12-08 03:40:54', [
 ("rec('the Count: floor, vortex, bat tide and jump smash take at least 20% / 25% / 30%',['floor','vortex','tide','smash'].every(m=>zp[m+1]===.2&&zp[m+2]===.25&&zp[m+3]===.3),zp);",
  "rec('the Count: floor, vortex, bat tide and jump smash take at least 30% / 35% / 40% (1.4.0)',['floor','vortex','tide','smash'].every(m=>zp[m+1]===.3&&zp[m+2]===.35&&zp[m+3]===.4),zp);"),
 ("rec('the Count: the dive landing takes at least 25% in phase 2',dz&&dz.pc===.25,dz);",
  "rec('the Count: the dive landing takes at least 35% in phase 2 (1.4.0)',dz&&dz.pc===.35,dz);"),
 ("rec('the floor eruption: 100 of 500 on Easy, 600 of 3000 on Hard, still 220 for a hero with 100 health on Hard',near(f1,100,.5)&&near(f2,600,.5)&&near(f3,220,.5),{f1,f2,f3});",
  "rec('the floor eruption: 150 of 500 on Easy, 900 of 3000 on Hard, still 352 (22 x 1.6 x 10) for a hero with 100 health on Hard (1.4.0)',near(f1,150,.5)&&near(f2,900,.5)&&near(f3,352,.5),{f1,f2,f3});"),
 ("rec('the final thrust (Eclipse) takes at least 30%, the purple lunge 20%',th3&&th3.pc===.3&&gr&&gr.pc===.2,{th3,gr});",
  "rec('the final thrust (Eclipse) takes at least 40%, the purple lunge 30% (1.4.0)',th3&&th3.pc===.4&&gr&&gr.pc===.3,{th3,gr});"),
 ("&&mc&&mc.pc===.15&&ms&&ms.pc===.15&&mr&&mr.pc===.15&&mfl&&mfl.pc===.15&&ml&&ml.pc===.15,out.data.mini);",
  "&&mc&&mc.pc===.25&&ms&&ms.pc===.25&&mr&&mr.pc===.25&&mfl&&mfl.pc===.25&&ml&&ml.pc===.25,out.data.mini);"),
 ("rec('mini bosses: floor, boulder, cleave, smash, roll, flare and leap take at least 15%',mf&&mf.pc===.15&&mb&&mb.pc===.15",
  "rec('mini bosses: floor, boulder, cleave, smash, roll, flare and leap take at least 25% (1.4.0)',mf&&mf.pc===.25&&mb&&mb.pc===.25"),
])
n = 0
for when, pairs in STEPS:
    for a, b in pairs:
        c = s.count(a)
        if c != 1: sys.exit('STOP at %s: old text occurs %d times: %s' % (when, c, a[:70]))
        s = s.replace(a, b); n += 1
open(dst, 'w', encoding='utf-8').write(s)
print('replayed', n, 'changes in', len(STEPS), 'steps;', s.count("rec('"), "rec( calls")
