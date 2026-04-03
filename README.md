# Node-Based Editing Tool

A modern node-based editor built with React and React Flow. Users can drag nodes from a panel onto the canvas to create and connect interactive nodes.

## Features

- ✨ **Drag-and-Drop Interface**: Drag node types from the side panel onto the canvas
- 🔗 **Node Connections**: Connect nodes with edges to create workflows
- 🎨 **Visual Node Types**: Different node types (Input, Default, Output) with distinct styling
- ⌨️ **Interactive Controls**: Pan, zoom, and fit canvas to view
- 📦 **React Flow Integration**: Built on the powerful React Flow library

## Available Node Types

- **Input Node**: Entry point for data/workflows
- **Default Node**: General purpose processing node
- **Output Node**: End point for data/workflows
- **Data Node**: For data storage/representation
- **Process Node**: For processing operations
- **Decision Node**: For conditional logic

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

### Building

To build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Usage

1. **Adding Nodes**: 
   - Look at the left panel with available node types
   - Click and drag a node type onto the canvas
   - The node will be placed where you drop it

2. **Connecting Nodes**:
   - Drag from one node's handle to another node's handle to create a connection
   - Connections are displayed as edges between nodes

3. **Manipulating the Canvas**:
   - **Pan**: Click and drag the canvas
   - **Zoom**: Use your mouse wheel or trackpad
   - **Fit View**: Use the controls in the bottom-right corner

4. **Moving Nodes**:
   - Click and drag nodes to reposition them
   - Connections will update automatically

## Project Structure

```
src/
├── App.jsx              # Main app component with React Flow setup
├── App.css              # App styling
├── main.jsx             # React entry point
├── index.css            # Global styles
└── components/
    ├── NodePanel.jsx    # Draggable node panel
    └── NodePanel.css    # Node panel styling
```

## Technologies

- **React**: UI framework
- **React Flow**: Node-based editor library
- **Vite**: Build tool and dev server
- **CSS**: Styling

## Documentation

For more information about React Flow, visit: [https://reactflow.dev](https://reactflow.dev)

## Customization

You can easily customize:

- **Add More Node Types**: Edit `src/components/NodePanel.jsx` and add new draggable items
- **Change Colors**: Modify the gradients and colors in `src/components/NodePanel.css`
- **Node Styling**: Customize node appearance by modifying `src/App.css`
- **Initial State**: Change `initialNodes` and `initialEdges` in `src/App.jsx`

## License

Free to use and modify for personal and commercial projects.
