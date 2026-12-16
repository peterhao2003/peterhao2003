# python3 -I mtab3.py: per mini boss, mean over seeds 1-3 and over his first and last phase: damage per minute (% of max health) for the
# jumper (Normal) and the grounded hero (Easy) on live141 / base / page, the ratios, moves used, idle share, longest gap between moves
import re,json,base64,os
W=os.path.dirname(os.path.abspath(__file__))
def load(n):
  p=W+'/runs/'+n+'/out.html'
  if not os.path.exists(p):return None
  m=re.search(r'B64\[([A-Za-z0-9+/=]+)\]',open(p).read())
  return json.loads(base64.b64decode(m.group(1)))['data']['res'] if m else None
B=['warlord','archmage','golem','necro','duelist','champion'];agg={}
for kind in ['mj','mg']:
  for pg in ['live','base','page']:
    for sd in '123':
      r=load(f'{kind}-{pg}-{sd}')
      if not r: continue
      for b in B:
        for ph,v in r[b].items():
          a=agg.setdefault((kind,pg,b),{'dpm':[],'idle':[],'gap':[],'used':set(),'all':set(),'ans':[],'starts':[]})
          a['dpm'].append(v['dpm']);a['idle'].append(v['idle']);a['gap'].append(v['maxGap']);a['used']|=set(v['cnt']);a['ans'].append(v['answers']);a['starts'].append(v['starts'])
mean=lambda l:sum(l)/len(l) if l else float('nan')
print(f"{'boss':9} | jumper Normal dpm: live  base  page  page/live | grounded Easy dpm: live base page page/live | jumper/grounded(page) | answers% jumper page | idle% j/g page | maxGap page | moves used (grounded page)")
tl={};
for b in B:
  g=lambda k,p,f='dpm':mean(agg.get((k,p,b),{}).get(f,[]))
  jl,jb,jp=g('mj','live'),g('mj','base'),g('mj','page');gl,gb,gp=g('mg','live'),g('mg','base'),g('mg','page')
  a=agg.get(('mj','page',b),{});ap=100*sum(a.get('ans',[0]))/max(1,sum(a.get('starts',[1])))
  used=len(agg.get(('mg','page',b),{}).get('used',set()))
  for k,v in [('jl',jl),('jb',jb),('jp',jp),('gl',gl),('gb',gb),('gp',gp)]:tl[k]=tl.get(k,0)+v
  print(f"{b:9} | {jl:7.0f} {jb:6.0f} {jp:6.0f} {jp/jl:6.2f}x | {gl:5.0f} {gb:5.0f} {gp:5.0f} {(gp/gl if gl else float('nan')):5.2f}x | {jp/max(gp,1e-9):6.1f}x | {ap:4.0f}% | {g('mj','page','idle'):4.1f}/{g('mg','page','idle'):4.1f} | {max(agg.get(('mj','page',b),{}).get('gap',[0])+agg.get(('mg','page',b),{}).get('gap',[0])):4.1f} | {used}")
print(f"{'total':9} | {tl['jl']:7.0f} {tl['jb']:6.0f} {tl['jp']:6.0f} {tl['jp']/tl['jl']:6.2f}x | {tl['gl']:5.0f} {tl['gb']:5.0f} {tl['gp']:5.0f} {tl['gp']/tl['gl']:5.2f}x")
