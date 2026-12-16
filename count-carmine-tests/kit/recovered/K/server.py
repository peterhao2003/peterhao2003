#!/usr/bin/env python3
"""Count Carmine's own small web server.

It serves the game to this computer only, and keeps a JSON copy of each of the
four saves next to the game folder, in count-carmine-saves/ (save1.json to
save4.json). Nothing here is reachable from other computers.

A test copy of the game must use another port and saves folder, for example:
    PORT=3401 CC_SAVES=/some/test/folder python3 -I server.py
(a copy opened at the same address shares this browser's saves).
"""
import hashlib
import json
import os
import shutil
import sys
import tempfile
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = '1.3.1'
HERE = os.path.dirname(os.path.abspath(__file__))
PORT = int(os.environ.get('PORT') or 3400)
SAVES = os.environ.get('CC_SAVES') or os.path.join(os.path.dirname(HERE), 'count-carmine-saves')
OLD = os.path.join(SAVES, 'old')          # earlier copies, deleted saves, changed or unreadable files
WRITTEN = os.path.join(SAVES, '.written.json')   # fingerprints of what the game last wrote
GAME = os.path.join(HERE, 'index.html')
LIMIT = 1_000_000                          # a save is a few kilobytes
SLOTS = {'/__save/%d' % n: n for n in (1, 2, 3, 4)}
LOCK = threading.Lock()


def now_ms():
    return int(time.time() * 1000)


def save_path(n):
    return os.path.join(SAVES, 'save%d.json' % n)


def read_save(n):
    with open(save_path(n), encoding='utf-8') as f:
        doc = json.load(f)
    if not isinstance(doc, dict):
        raise ValueError('not a save')
    return doc


def doc_time(doc):
    """The newest moment a save speaks for: its unlocks (save.t) or its run (rt), in ms."""
    def num(v):
        return v if isinstance(v, (int, float)) and not isinstance(v, bool) else 0
    save = doc.get('save') if isinstance(doc.get('save'), dict) else {}
    return max(num(save.get('t')), num(doc.get('rt')))


def deleted_at(n):
    """When the game last deleted slot n (ms), from the names of the copies in old/; 0 if never."""
    pre = 'save%d-deleted-' % n
    try:
        names = os.listdir(OLD)
    except OSError:
        return 0
    best = 0
    for name in names:
        stamp = name[len(pre):-5]
        if name.startswith(pre) and name.endswith('.json') and stamp.isdigit():
            t = int(stamp)
            best = max(best, t if t > 10 ** 11 else t * 1000 + 999)   # older copies were named in seconds
    return best


def fingerprint(path):
    try:
        with open(path, 'rb') as f:
            return hashlib.sha256(f.read()).hexdigest()
    except OSError:
        return ''


def written():
    try:
        with open(WRITTEN, encoding='utf-8') as f:
            w = json.load(f)
        return w if isinstance(w, dict) else {}
    except (OSError, ValueError):
        return {}


def atomic_write(path, data):
    handle, temp = tempfile.mkstemp(dir=os.path.dirname(path), suffix='.tmp')
    try:
        with os.fdopen(handle, 'wb') as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        os.replace(temp, path)     # the old file stays whole until the new one is
    except BaseException:
        try:
            os.unlink(temp)
        except OSError:
            pass
        raise


def remember(n, digest):
    w = written()
    if digest:
        w[str(n)] = digest
    else:
        w.pop(str(n), None)
    atomic_write(WRITTEN, json.dumps(w, indent=1).encode('utf-8'))


def set_aside(n, why, move):
    """Copy (or move) the current file of slot n into old/ before it changes."""
    if not os.path.exists(save_path(n)):
        return
    os.makedirs(OLD, exist_ok=True)
    target = os.path.join(OLD, 'save%d-%s.json' % (n, why))
    if move:
        os.replace(save_path(n), target)
    elif not os.path.exists(target):
        shutil.copy2(save_path(n), target)


class Gone(Exception):
    pass


def write_save(n, doc):
    data = (json.dumps(doc, indent=2, ensure_ascii=False) + '\n').encode('utf-8')
    with LOCK:
        os.makedirs(SAVES, exist_ok=True)
        if os.path.exists(save_path(n)):
            try:
                read_save(n)
                if fingerprint(save_path(n)) != written().get(str(n)):
                    set_aside(n, 'changed-%d' % now_ms(), move=False)   # changed outside the game: keep that version
                set_aside(n, time.strftime('%Y-%m-%d'), move=False)       # one copy a day
            except (OSError, ValueError, RecursionError):
                set_aside(n, 'unreadable-%d' % now_ms(), move=True)
        elif 0 < doc_time(doc) < deleted_at(n):
            raise Gone()                                                   # an older copy of a deleted save
        atomic_write(save_path(n), data)
        remember(n, hashlib.sha256(data).hexdigest())


