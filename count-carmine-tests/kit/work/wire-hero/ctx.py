import sys,re
s=open(sys.argv[1],encoding='utf-8').read().split('\n')
pat=sys.argv[2];n=int(sys.argv[3]) if len(sys.argv)>3 else 100
for i,l in enumerate(s):
  for m in re.finditer(pat,l):
    a=max(0,m.start()-n);print(i+1,':',l[a:m.end()+n].replace('\n',' '))
