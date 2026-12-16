# events against the sounds that should belong to them (same tick or the next two), hero-made sounds ignored
import json,glob,collections,re,sys,bisect
R='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound'
files=sys.argv[1:] or glob.glob(R+'/runs/rec-base-w*.json')
HERO=re.compile(r'^(hero_|swing_|bow_|punch|hit_|skill_|sw2_|knife|dagger_|orb_|shield_|air_smash|sky_shot|tri_|ui_|sp_gain|crescent)')
EXP={'foe_dead':re.compile(r'_die$|foe_die|totem_break|goblin_die|bomber_|tgob|mini_down|sw3_elite'),
 'foe_wind':re.compile(r'windup|tel_|groan|_aim|fuse|bow_draw|wraith_phase|shaman|spitter|harpy|wolf|sniper|archer|mini_|m_|bat_|sw3_|slime|knight|brute|goblin'),
 'shot_new':re.compile(r'shot|throw|spit|bolt|cast|arrow|lance|m_|c_|mini_|sw3_|knife|acid|bomb|bone|boulder|drop|tel_|archer'),
 'zone_fire':re.compile(r'burst|thunder|strike|land|boom|m_|c_|mini_|tide|geyser|slam|smash'),
 'chest_open':re.compile(r'chest|item'),'chest_new':re.compile(r'chest|item|tgob|mini_down')}
tot=collections.Counter();miss=collections.Counter();ex={}
for f in files:
  d=json.load(open(f));by=collections.defaultdict(list)
  for x in d['log']:
    if not HERO.match(x[2]):by[x[1]].append((x[0],x[2]))
  for k in by:by[k].sort()
  for e in d['ev']:
    if e[2] not in EXP:continue
    a=by.get(e[1],[]);i=bisect.bisect_left(a,(e[0]-.02,''));ok=False
    while i<len(a) and a[i][0]<=e[0]+.02:
      if EXP[e[2]].search(a[i][1]):ok=True;break
      i+=1
    k=(e[2],re.sub(r'\..*','',e[3]) if e[2]!='foe_wind' else e[3]);tot[k]+=1
    if not ok:miss[k]+=1;ex.setdefault(k,(f[-12:],e[1],e[0]))
for k,v in sorted(miss.items(),key=lambda a:-a[1]):print('%-10s %-24s %4d/%4d  e.g. %s'%(k[0],k[1],v,tot[k],ex[k]))
