# python3 -I mktests.py: standalone test files in tests/ (each is libs + body in one function, as t.sh builds them), for run.sh <file> <dir> page.html
import os
W=os.path.dirname(os.path.abspath(__file__))
def mk(name,libs,body,head):
  s='(function(){\n/* '+head+' */\n'+''.join(open(W+'/'+l).read()+'\n' for l in libs)+'try{\n'+open(W+'/'+body).read()+"\n}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}\nfinish()})();\n"
  open(W+'/tests/'+name,'w').write(s)
mk('ai2-minis-fair.js',['mlib.js','mpol.js'],'mfair.js','w2-ai: the mini bosses\' answers to camping are fair (VTB=600000)')
mk('ai2-count-fair.js',['clib.js'],'cans.js','w2-ai: the Count\'s answers to camping are fair; every move answered on the floor (VTB=600000)')
mk('ai2-goal-minis.js',['mlib.js','mpol.js'],'goal-minis.js','w2-ai: the owner\'s goal on the mini bosses (VTB=600000)')
mk('ai2-goal-count.js',['clib.js'],'goal-count.js','w2-ai: the owner\'s goal on Count Carmine (VTB=600000)')
print('ok')
