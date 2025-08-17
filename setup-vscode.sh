#!/bin/bash

echo "🚀 Setting up VS Code for Custom VPN Project..."
echo "================================================"

# Check if VS Code is installed
if ! command -v code &> /dev/null; then
    echo "❌ VS Code is not installed or not in PATH"
    echo "Please install VS Code from: https://code.visualstudio.com/"
    exit 1
fi

echo "✅ VS Code found"

# Create .vscode directory if it doesn't exist
if [ ! -d ".vscode" ]; then
    echo "📁 Creating .vscode directory..."
    mkdir -p .vscode
fi

echo "🔧 Installing recommended VS Code extensions..."

# Install essential extensions
extensions=(
    "ms-python.python"                    # Python
    "vscjava.vscode-java-pack"           # Java Extension Pack
    "ms-vscode.vscode-html"              # HTML support
    "ms-vscode.vscode-css"               # CSS support
    "ms-vscode.vscode-javascript"        # JavaScript support
    "formulahendry.auto-rename-tag"      # Auto rename tag
    "ms-vscode.vscode-json"              # JSON support
    "eamodio.gitlens"                    # Git integration
    "pkief.material-icon-theme"          # Material icons
    "zhuangtongfa.material-theme"        # Material theme
)

for extension in "${extensions[@]}"; do
    echo "📦 Installing $extension..."
    code --install-extension "$extension" --force
done

echo ""
echo "🎉 VS Code setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Open VS Code"
echo "2. File → Open Folder → Select this project folder"
echo "3. Rename the folder to 'custom-vpn-project'"
echo "4. Press F5 to start debugging or Ctrl+Shift+P for tasks"
echo ""
echo "🚀 Your cyberpunk VPN project is ready for development!"
echo ""
echo "💡 Pro tips:"
echo "- Use Ctrl+Shift+P to access all commands"
echo "- Press F5 to start debugging"
echo "- Check the README_VSCODE.md for detailed instructions"
echo "- Use the integrated terminal for quick commands"
