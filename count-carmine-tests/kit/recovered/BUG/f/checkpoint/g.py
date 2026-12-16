import sys,re
s=open(sys.argv[1],encoding='utf-8').read().split('\n')
w=int(sys.argv[3]) if len(sys.argv)>3 else 150
for i,l in enumerate(s,1):
    for m in re.finditer(sys.argv[2],l):
        a=max(0,m.start()-w);print(i,':',l[a:m.end()+w])
