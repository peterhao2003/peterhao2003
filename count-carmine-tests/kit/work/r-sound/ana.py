import json,sys,collections,glob
R='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound'
files=sys.argv[1:]
LOG=[];EV=[];RUNS=[]
for f in files:
  d=json.load(open(f));tag=f.split('rec-')[-1][:-5]
  LOG+=[[x[0],tag+'|'+x[1]]+x[2:] for x in d.get('log',[])];EV+=[[x[0],tag+'|'+x[1]]+x[2:] for x in d.get('ev',[])];RUNS+=d.get('runs',[])
print('calls',len(LOG),'events',len(EV))
for r in RUNS:print('  ',r)
cnt=collections.Counter(x[2] for x in LOG)
# the engine plays one name (its resolved recipe) at most once per 40 ms: keep only what would really play
lastp={};PLAY=[]
for x in sorted(LOG,key=lambda x:(x[1],x[0])):
  k=(x[1],x[3] or x[2])
  if x[0]-lastp.get(k,-9)>=.04:lastp[k]=x[0];PLAY.append(x)
print('calls that really play (40 ms rule):',len(PLAY))
print('\nNO RECIPE:',sorted(set(x[2] for x in LOG if x[4])))
# rate: max calls of a name in any 1 s window (per run)
by=collections.defaultdict(list)
for x in PLAY:by[(x[1],x[2])].append(x[0])
worst={}
for (run,n),ts in by.items():
  ts.sort();j=0;m=0
  for i in range(len(ts)):
    while ts[i]-ts[j]>=1.0:j+=1
    m=max(m,i-j+1)
  if m>worst.get(n,(0,''))[0]:worst[n]=(m,run)
print('\nnames over 8 a second:');[print('  %-24s %3d/s in %s (total %d)'%(n,m,r,cnt[n])) for n,(m,r) in sorted(worst.items(),key=lambda a:-a[1][0]) if m>8]
# same tick pairs
tk=collections.defaultdict(set)
for x in LOG:tk[(x[1],x[0])].add(x[2])
pc=collections.Counter()
for s in tk.values():
  for a in s:
    for b in s:
      if a<b:pc[(a,b)]+=1
print('\nsame-tick pairs (count, share of the rarer name):')
for (a,b),c in pc.most_common():
  sh=c/min(cnt[a],cnt[b])
  if c>=3 and sh>=.6:print('  %-22s %-22s %4d  %.2f'%(a,b,c,sh))
# events without a sound within +-0.1 s
st=collections.defaultdict(list)
for x in LOG:st[x[1]].append(x[0])
for k in st:st[k].sort()
import bisect
def near(run,t,w=.1):
  a=st.get(run,[]);i=bisect.bisect_left(a,t-w);return i<len(a) and a[i]<=t+w
miss=collections.Counter();tot=collections.Counter()
rs={}
for e in EV:
  if e[2]=='run_start':rs[e[1]]=e[0]
for e in EV:
  if e[2]=='run_start' or e[0]-rs.get(e[1],-9)<.1:continue
  k=(e[2],e[3] if e[2] not in('pop','hero_hurt','shake','flash') else (e[3] if e[2]=='pop' else ''))
  tot[k]+=1
  if not near(e[1],e[0],.15):miss[k]+=1
print('\nevents with no sound within 0.1 s (missed/total):')
for k,v in sorted(miss.items(),key=lambda a:-a[1]):print('  %-14s %-26s %4d / %4d'%(k[0],k[1],v,tot[k]))
print('\nmost played:',cnt.most_common(40))
off=collections.Counter(x[2] for x in LOG if x[6] is not None and abs(x[6])>500)
print('\nplayed far off screen (>600 px from centre):',off.most_common(15))
odd=collections.Counter((x[2],x[7],x[8],x[9]) for x in LOG if x[7]!='play' or x[8] or x[9])
print('\nplayed outside play / in scene / in cut:',odd.most_common(15))
