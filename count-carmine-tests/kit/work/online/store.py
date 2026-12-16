#!/usr/bin/env python3
# A pretend online store for tests. It answers like the real one:
#   GET / PUT / DELETE  /s/<43-letter id>.json    (a missing record reads as null)
# and has a few extras for the tests:
#   /t/<file>            a test page from the folder given as the second argument
#   /hold/<token>        answers only once /done/<token> was asked: keeps a test page "loading" until its test has finished
#   /dump  /count  /wipe everything in the store, how many requests came, empty the store
#   /fail/on  /fail/off  make the store answer "503 down" (to test what the game does when it cannot be reached)
#   /spoil/<id>          damage a record so that it can no longer be read
# usage: python3 -I store.py <port> <folder with test pages>      (listens on this computer only: ::1 and 127.0.0.1)
import sys, json, threading, socket, os
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

PORT = int(sys.argv[1]); ROOT = sys.argv[2]
DB = {}; EV = {}; FAIL = [False]; CNT = {'GET': 0, 'PUT': 0, 'DELETE': 0}; L = threading.Lock()

class H(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def log_message(self, *a): pass
    def out(self, code, body=b'', ctype='application/json'):
        self.send_response(code)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, PUT, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body)))
        self.end_headers(); self.wfile.write(body)
    def do_OPTIONS(self): self.out(204)
    def record(self, method):
        p = self.path.split('?')[0]
        if not (p.startswith('/s/') and p.endswith('.json')): return False
        k = p[3:-5]
        raw = self.rfile.read(int(self.headers.get('Content-Length') or 0)) if method == 'PUT' else b''
        if FAIL[0]: self.out(503, b'{"error":"down"}'); return True
        if len(k) != 43: self.out(401, b'{"error":"Permission denied"}'); return True
        with L:
            CNT[method] += 1
            if method == 'GET': b = json.dumps(DB.get(k)).encode()
            elif method == 'PUT':
                try: v = json.loads(raw)
                except Exception: self.out(400, b'{"error":"bad json"}'); return True
                ok = isinstance(v, dict) and set(v.keys()) == {'v', 't', 'iv', 'd'} and isinstance(v['d'], str) and len(v['d']) < 200000 \
                    and isinstance(v['iv'], str) and len(v['iv']) < 40 and isinstance(v['t'], (int, float)) and isinstance(v['v'], (int, float))
                if not ok: self.out(401, b'{"error":"Permission denied"}'); return True
                DB[k] = v; b = json.dumps(v).encode()
            else: DB.pop(k, None); b = b'null'
        self.out(200, b); return True
    def do_GET(self):
        p = self.path.split('?')[0]
        if self.record('GET'): return
        if p.startswith('/hold/'):
            EV.setdefault(p[6:], threading.Event()).wait(120); self.out(200, b'GIF89a', 'image/gif'); return
        if p.startswith('/done/'): EV.setdefault(p[6:], threading.Event()).set(); self.out(200, b'{}'); return
        if p == '/dump': self.out(200, json.dumps(DB).encode()); return
        if p == '/count': self.out(200, json.dumps(CNT).encode()); return
        if p == '/wipe':
            DB.clear(); FAIL[0] = False
            for k in CNT: CNT[k] = 0
            self.out(200, b'{}'); return
        if p.startswith('/fail/'): FAIL[0] = p.endswith('on'); self.out(200, b'{}'); return
        if p.startswith('/spoil/'):
            with L:
                r = DB.get(p[7:])
                if r: r['d'] = 'AAAA' + r['d'][4:]
            self.out(200, b'{}'); return
        if p.startswith('/t/'):
            f = os.path.join(ROOT, os.path.basename(p))
            if os.path.isfile(f): self.out(200, open(f, 'rb').read(), 'text/html; charset=utf-8'); return
        self.out(404, b'{"error":"not found"}')
    def do_PUT(self):
        if not self.record('PUT'): self.out(404, b'{}')
    def do_DELETE(self):
        if not self.record('DELETE'): self.out(404, b'{}')

class S(ThreadingHTTPServer):
    address_family = socket.AF_INET6; daemon_threads = True

# the same store on both loopback addresses, so a test page on one can use the other as a different website (as the real store is)
threading.Thread(target=ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever, daemon=True).start()
S(('::1', PORT), H).serve_forever()
