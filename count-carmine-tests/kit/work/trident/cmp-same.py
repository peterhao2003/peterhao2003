# compares the data of t-same.js on base.html and on page.html (t/same-base/out.html, t/same-page/out.html)
import re,sys,json,base64,os
D=os.path.dirname(os.path.abspath(__file__))
def load(n):
    m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(os.path.join(D,'t',n,'out.html'),encoding='utf-8').read())
    return json.loads(base64.b64decode(m.group(1)))
a,b=load('same-base'),load('same-page')
bad=0
for k in a['data']['tab']:
    ok=a['data']['tab'][k]==b['data']['tab'][k];bad+=not ok;print('ok  ' if ok else 'FAIL','table',k,'unchanged')
for w in a['data']['dmg']:
    ok=a['data']['dmg'][w]==b['data']['dmg'][w];bad+=not ok;print('ok  ' if ok else 'FAIL','weapon',w,'scripted damage',a['data']['dmg'][w],'' if ok else 'page: '+b['data']['dmg'][w])
print('errors',a.get('errors'),b.get('errors'));print('SAME' if not bad else 'DIFFERENT',bad)
