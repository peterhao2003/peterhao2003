# builds edits.json (applies to base.html with apply.py) and page.html. Recipe volume edits are tiny anchors on `name:{`.
import sys,json,math,subprocess,os,re
R='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound';K=R+'/../..'
sys.path.insert(0,R);from rlib import *
E=[]
def vset(name,newv,why=''):
  """set the recipe-level loudness v of a recipe (a tiny edit at the start of its text)"""
  f=[x for x in find(name) if x[0]>S.index('const SFX={')-100];f=[x for x in f if 'if(!SFX.' not in S[S.rfind('\n',0,x[0]):x[0]]] or f;assert len(f)==1,(name,len(f))
  h,t=f[0];k=top(t);fv=('%.2f'%newv).lstrip('0')
  if 'v' in k:
    a,b=k['v'];old=t[:b+1] if t[b]==',' else t[:b];new=t[:a]+'v:'+fv+t[b:b+1]
    # keep the anchor short: from the name to the end of the v value
    old=t[:b];new=t[:a]+'v:'+fv
  else:
    old=name+':{';new=name+':{v:'+fv+','
    if S.count(old)!=1:old=t[:t.index(',')+1];new=old.replace(name+':{',name+':{v:'+fv+',',1)
  assert S.count(old)==1,(name,old)
  E.append({'old_text':old,'new_text':new})
# 1. peaks: every recipe whose loudest of 4 renders, times its largest random volume step, reaches 1.0 gets v so it lands at 0.92
#    (the ones that stay under 1.0 even at their loudest are left as they are)
# 3. loudness: recipes far louder than their family (over +10 dB on an A-weighted loudest 60 ms, see loud.py) come down to the family's median
#    + 6 dB but never below -17.5 dB (the median of all sounds + 6); ledge_warn, a warning cue 12 dB under its family, goes up 6 dB.
#    Their numbers already include the peak fix for the two that had one. Values are the new recipe v
LOUD={'m_shatter':.46,'c_shield_break':.35,'jn_gate_ready':.52,'jn_gate_crystal':.58,'mini_roar_duelist':.57,'fin_bow_count_away':.55,
 'exe_gol_loose':.63,'forge_hiss':.63,'fin_bow_deflect':.50,'fin_tri_quench':.53,'ledge_warn':1.96}
for n,pk,vr,rv,m in json.load(open(R+'/runs/peakfix.json')):
  if m>=1.0 and n not in LOUD:vset(n,math.floor(rv*.92/m*100)/100)
for n,v in LOUD.items():vset(n,v)
# 2. hand edits, one file each in src/ (old_text / new_text pairs as JSON)
for f in sorted(os.listdir(R+'/src')):
  if f.endswith('.json'):E+=json.load(open(R+'/src/'+f))
json.dump(E,open(R+'/edits.json','w'),indent=0)
r=subprocess.run(['python3',K+'/apply.py',R+'/edits.json',K+'/base.html',R+'/page.html'],capture_output=True,text=True)
print(len(E),'edits',r.stdout[-300:],r.stderr[-600:])
