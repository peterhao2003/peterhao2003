import json,math,sys,itertools
R='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound'
rows={q['name']:q for q in json.load(open(R+'/runs/all-%s.json'%(sys.argv[1] if len(sys.argv)>1 else 'base')))}
def env(q,n=12):
  e=q['env'][:n];e=e+[0]*(n-len(e));m=max(e) or 1;return [x/m for x in e]
def dist(a,b):
  A,Bq=rows[a],rows[b]
  sb=sum(abs(math.sqrt(x)-math.sqrt(y)) for x,y in zip(A['bands'],Bq['bands']))   # spectrum shape (0..~2)
  sl=abs(math.log2(max(.02,A['len'])/max(.02,Bq['len'])))                         # length, in doublings
  se=sum(abs(x-y) for x,y in zip(env(A),env(Bq)))/12                               # loudness over time
  sc=abs(math.log2(max(50,A['cen'])/max(50,Bq['cen'])))                            # brightness, in octaves
  return sb+sl*.5+se+sc*.5
sets={'swings':['swing_sword','swing_spear','swing_axe','swing_dagger','swing_rapier','punch','bow_draw'],
 'heavy':['swing_sword_heavy','swing_spear_heavy','swing_axe_heavy','swing_dagger_heavy','swing_rapier_heavy'],
 'tel':['tel_blue','tel_red','tel_purple','foe_windup'],
 'roar':[n for n in rows if n.startswith('mini_roar')],'phase':[n for n in rows if n.startswith('mini_phase')],
 'hits':['hit_light','hit_heavy','hit_crit','hit_guard','hero_block','hero_parry']}
for k,l in sets.items():
  ps=sorted((dist(a,b),a,b) for a,b in itertools.combinations(l,2))
  print(k,' '.join('%s/%s %.2f'%(a.replace('swing_',''),b.replace('swing_',''),d) for d,a,b in ps[:6]))
