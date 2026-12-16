/* the owner's goal on Count Carmine (Normal): in each phase the ledge jumper takes at least twice the damage per minute he took on 1.4.1
   (LIVE: measured there with this same scripted hero, 6 seeds x 60 s), and the grounded hero takes less than a third of what the jumper takes */
const LIVE=[0,658,868,1442];const res={};
/* also: he never idles (under 35% of the time) and keeps moving (15 moves a minute or more) against both heroes */
for(const ph of [1,2,3]){let j=0,g=0,idle=0,mpm=99;for(const sd of [1,2,3]){const a=fight(1,ph,mkJumper('ledge'),60,{}),b=fight(1,ph,mkGround(),60,{});j+=a.dpm/3;g+=b.dpm/3;idle=Math.max(idle,a.idle,b.idle);mpm=Math.min(mpm,a.mpm,b.mpm)}
 rec(`phase ${ph}: he never stands idle (idle at most ${R2(idle)}%, at least ${R2(mpm)} moves a minute)`,idle<35&&mpm>=15,{idle,mpm});
 res[ph]={jumper:R2(j),grounded:R2(g),live:LIVE[ph],ratio:R2(j/LIVE[ph])};
 rec(`phase ${ph}: the ledge jumper takes ${R2(j)}%/min, at least twice the ${LIVE[ph]}%/min of 1.4.1`,j>=2*LIVE[ph],res[ph]);
 rec(`phase ${ph}: the grounded hero takes ${R2(g)}%/min, under a third of the jumper's`,g*3<j,res[ph])}
out.data.res=res;
