#!/usr/bin/env python
"""
Simple HTTP server for the Exam Practice application.
Run this script from the examen_practica directory.
"""

import http.server
import socketserver
import os
import json
from pathlib import Path

PORT = 8000


class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add headers to prevent caching and allow CORS
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_GET(self):
        # Route requests
        if self.path == '/':
            self.path = '/index.html'
        
        return super().do_GET()

    def log_message(self, format, *args):
        # Custom logging
        print(f"[{self.log_date_time_string()}] {format % args}")


if __name__ == '__main__':
    # Change to the directory containing this script
    script_dir = Path(__file__).parent
    os.chdir(script_dir)

    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"🚀 Servidor iniciado en http://localhost:{PORT}")
        print(f"📂 Directorio: {script_dir}")
        print(f"✨ Abre tu navegador en http://localhost:{PORT}")
        print(f"⌨️  Presiona Ctrl+C para detener el servidor\n")

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n✋ Servidor detenido")
