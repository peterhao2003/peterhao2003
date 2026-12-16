# recipe text helpers on base.html: find a recipe's text, its top-level keys
import re
B='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/base.html'
S=open(B).read()
def find(name,s=None):
  s=s or S;hits=[m.start() for m in re.finditer(r'(?<![A-Za-z0-9_])'+re.escape(name)+r':\{(?=[^{}]*?(w:|L:|v:|g:|rv:|vr:))',s)]
  out=[]
  for h in hits:
    i=s.index('{',h);d=0;j=i
    while True:
      c=s[j]
      if c in '{[':d+=1
      elif c in '}]':d-=1
      if d==0:break
      j+=1
    t=s[h:j+1]
    if 'L:[' in t:out.append((h,t))
  return out
def top(t):
  # top-level key:value spans of a recipe text name:{...}
  i=t.index('{')+1;d=0;keys={};k0=i
  j=i
  while j<len(t)-1:
    c=t[j]
    if c in '{[(':d+=1
    elif c in '}])':d-=1
    elif c=="'" :
      j+=1
      while t[j]!="'":
        if t[j]=='\\':j+=1
        j+=1
    elif c==',' and d==0:
      seg=t[k0:j];keys[seg.split(':')[0]]=(k0,j);k0=j+1
    j+=1
  seg=t[k0:len(t)-1];keys[seg.split(':')[0]]=(k0,len(t)-1)
  return keys
