# usage: f.py file needle [ctx]  -> prints every occurrence with line number and ctx chars around it
import sys
s=open(sys.argv[1],encoding='utf-8').read();n=sys.argv[2];c=int(sys.argv[3]) if len(sys.argv)>3 else 150
i=s.find(n);k=0
while i>=0 and k<40:
    ln=s.count('\n',0,i)+1;print('L%d: %s'%(ln,s[max(0,i-c):i+len(n)+c].replace('\n','\\n')));print('--');k+=1;i=s.find(n,i+1)
print(k,'hits')
