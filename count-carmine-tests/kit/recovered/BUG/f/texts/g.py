import re,sys
s=open(sys.argv[1],encoding='utf-8').read().split('\n')
w=int(sys.argv[3]) if len(sys.argv)>3 else 140
for pat in sys.argv[2].split('||'):
  print('===',pat)
  for i,l in enumerate(s):
    for m in re.finditer(pat,l):
      print(i+1,':',l[max(0,m.start()-w):m.end()+w].replace('\n',' '))
