// Logs page JavaScript functionality
class LogsManager {
    constructor() {
        this.init();
    }

    init() {
        this.loadServerLogs();
        this.loadClientLogs();
    }

    async loadServerLogs() {
        try {
            const response = await fetch('/api/logs/server');
            const logs = await response.json();
            this.displayLogs('server-logs', logs, 'Server');
        } catch (error) {
            console.error('Error loading server logs:', error);
            this.displayError('server-logs', 'Failed to load server logs');
        }
    }

    async loadClientLogs() {
        try {
            const response = await fetch('/api/logs/client');
            const logs = await response.json();
            this.displayLogs('client-logs', logs, 'Client');
        } catch (error) {
            console.error('Error loading client logs:', error);
            this.displayError('client-logs', 'Failed to load client logs');
        }
    }

    displayLogs(containerId, logs, logType) {
        const container = document.getElementById(containerId);
        
        if (logs.length === 0) {
            container.innerHTML = `
                <div class="no-logs">
                    <i class="fas fa-info-circle"></i>
                    <p>No ${logType.toLowerCase()} logs available</p>
                </div>
            `;
            return;
        }

        const logsHTML = logs.map(log => this.createLogEntry(log)).join('');
        container.innerHTML = logsHTML;
    }

    displayError(containerId, message) {
        const container = document.getElementById(containerId);
        container.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <p>${message}</p>
            </div>
        `;
    }

    createLogEntry(log) {
        const timestamp = new Date(log.timestamp).toLocaleString();
        const logClass = log.type === 'ERROR' ? 'log-entry error' : 'log-entry info';
        const icon = log.type === 'ERROR' ? 'fas fa-exclamation-circle' : 'fas fa-info-circle';
        
        return `
            <div class="${logClass}">
                <div class="log-header">
                    <span class="log-timestamp">
                        <i class="fas fa-clock"></i>
                        ${timestamp}
                    </span>
                    <span class="log-type">
                        <i class="${icon}"></i>
                        ${log.type}
                    </span>
                </div>
                <div class="log-message">${log.message}</div>
            </div>
        `;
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
function refreshServerLogs() {
    logsManager.loadServerLogs();
    logsManager.showToast('Server logs refreshed', 'success');
}

function refreshClientLogs() {
    logsManager.loadClientLogs();
    logsManager.showToast('Client logs refreshed', 'success');
}

function refreshAllLogs() {
    logsManager.loadServerLogs();
    logsManager.loadClientLogs();
    logsManager.showToast('All logs refreshed', 'success');
}

function clearLogs() {
    if (confirm('Are you sure you want to clear all logs? This action cannot be undone.')) {
        // Note: This would require implementing clear endpoints in the Flask app
        logsManager.showToast('Clear logs functionality not implemented yet', 'error');
    }
}

function clearServerLogs() {
    if (confirm('Are you sure you want to clear server logs? This action cannot be undone.')) {
        // Note: This would require implementing clear endpoints in the Flask app
        logsManager.showToast('Clear server logs functionality not implemented yet', 'error');
    }
}

function clearClientLogs() {
    if (confirm('Are you sure you want to clear client logs? This action cannot be undone.')) {
        // Note: This would require implementing clear endpoints in the Flask app
        logsManager.showToast('Clear client logs functionality not implemented yet', 'error');
    }
}

// Initialize logs manager when page loads
let logsManager;
document.addEventListener('DOMContentLoaded', () => {
    logsManager = new LogsManager();
});

// Add CSS for log entries
const style = document.createElement('style');
style.textContent = `
    .log-entry {
        padding: 16px;
        margin-bottom: 12px;
        border-radius: 8px;
        border-left: 4px solid;
        background: rgba(255, 255, 255, 0.9);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    
    .log-entry:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    }
    
    .log-entry.info {
        border-left-color: #000000;
    }
    
    .log-entry.error {
        border-left-color: #666666;
        background: rgba(0, 0, 0, 0.05);
    }
    
    .log-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
        font-size: 0.8rem;
    }
    
    .log-timestamp {
        color: #666;
        display: flex;
        align-items: center;
        gap: 6px;
    }
    
    .log-type {
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 6px;
    }
    
    .log-entry.info .log-type {
        color: #000000;
    }
    
    .log-entry.error .log-type {
        color: #666666;
    }
    
    .log-message {
        color: #333;
        word-break: break-word;
        line-height: 1.4;
        font-size: 0.9rem;
    }
    
    .no-logs {
        text-align: center;
        color: #666;
        font-style: italic;
        padding: 2rem;
    }
    
    .no-logs i {
        font-size: 2rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
    
    .error-message {
        text-align: center;
        color: #f44336;
        padding: 2rem;
    }
    
    .error-message i {
        font-size: 2rem;
        margin-bottom: 1rem;
    }
    
    .log-content::-webkit-scrollbar {
        width: 6px;
    }
    
    .log-content::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.05);
        border-radius: 3px;
    }
    
    .log-content::-webkit-scrollbar-thumb {
        background: rgba(102, 126, 234, 0.3);
        border-radius: 3px;
    }
    
    .log-content::-webkit-scrollbar-thumb:hover {
        background: rgba(102, 126, 234, 0.5);
    }
`;
document.head.appendChild(style);
