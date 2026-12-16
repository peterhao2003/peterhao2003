# builds edits.json (my block before "function scPcsSlide(", one hook line in drawP) and page.html from base.html
import json,subprocess,sys
K='/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT';D=K+'/work/w2-exe-b'
blk=open(D+'/blk.js').read().rstrip('\n')
E=[{'old_text':'\nfunction scPcsSlide(c,pcs,v){','new_text':'\n'+blk+'\nfunction scPcsSlide(c,pcs,v){'}]
if True:
 E.append({'old_text':"\n if(shFront)drawShield(sk,shX,shY,-.08,sk==='lng'?.78:.84);",'new_text':"\n if(pz&&pz.xbEg)xbEye(hy,pz.xbEg);\n if(shFront)drawShield(sk,shX,shY,-.08,sk==='lng'?.78:.84);"})
out=sys.argv[1] if len(sys.argv)>1 else D
json.dump(E,open(out+'/edits.json','w'),indent=1)
r=subprocess.run(['python3','-I',K+'/apply.py',out+'/edits.json',K+'/base.html',out+'/page.html'],capture_output=True,text=True)
print(r.stdout,r.stderr)
