import sys,re
s=open('/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/base.html').read()
a=int(sys.argv[2]) if len(sys.argv)>2 else 200;b=int(sys.argv[3]) if len(sys.argv)>3 else 150
for m in re.finditer(sys.argv[1],s):
  ln=s.count('\n',0,m.start())+1;print('--- line',ln);print(s[max(0,m.start()-a):m.end()+b].replace('\n','\n   '))
