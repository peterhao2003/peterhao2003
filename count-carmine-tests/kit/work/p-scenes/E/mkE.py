# helper: writes E/<name>.txt from (old,new) pairs after checking each old occurs exactly once in the page built so far
import sys,os,subprocess
D=os.path.dirname(os.path.abspath(__file__))
def put(name,pairs):
    s=open(D+'/../page.html',encoding='utf-8').read()
    for i,(o,n) in enumerate(pairs):
        c=s.count(o)
        if c!=1: print('NOT UNIQUE',name,i,c,o[:80]);sys.exit(1)
        s=s.replace(o,n,1)
    for i,(o,n) in enumerate(pairs):
        open(D+'/%s%s.txt'%(name,chr(97+i) if len(pairs)>1 else ''),'w',encoding='utf-8').write(o+'\n=====>\n'+n)
    print('wrote',len(pairs),'edits for',name)
