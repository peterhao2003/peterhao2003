import sys,re
s=open(sys.argv[1]).read().split('\n')
pat=sys.argv[2];a=int(sys.argv[3]) if len(sys.argv)>3 else 150;b=int(sys.argv[4]) if len(sys.argv)>4 else 150
for i,l in enumerate(s):
  for m in re.finditer(re.escape(pat),l):
    print(f"{i+1}: ...{l[max(0,m.start()-a):m.end()+b]}...")
