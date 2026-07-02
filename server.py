#!/usr/bin/env python3
"""Servidor local SchoolPack — puerto 7432, sin caché."""
from http.server import HTTPServer, SimpleHTTPRequestHandler

class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def log_message(self, format, *args):
        pass  # silencia el log de cada request

if __name__ == '__main__':
    server = HTTPServer(('', 7432), NoCacheHandler)
    print('SchoolPack corriendo en http://localhost:7432')
    print('Ctrl+C para detener.')
    server.serve_forever()
