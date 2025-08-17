# VPN Dashboard - Flask Web Frontend

A beautiful, modern web interface for managing your Java VPN application. This Flask-based dashboard provides an intuitive way to control VPN services and monitor activity logs.

## ✨ Features

- **Modern Web Interface** - Beautiful, responsive design with glassmorphism effects
- **Real-time Status Monitoring** - Live updates of VPN server and client status
- **One-click Control** - Start/stop VPN services directly from the web interface
- **Activity Logs** - View real-time logs from both server and client
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Toast Notifications** - Instant feedback for all actions
- **Auto-refresh** - Automatic status updates every 5 seconds

## 🚀 Quick Start

### 1. Install Dependencies
```bash
pip3 install -r requirements.txt
```

### 2. Start the Flask Web Server
```bash
python3 app.py
```

### 3. Open Your Browser
Navigate to: `http://localhost:5000`

## 🎯 How It Works

### Architecture
- **Flask Backend** (`app.py`) - Manages VPN services and provides API endpoints
- **Web Frontend** - Modern HTML/CSS/JavaScript interface
- **Java Integration** - Communicates with your existing Java VPN code
- **Database Access** - Reads logs from SQLite databases

### Key Components

#### Dashboard (`/`)
- **Status Cards** - Real-time VPN server and client status
- **Quick Stats** - Connection status, uptime, and log count
- **Recent Activity** - Latest log entries from both services
- **Control Buttons** - Start/stop VPN services

#### Logs Page (`/logs`)
- **Server Logs** - View VPN server activity logs
- **Client Logs** - View VPN client activity logs
- **Real-time Updates** - Refresh logs on demand
- **Filtered Display** - Separate info and error logs

## 🔧 API Endpoints

### Status & Control
- `GET /api/status` - Get current VPN service status
- `POST /api/server/start` - Start VPN server
- `POST /api/server/stop` - Stop VPN server
- `POST /api/client/start` - Start VPN client
- `POST /api/client/stop` - Stop VPN client

### Logs
- `GET /api/logs/server` - Get server logs
- `GET /api/logs/client` - Get client logs

## 🎨 Design Features

- **Glassmorphism UI** - Modern translucent design with backdrop blur
- **Gradient Backgrounds** - Beautiful color schemes
- **Smooth Animations** - Hover effects and transitions
- **Responsive Grid** - Adapts to any screen size
- **Icon Integration** - Font Awesome icons throughout
- **Custom Scrollbars** - Styled scrollbars for better UX

## 📱 Responsive Design

The dashboard automatically adapts to different screen sizes:
- **Desktop** - Full grid layout with side-by-side cards
- **Tablet** - Adjusted spacing and layout
- **Mobile** - Stacked layout optimized for touch

## 🔒 Security Features

- **Process Management** - Secure subprocess handling
- **Error Handling** - Comprehensive error catching and display
- **Input Validation** - Safe API endpoint handling
- **Resource Cleanup** - Proper process termination

## 🛠️ Customization

### Colors
Modify the CSS variables in `static/css/style.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --success-color: #4CAF50;
    --error-color: #f44336;
}
```

### Layout
Adjust grid layouts and spacing in the CSS file to match your preferences.

### Features
Add new API endpoints in `app.py` and corresponding frontend functionality.

## 📊 Monitoring & Debugging

### Real-time Updates
- Status updates every 5 seconds
- Automatic log refresh
- Live connection status

### Error Handling
- Toast notifications for all actions
- Detailed error messages
- Graceful fallbacks

## 🚀 Deployment

### Local Development
```bash
python3 app.py
```

### Production
For production deployment, consider using:
- **Gunicorn** - WSGI server
- **Nginx** - Reverse proxy
- **Systemd** - Service management

## 🔗 Integration

This Flask frontend works seamlessly with your existing Java VPN code:
- **No Java Changes Required** - Uses existing compiled classes
- **Database Integration** - Reads from existing SQLite databases
- **Process Management** - Controls Java processes directly
- **Log Access** - Displays existing log entries

## 📝 Requirements

- Python 3.7+
- Flask 3.1.1+
- Java Runtime Environment
- SQLite databases (automatically created)

## 🎉 Benefits

1. **Professional Look** - Modern web interface instead of basic Swing GUIs
2. **Easy Access** - Access from any device with a web browser
3. **Real-time Monitoring** - Live status updates and log viewing
4. **Better UX** - Intuitive controls and beautiful design
5. **Scalable** - Easy to add new features and endpoints
6. **Maintainable** - Clean separation of concerns

## 🆘 Troubleshooting

### Common Issues

**Flask won't start:**
- Check Python version: `python3 --version`
- Install dependencies: `pip3 install -r requirements.txt`

**VPN services won't start:**
- Ensure Java is installed: `java -version`
- Check if `sqlite-jdbc-3.42.0.0.jar` exists
- Verify Java classes are compiled

**Logs not displaying:**
- Check database file permissions
- Ensure databases exist and are accessible

### Getting Help
- Check browser console for JavaScript errors
- Review Flask application logs
- Verify all dependencies are installed

---

**Enjoy your new VPN Dashboard! 🎊**