def delete_save(n):
    with LOCK:
        set_aside(n, 'deleted-%d' % now_ms(), move=True)
        remember(n, '')


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send(self, code, body, kind):
        self.send_response(code)
        self.send_header('Content-Type', kind)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        # other websites may not show the game inside their own pages
        self.send_header('X-Frame-Options', 'SAMEORIGIN')
        self.send_header('Content-Security-Policy', "frame-ancestors 'self'")
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def reply(self, code, obj):
        self.send(code, json.dumps(obj).encode('utf-8'), 'application/json')

    def allowed(self, writing):
        # Only this computer's own address, and writes only from the game's own page,
        # so another website open in the browser cannot touch the saves.
        host = self.headers.get('Host', '')
        if host not in ('localhost:%d' % PORT, '127.0.0.1:%d' % PORT):
            return False
        return not writing or self.headers.get('Origin') == 'http://' + host

    def do_GET(self):
        if not self.allowed(False):
            return self.reply(403, {'error': 'not allowed'})
        if self.path.split('?')[0] in ('/', '/index.html'):
            if self.headers.get('Host', '').startswith('127.0.0.1:'):
                # one address only: the browser keeps a separate store for each address
                self.send_response(302)
                self.send_header('Location', 'http://localhost:%d%s' % (PORT, self.path))
                self.send_header('Content-Length', '0')
                self.end_headers()
                return
            try:
                with open(GAME, 'rb') as f:
                    body = f.read()
            except OSError:
                msg = ('The game file index.html is missing from %s. Put it back (or, if the folder was moved or '
                       'renamed, close the Terminal window and double-click start-game.command again), then reload this page.' % HERE)
                return self.send(500, msg.encode('utf-8'), 'text/plain; charset=utf-8')
            return self.send(200, body, 'text/html; charset=utf-8')
        if self.path == '/__save/info':
            return self.reply(200, {'app': 'count-carmine', 'folder': SAVES, 'version': VERSION})
        n = SLOTS.get(self.path)
        if not n:
            return self.reply(404, {'error': 'not found'})
        if not os.path.exists(save_path(n)):
            return self.reply(200, {'exists': False, 'del': deleted_at(n)})
        try:
            return self.reply(200, {'exists': True, 'data': read_save(n), 'del': deleted_at(n)})
        except (OSError, ValueError, RecursionError):
            # 409: the game shows that the file cannot be read, and does not write over it
            return self.reply(409, {'error': 'the save file cannot be read'})

    do_HEAD = do_GET

    def do_PUT(self):
        if not self.allowed(True):
            return self.reply(403, {'error': 'not allowed'})
        n = SLOTS.get(self.path)
        if not n:
            return self.reply(404, {'error': 'not found'})
        if not self.headers.get('Content-Type', '').startswith('application/json'):
            return self.reply(415, {'error': 'not JSON'})
        try:
            size = int(self.headers.get('Content-Length', ''))
        except ValueError:
            return self.reply(411, {'error': 'no length'})
        if not 0 < size <= LIMIT:
            return self.reply(413, {'error': 'too big'})
        try:
            doc = json.loads(self.rfile.read(size).decode('utf-8'))
            if doc.get('v') != 1 or not isinstance(doc.get('save'), dict):
                raise ValueError('not a save')
        except (ValueError, AttributeError, RecursionError):
            return self.reply(400, {'error': 'not a save'})
        try:
            write_save(n, doc)
        except Gone:
            return self.reply(410, {'error': 'this save was deleted'})
        except (OSError, ValueError, RecursionError):
            return self.reply(500, {'error': 'could not write'})
        return self.reply(200, {'ok': True})

    def do_DELETE(self):
        if not self.allowed(True):
            return self.reply(403, {'error': 'not allowed'})
        n = SLOTS.get(self.path)
        if not n:
            return self.reply(404, {'error': 'not found'})
        try:
            delete_save(n)
        except OSError:
            return self.reply(500, {'error': 'could not delete'})
        return self.reply(200, {'ok': True})


class Server(ThreadingHTTPServer):
    def handle_error(self, request, client_address):
        # a browser that stops a request halfway (page reloaded or closed) is normal: say nothing
        if not isinstance(sys.exc_info()[1], ConnectionError):
            super().handle_error(request, client_address)


if __name__ == '__main__':
    try:
        os.makedirs(SAVES, exist_ok=True)
        handle, temp = tempfile.mkstemp(dir=SAVES, suffix='.tmp')
        os.close(handle)
        os.remove(temp)
    except OSError as e:
        raise SystemExit('The save folder %s cannot be written (%s).' % (SAVES, e.strerror))
    try:
        server = Server(('127.0.0.1', PORT), Handler)
    except OSError as e:
        raise SystemExit('Port %d cannot be used (%s).' % (PORT, e.strerror))
    server.serve_forever()
