import json,glob,sys,statistics as S
tag=sys.argv[1];R='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-sound'
rows=[]
for f in sorted(glob.glob(R+'/runs/%s-*.json'%tag)):rows+=json.load(open(f))
json.dump(rows,open(R+'/runs/all-%s.json'%tag,'w'))
print(len(rows),'recipes')
with open(R+'/runs/table-%s.txt'%tag,'w') as o:
  o.write('%-28s %-26s %6s %6s %6s %6s %6s\n'%('name','group','secs','peak','rmsdB','loud50','cenHz'))
  for q in sorted(rows,key=lambda q:(q['g'],q['name'])):o.write('%-28s %-26s %6.2f %6.2f %6.1f %6.1f %6d\n'%(q['name'],q['g'][:26],q['len'],q['pk'],q['db'],q['ldb'],q['cen']))
