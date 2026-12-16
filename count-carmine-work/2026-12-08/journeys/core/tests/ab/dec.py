# dec.py out.html : prints the full JSON result of a run.sh test
import re,sys,json,base64
m=re.search(r'<pre id="__t">B64\[([A-Za-z0-9+/=]+)\]',open(sys.argv[1],encoding='utf-8').read())
print(json.dumps(json.loads(base64.b64decode(m.group(1))),indent=1) if m else 'NO RESULT')
