# Setup Instructions for Node-Based Editor

## Prerequisites

This project requires Node.js and npm to run. Follow the steps below to set up your development environment.

### 1. Install Node.js

#### Option A: Using Homebrew (Recommended for macOS)

```bash
# Install Homebrew if you don't have it
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js (which includes npm)
brew install node
```

#### Option B: Direct Download

Visit [nodejs.org](https://nodejs.org/) and download the LTS (Long Term Support) version. Run the installer and follow the prompts.

### 2. Verify Installation

```bash
node --version
npm --version
```

You should see version numbers for both commands.

## Running the Project

Once Node.js and npm are installed:

### 1. Navigate to the project directory

```bash
cd "/Users/edwardwestcoat/Desktop/My Prototype"
```

### 2. Install dependencies

```bash
npm install
```

This will download and install all required packages (React, React Flow, Vite, etc.)

### 3. Start the development server

```bash
npm run dev
```

The application will automatically open in your default browser at `http://localhost:3000`

## Project Structure After Setup

```
My Prototype/
├── node_modules/          # Dependencies (created after npm install)
├── src/                   # Source code
│   ├── components/
│   │   ├── NodePanel.jsx
│   │   └── NodePanel.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── SETUP.md              # This file
└── .gitignore
```

## Features Overview

Once running, you'll see:

- **Left Panel**: Collection of draggable node types
- **Main Canvas**: Area where you can drop nodes
- **Node Management**: Drag nodes to reposition, click handles to connect
- **Canvas Controls**: Zoom, pan, and fit view controls in bottom-right

## Available Node Types

- 📥 Input Node
- ⚙️ Default Node
- 📤 Output Node
- 📊 Data Node
- 🔄 Process Node
- ✅ Decision Node

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## Troubleshooting

### "npm: command not found"
- Node.js is not installed. Follow the installation steps above.

### "Module not found" errors
- Run `npm install` again to ensure all dependencies are installed

### Port 3000 already in use
- The dev server will try to use the next available port automatically
- Or you can edit `vite.config.js` and change the port number

### Strange styling or layout issues
- Clear your browser cache (Cmd+Shift+R on macOS)
- Restart the dev server (`npm run dev`)

## Next Steps

1. Start the development server (`npm run dev`)
2. Explore the node editor interface
3. Try dragging different node types onto the canvas
4. Connect nodes to create workflows
5. Customize the node types and styling as needed

For more information about React Flow, visit: [https://reactflow.dev](https://reactflow.dev)
