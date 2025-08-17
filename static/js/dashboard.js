// Dashboard JavaScript functionality
class VPNDashboard {
    constructor() {
        this.statusInterval = null;
        this.uptimeStart = Date.now();
        this.init();
    }

    init() {
        this.updateStatus();
        this.startStatusPolling();
        this.updateUptime();
        this.refreshLogs();
    }

    startStatusPolling() {
        this.statusInterval = setInterval(() => {
            this.updateStatus();
            this.updateUptime();
        }, 5000); // Update every 5 seconds
    }

    async updateStatus() {
        try {
            const response = await fetch('/api/status');
            const status = await response.json();
            
            this.updateServerStatus(status.server_running);
            this.updateClientStatus(status.client_running);
            this.updateConnectionStatus(status);
        } catch (error) {
            console.error('Error updating status:', error);
        }
    }

    updateServerStatus(isRunning) {
        const statusText = document.getElementById('server-status');
        const startBtn = document.getElementById('start-server');
        const stopBtn = document.getElementById('stop-server');

        if (isRunning) {
            statusText.textContent = 'Running';
            statusText.style.color = '#4CAF50';
            startBtn.disabled = true;
            stopBtn.disabled = false;
        } else {
            statusText.textContent = 'Stopped';
            statusText.style.color = '#f44336';
            startBtn.disabled = false;
            stopBtn.disabled = true;
        }
    }

    updateClientStatus(isRunning) {
        const statusText = document.getElementById('client-status');
        const startBtn = document.getElementById('start-client');
        const stopBtn = document.getElementById('stop-client');

        if (isRunning) {
            statusText.textContent = 'Running';
            statusText.style.color = '#4CAF50';
            startBtn.disabled = true;
            stopBtn.disabled = false;
        } else {
            statusText.textContent = 'Stopped';
            statusText.style.color = '#f44336';
            startBtn.disabled = false;
            stopBtn.disabled = true;
        }
    }

    updateConnectionStatus(status) {
        const connectionStatus = document.getElementById('connection-status');
        if (status.server_running && status.client_running) {
            connectionStatus.textContent = 'Connected';
            connectionStatus.style.color = '#4CAF50';
        } else if (status.server_running) {
            connectionStatus.textContent = 'Server Ready';
            connectionStatus.style.color = '#FF9800';
        } else {
            connectionStatus.textContent = 'Disconnected';
            connectionStatus.style.color = '#f44336';
        }
    }

