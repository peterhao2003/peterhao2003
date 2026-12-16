#!/usr/bin/env python3
"""Count Carmine's own small web server.

It serves the game to this computer only, and keeps a JSON copy of each of the
four saves next to the game folder, in count-carmine-saves/ (save1.json to
save4.json). Nothing here is reachable from other computers.
"""
import json
import os
import shutil
import tempfile
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
PORT = int(os.environ.get('PORT') or 3400)
SAVES = os.environ.get('CC_SAVES') or os.path.join(os.path.dirname(HERE), 'count-carmine-saves')
OLD = os.path.join(SAVES, 'old')          # earlier copies, deleted saves, unreadable files
GAME = os.path.join(HERE, 'index.html')
LIMIT = 1_000_000                          # a save is a few kilobytes
SLOTS = {'/__save/%d' % n: n for n in (1, 2, 3, 4)}
LOCK = threading.Lock()


def save_path(n):
    return os.path.join(SAVES, 'save%d.json' % n)


def read_save(n):
    with open(save_path(n), encoding='utf-8') as f:
        doc = json.load(f)
    if not isinstance(doc, dict):
        raise ValueError('not a save')
    return doc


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


def write_save(n, doc):
    with LOCK:
        os.makedirs(SAVES, exist_ok=True)
        if os.path.exists(save_path(n)):
            try:
                read_save(n)
                set_aside(n, time.strftime('%Y-%m-%d'), move=False)   # one copy a day
            except (OSError, ValueError):
                set_aside(n, 'unreadable-%d' % time.time(), move=True)
        handle, temp = tempfile.mkstemp(dir=SAVES, suffix='.tmp')
        with os.fdopen(handle, 'w', encoding='utf-8') as f:
            json.dump(doc, f, indent=2, ensure_ascii=False)
            f.write('\n')
        os.replace(temp, save_path(n))     # the old file stays whole until the new one is


def delete_save(n):
    with LOCK:
        set_aside(n, 'deleted-%d' % time.time(), move=True)


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send(self, code, body, kind):
        self.send_response(code)
        self.send_header('Content-Type', kind)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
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
            with open(GAME, 'rb') as f:
                return self.send(200, f.read(), 'text/html; charset=utf-8')
        if self.path == '/__save/info':
            return self.reply(200, {'app': 'count-carmine', 'folder': SAVES})
        n = SLOTS.get(self.path)
        if not n:
            return self.reply(404, {'error': 'not found'})
        if not os.path.exists(save_path(n)):
            return self.reply(200, {'exists': False})
        try:
            return self.reply(200, {'exists': True, 'data': read_save(n)})
        except (OSError, ValueError):
            return self.reply(500, {'error': 'the save file cannot be read'})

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
        except (ValueError, AttributeError):
            return self.reply(400, {'error': 'not a save'})
        try:
            write_save(n, doc)
        except OSError:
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


if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
