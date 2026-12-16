# usage: ctx.py file pattern [width] [lines...]: show each regex match with `width` chars of context
import re,sys
f,pat=sys.argv[1],sys.argv[2];w=int(sys.argv[3]) if len(sys.argv)>3 else 120;only=set(int(x) for x in sys.argv[4:])
for i,l in enumerate(open(f,encoding='utf-8').read().split('\n'),1):
  if only and i not in only:continue
  for m in re.finditer(pat,l):print(i,'|',l[max(0,m.start()-w):m.end()+w])