    updateUptime() {
        const uptimeElement = document.getElementById('uptime');
        const uptime = Date.now() - this.uptimeStart;
        const hours = Math.floor(uptime / (1000 * 60 * 60));
        const minutes = Math.floor((uptime % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((uptime % (1000 * 60)) / 1000);
        
        uptimeElement.textContent = 
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    async refreshLogs() {
        try {
            const [serverLogs, clientLogs] = await Promise.all([
                fetch('/api/logs/server').then(r => r.json()),
                fetch('/api/logs/client').then(r => r.json())
            ]);

            this.updateActivityList(serverLogs, clientLogs);
            this.updateLogCount(serverLogs.length + clientLogs.length);
        } catch (error) {
            console.error('Error refreshing logs:', error);
        }
    }

    updateActivityList(serverLogs, clientLogs) {
        const activityList = document.getElementById('activity-list');
        const allLogs = [...serverLogs, ...clientLogs];
        
        // Sort by timestamp (newest first)
        allLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        
        if (allLogs.length === 0) {
            activityList.innerHTML = '<div class="no-activity">No recent activity</div>';
            return;
        }

        const recentLogs = allLogs.slice(0, 10); // Show only 10 most recent
        const logsHTML = recentLogs.map(log => this.createLogEntry(log)).join('');
        
        activityList.innerHTML = logsHTML;
    }

    createLogEntry(log) {
        const timestamp = new Date(log.timestamp).toLocaleString();
        const logClass = log.type === 'ERROR' ? 'log-entry error' : 'log-entry info';
        
        return `
            <div class="${logClass}">
                <div class="log-timestamp">${timestamp}</div>
                <div class="log-message">${log.message}</div>
            </div>
        `;
    }

    updateLogCount(count) {
        const logCountElement = document.getElementById('log-count');
        logCountElement.textContent = count;
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const messageElement = toast.querySelector('.toast-message');
        
        messageElement.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Global functions for button clicks
async function startServer() {
    try {
        const response = await fetch('/api/server/start', { method: 'POST' });
        const result = await response.json();
        
        if (result.success) {
            dashboard.showToast(result.message, 'success');
            dashboard.updateStatus();
        } else {
            dashboard.showToast(result.message, 'error');
        }
    } catch (error) {
        dashboard.showToast('Failed to start server', 'error');
    }
}

async function stopServer() {
    try {
        const response = await fetch('/api/server/stop', { method: 'POST' });
        const result = await response.json();
        
        if (result.success) {
            dashboard.showToast(result.message, 'success');
            dashboard.updateStatus();
        } else {
            dashboard.showToast(result.message, 'error');
        }
    } catch (error) {
        dashboard.showToast('Failed to stop server', 'error');
    }
}

async function startClient() {
    try {
        const response = await fetch('/api/client/start', { method: 'POST' });
        const result = await response.json();
        
        if (result.success) {
            dashboard.showToast(result.message, 'success');
            dashboard.updateStatus();
        } else {
            dashboard.showToast(result.message, 'error');
        }
    } catch (error) {
        dashboard.showToast('Failed to start client', 'error');
    }
}

async function stopClient() {
    try {
        const response = await fetch('/api/client/stop', { method: 'POST' });
        const result = await response.json();
        
        if (result.success) {
            dashboard.showToast(result.message, 'success');
            dashboard.updateStatus();
        } else {
            dashboard.showToast(result.message, 'error');
        }
    } catch (error) {
        dashboard.showToast('Failed to stop client', 'error');
    }
}

function refreshLogs() {
    dashboard.refreshLogs();
    dashboard.showToast('Logs refreshed', 'success');
}

// Initialize dashboard when page loads
let dashboard;
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new VPNDashboard();
});

// Add CSS for log entries
const style = document.createElement('style');
style.textContent = `
    .log-entry {
        padding: 16px;
        margin-bottom: 12px;
        border-radius: 12px;
        border-left: 6px solid;
        background: rgba(0, 0, 0, 0.8);
        border: 1px solid #00ffff;
        color: #00ffff;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
    }
    
    .log-entry::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.1), transparent);
        transition: left 0.5s ease;
    }
    
    .log-entry:hover::before {
        left: 100%;
    }
    
    .log-entry:hover {
        transform: translateX(10px);
        box-shadow: 0 0 30px rgba(0, 255, 255, 0.3);
    }
    
    .log-entry.info {
        border-left-color: #00ffff;
        box-shadow: 0 0 20px rgba(0, 255, 255, 0.2);
    }
    
    .log-entry.error {
        border-left-color: #ff00ff;
        background: rgba(255, 0, 255, 0.1);
        box-shadow: 0 0 20px rgba(255, 0, 255, 0.2);
    }
    
    .log-timestamp {
        font-size: 0.8rem;
        color: #00ffff;
        margin-bottom: 8px;
        font-family: 'Orbitron', monospace;
    }
    
    .log-message {
        color: #ffffff;
        word-break: break-word;
        font-family: 'Rajdhani', sans-serif;
    }
    
    .no-activity {
        text-align: center;
        color: #00ffff;
        font-style: italic;
        padding: 2rem;
        font-family: 'Rajdhani', sans-serif;
    }
`;

// Add particle effects
function createParticles(x, y, color) {
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = color;
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.boxShadow = \`0 0 10px \${color}\`;
        
        document.body.appendChild(particle);
        
        const angle = (i / 8) * Math.PI * 2;
        const velocity = 100 + Math.random() * 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let opacity = 1;
        const animate = () => {
            const currentX = parseFloat(particle.style.left);
            const currentY = parseFloat(particle.style.top);
            
            particle.style.left = (currentX + vx * 0.02) + 'px';
            particle.style.top = (currentY + vy * 0.02) + 'px';
            opacity -= 0.02;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                document.body.removeChild(particle);
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Add click effects to buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const rect = button.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            
            if (button.classList.contains('btn-start')) {
                createParticles(x, y, '#00ff00');
            } else if (button.classList.contains('btn-stop')) {
                createParticles(x, y, '#ff0000');
            } else {
                createParticles(x, y, '#00ffff');
            }
        });
    });
    
    // Add matrix rain effect
    createMatrixRain();
    
    // Add floating particles
    createFloatingParticles();
});

// Matrix Rain Effect
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-3';
    canvas.style.opacity = '0.1';
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
    const matrixArray = matrix.split("");
    
    const fontSize = 10;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }
    
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff00';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(draw, 35);
}

// Floating Particles
function createFloatingParticles() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createFloatingParticle();
        }, i * 200);
    }
}

function createFloatingParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.background = '#00ffff';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '-2';
    particle.style.boxShadow = '0 0 10px #00ffff';
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = window.innerHeight + 'px';
    
    document.body.appendChild(particle);
    
    const duration = 8000 + Math.random() * 4000;
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;
        
        if (progress < 1) {
            particle.style.top = (window.innerHeight - progress * window.innerHeight) + 'px';
            particle.style.opacity = 1 - progress;
            requestAnimationFrame(animate);
        } else {
            document.body.removeChild(particle);
        }
    }
    
    requestAnimationFrame(animate);
}

document.head.appendChild(style);
