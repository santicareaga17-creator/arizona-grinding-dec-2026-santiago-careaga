#!/usr/bin/env python3
"""Serves the functional Arizona Grinding homepage locally and opens it in the browser. Ctrl+C to stop."""
import http.server, mimetypes, os, sys, threading, webbrowser

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'site')
for ext, t in {'.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
               '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json'}.items():
    mimetypes.add_type(t, ext)


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, *a):
        pass


def make_server(port=8765):
    for p in range(port, port + 20):  # if the port is busy, try the next one
        try:
            return http.server.ThreadingHTTPServer(('127.0.0.1', p), Handler), p
        except OSError:
            continue
    sys.exit('No free port between %d and %d' % (port, port + 19))


if __name__ == '__main__':
    srv, port = make_server()
    url = 'http://127.0.0.1:%d/' % port
    print('Arizona Grinding homepage (local copy) at ' + url + '   -   Ctrl+C to stop')
    if '--no-open' not in sys.argv:
        threading.Timer(0.6, webbrowser.open, [url]).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
