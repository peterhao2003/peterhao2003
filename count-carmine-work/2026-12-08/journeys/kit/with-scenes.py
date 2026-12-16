# usage: python3 -I with-scenes.py core.html out.html scene1.js [scene2.js ...]
# Inserts each scene file's text right after the marker line  /* @journey-scenes */  in core.html (in the order given).
import sys
s=open(sys.argv[1],encoding='utf-8').read();M='/* @journey-scenes */'
assert s.count(M)==1,'core.html must contain the marker exactly once'
blocks=[open(p,encoding='utf-8').read().strip()+'\n' for p in sys.argv[3:]]
s=s.replace(M,M+'\n'+''.join(blocks),1)
open(sys.argv[2],'w',encoding='utf-8').write(s);print(len(blocks),'scene blocks inserted')
