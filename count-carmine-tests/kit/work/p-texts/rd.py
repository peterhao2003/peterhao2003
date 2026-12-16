import re,base64,json,sys
s=open(sys.argv[1],encoding='utf-8').read()
o=json.loads(base64.b64decode(re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',s).group(1)))
json.dump(o,sys.stdout,indent=0,ensure_ascii=False)
