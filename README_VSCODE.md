# 🚀 Custom VPN Project - VS Code Setup Guide

## 🌟 **Project Overview**
This is an **INSANE Cyberpunk VPN Dashboard** that combines:
- **Java VPN Server/Client** with encryption
- **Python Flask Web Interface** with cyberpunk design
- **SQLite Database** for logging
- **Modern Web Technologies** for the frontend

## 🛠️ **VS Code Setup**

### **1. Open Project in VS Code**
1. **Launch VS Code**
2. **File → Open Folder** (or `Cmd + O`)
3. **Navigate to**: `/Users/ravishankarranganatha/Documents/MN PROJECT/simple-java-vpn`
4. **Click "Open"**
5. **Rename folder to**: `custom-vpn-project`

### **2. Install VS Code Extensions**
Install these extensions for the best development experience:

#### **Essential Extensions**
- **Python** (Microsoft) - Python language support
- **Java Extension Pack** (Microsoft) - Java development tools
- **HTML CSS Support** (Microsoft) - Web development
- **JavaScript (ES6) code snippets** - JS development
- **Auto Rename Tag** - HTML tag management
- **Bracket Pair Colorizer** - Code readability
- **GitLens** - Git integration

#### **Optional Extensions**
- **Material Icon Theme** - Beautiful file icons
- **One Dark Pro** - Dark theme
- **Prettier** - Code formatting
- **ESLint** - JavaScript linting

### **3. VS Code Features Available**

#### **🚀 Quick Tasks (Ctrl+Shift+P)**
- **Tasks: Run Task** → Choose from:
  - `Start Flask App` - Launch the web dashboard
  - `Compile Java Files` - Compile Java code
  - `Start VPN Server` - Launch VPN server
  - `Start VPN Client` - Launch VPN client
  - `Install Python Dependencies` - Install requirements
  - `Clean Project` - Remove compiled files

#### **🐛 Debug Configurations (F5)**
- **Launch Flask App** - Debug Python Flask application
- **Launch VPN Server** - Debug Java VPN server
- **Launch VPN Client** - Debug Java VPN client

#### **⚡ Keyboard Shortcuts**
- `F5` - Start debugging
- `Ctrl+Shift+P` - Command palette
- `Ctrl+Shift+E` - Explorer
- `Ctrl+Shift+X` - Extensions
- `Ctrl+Shift+G` - Source control
- `Ctrl+Shift+D` - Debug panel

## 🎯 **Project Structure**

```
custom-vpn-project/
├── .vscode/                    # VS Code configuration
│   ├── settings.json          # Project settings
│   ├── launch.json            # Debug configurations
│   └── tasks.json             # Build tasks
├── src/                       # Java source code
│   ├── VPNServer.java         # VPN server application
│   ├── VPNClientGUI.java      # VPN client GUI
│   └── LogReaderGUI.java      # Log reader application
├── static/                    # Web assets
│   ├── css/style.css          # Cyberpunk styling
│   └── js/                    # JavaScript files
├── templates/                 # HTML templates
│   ├── dashboard.html         # Main dashboard
│   └── logs.html             # Logs page
├── app.py                     # Flask application
├── requirements.txt           # Python dependencies
└── sqlite-jdbc-3.42.0.0.jar  # SQLite JDBC driver
```

## 🚀 **Getting Started**

### **1. Install Dependencies**
```bash
# Install Python dependencies
pip3 install -r requirements.txt

# Ensure Java is installed
java -version
```

### **2. Run the Project**
#### **Option A: Using VS Code Tasks**
1. **Ctrl+Shift+P** → **Tasks: Run Task**
2. **Select "Start Flask App"**
3. **Open browser** → `http://localhost:8080`

#### **Option B: Using VS Code Debug**
1. **F5** → **Select "Launch Flask App"**
2. **Browser opens automatically**

#### **Option C: Manual Terminal**
```bash
python3 app.py
```

### **3. Access the Dashboard**
- **URL**: `http://localhost:8080`
- **Features**: 
  - 🎮 Cyberpunk design with neon effects
  - 🚀 VPN server/client management
  - 📊 Real-time status monitoring
  - 📝 Live log viewing
  - ⚡ Particle effects and animations

## 🔧 **Development Workflow**

### **1. Java Development**
- **Compile**: `Ctrl+Shift+P` → **Tasks: Run Task** → **Compile Java Files**
- **Debug**: `F5` → **Select Java configuration**
- **Clean**: **Tasks: Run Task** → **Clean Project**

### **2. Python/Flask Development**
- **Run**: `F5` → **Launch Flask App**
- **Auto-reload**: Enabled by default
- **Debug**: Set breakpoints and use `F5`

### **3. Web Development**
- **HTML**: Edit templates in `templates/` folder
- **CSS**: Modify cyberpunk styles in `static/css/`
- **JavaScript**: Update functionality in `static/js/`
- **Live Preview**: Browser auto-refreshes on save

## 🎨 **Customization**

### **1. Change Colors**
- **Primary**: Edit `#00ffff` (cyan) in `static/css/style.css`
- **Secondary**: Edit `#ff00ff` (magenta) in CSS
- **Background**: Modify matrix effects and gradients

### **2. Add New Features**
- **Backend**: Add new routes in `app.py`
- **Frontend**: Create new HTML templates
- **Styling**: Add new CSS classes
- **Functionality**: Extend JavaScript

### **3. Modify Animations**
- **CSS**: Edit keyframes in `static/css/style.css`
- **JavaScript**: Modify particle effects in `static/js/dashboard.js`

## 🐛 **Troubleshooting**

### **Common Issues**
1. **Port Already in Use**
   ```bash
   lsof -i :8080
   kill -9 <PID>
   ```

2. **Java Compilation Errors**
   - Check Java version: `java -version`
   - Verify classpath in tasks

3. **Python Import Errors**
   - Install dependencies: `pip3 install -r requirements.txt`
   - Check Python version: `python3 --version`

### **VS Code Issues**
1. **Extensions Not Working**
   - Reload VS Code: `Cmd+Shift+P` → **Developer: Reload Window**
   - Check extension compatibility

2. **Debug Not Working**
   - Verify launch.json configuration
   - Check if ports are available

## 🌟 **Pro Tips**

### **1. Productivity Boosters**
- **Use VS Code snippets** for common code patterns
- **Enable auto-save** for instant feedback
- **Use integrated terminal** for quick commands
- **Leverage IntelliSense** for code completion

### **2. Debugging Tips**
- **Set breakpoints** in both Java and Python code
- **Use console.log** in JavaScript for debugging
- **Check VS Code debug console** for output
- **Use step-through debugging** for complex issues

### **3. Code Quality**
- **Enable linting** for Python and JavaScript
- **Use auto-formatting** on save
- **Check for unused imports** automatically
- **Follow consistent naming conventions**

## 🎊 **Enjoy Your Cyberpunk VPN Project!**

Your project is now fully configured in VS Code with:
- ✅ **Professional development environment**
- ✅ **Easy task management**
- ✅ **Integrated debugging**
- ✅ **Auto-completion and IntelliSense**
- ✅ **Beautiful cyberpunk interface**
- ✅ **Full-stack development capabilities**

**Happy coding!** 🚀⚡🎮
