from flask import Flask, render_template, jsonify, request, redirect, url_for
import sqlite3
import os
import subprocess
import threading
import time
from datetime import datetime

app = Flask(__name__)

# Configuration
VPN_SERVER_PORT = 8888
VPN_CLIENT_PORT = 8889

class VPNManager:
    def __init__(self):
        self.server_process = None
        self.client_process = None
        self.server_running = False
        self.client_running = False
    
    def start_server(self):
        if not self.server_running:
            try:
                self.server_process = subprocess.Popen([
                    'java', '-cp', '.:sqlite-jdbc-3.42.0.0.jar:src', 'VPNServer'
                ], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
                self.server_running = True
                return True, "VPN Server started successfully"
            except Exception as e:
                return False, f"Failed to start server: {str(e)}"
        return False, "Server is already running"
    
    def stop_server(self):
        if self.server_running and self.server_process:
            try:
                self.server_process.terminate()
                self.server_process.wait(timeout=5)
                self.server_running = False
                return True, "VPN Server stopped successfully"
            except Exception as e:
                return False, f"Failed to stop server: {str(e)}"
        return False, "Server is not running"
    
    def start_client(self):
        if not self.client_running:
            try:
                self.client_process = subprocess.Popen([
                    'java', '-cp', '.:sqlite-jdbc-3.42.0.0.jar:src', 'VPNClientGUI'
                ], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
                self.client_running = True
                return True, "VPN Client started successfully"
            except Exception as e:
                return False, f"Failed to start client: {str(e)}"
        return False, "Client is already running"
    
    def stop_client(self):
        if self.client_running and self.client_process:
            try:
                self.client_process.terminate()
                self.client_process.wait(timeout=5)
                self.client_running = False
                return True, "VPN Client stopped successfully"
            except Exception as e:
                return False, f"Failed to stop client: {str(e)}"
        return False, "Client is not running"
    
    def get_status(self):
        return {
            'server_running': self.server_running,
            'client_running': self.client_running
        }

vpn_manager = VPNManager()

@app.route('/')
def dashboard():
    return render_template('dashboard.html')

@app.route('/api/status')
def get_status():
    return jsonify(vpn_manager.get_status())

@app.route('/api/server/start', methods=['POST'])
def start_server():
    success, message = vpn_manager.start_server()
    return jsonify({'success': success, 'message': message})

@app.route('/api/server/stop', methods=['POST'])
def stop_server():
    success, message = vpn_manager.stop_server()
    return jsonify({'success': success, 'message': message})

@app.route('/api/client/start', methods=['POST'])
def start_client():
    success, message = vpn_manager.start_client()
    return jsonify({'success': success, 'message': message})

@app.route('/api/client/stop', methods=['POST'])
def stop_client():
    success, message = vpn_manager.stop_client()
    return jsonify({'success': success, 'message': message})

@app.route('/api/logs/server')
def get_server_logs():
    try:
        conn = sqlite3.connect('server_logs.db')
        cursor = conn.cursor()
        cursor.execute('SELECT log_message, timestamp FROM server_logs ORDER BY timestamp DESC LIMIT 100')
        logs = cursor.fetchall()
        conn.close()
        
        formatted_logs = []
        for log_message, timestamp in logs:
            formatted_logs.append({
                'message': log_message,
                'timestamp': timestamp,
                'type': 'ERROR' if 'ERROR' in log_message else 'INFO'
            })
        
        return jsonify(formatted_logs)
    except Exception as e:
        return jsonify([])

@app.route('/api/logs/client')
def get_client_logs():
    try:
        conn = sqlite3.connect('client_logs.db')
        cursor = conn.cursor()
        cursor.execute('SELECT log_message, timestamp FROM client_logs ORDER BY timestamp DESC LIMIT 100')
        logs = cursor.fetchall()
        conn.close()
        
        formatted_logs = []
        for log_message, timestamp in logs:
            formatted_logs.append({
                'message': log_message,
                'timestamp': timestamp,
                'type': 'ERROR' if 'ERROR' in log_message else 'INFO'
            })
        
        return jsonify(formatted_logs)
    except Exception as e:
        return jsonify([])

@app.route('/logs')
def logs_page():
    return render_template('logs.html')

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=8080)
