# Architecture Documentation

## Overview

Zen Writer is a full-stack Next.js application designed to function as a local markdown editor. Unlike typical web apps that store data in a database, Zen Writer interacts directly with the host's filesystem via API routes, bridging the gap between a web interface and desktop-class file management.

## Core Architecture

### 1. The Full-Stack Loop

The application operates on a local client-server model:

*   **Frontend (Client)**: React 19 UI running in the browser. Handles user interaction, editor state, and visual presentation.
*   **Backend (API Routes)**: Next.js Serverless Functions (running locally via Node.js). acts as the "OS Bridge", performing file I/O operations (`fs.readFile`, `fs.writeFile`, `fs.rename`, etc.).
*   **Storage**: The user's actual local hard drive.

```mermaid
graph TD
    User[User Interaction] --> Client[React Client]
    Client -- Fetch API --> API[Next.js API Routes /api/*]
    API -- Node.js fs --> Disk[Local Filesystem]
    Disk -- JSON/Content --> API
    API -- JSON --> Client
```

### 2. Editor Implementation (CodeMirror 6)

We migrated from a simple `textarea` overlay to a robust **CodeMirror 6** instance for advanced capabilities.

*   **Component**: `src/components/Editor/Editor.tsx`
*   **State Sync**:
    *   CodeMirror maintains its own internal state (`EditorState`).
    *   We use an `EditorView.updateListener` to sync changes back to the React `content` state.
    *   **Optimization**: We avoid re-dispatching updates to CodeMirror if the content change originated from CodeMirror itself to prevent loops.
*   **Theming**: Custom CodeMirror theme defined in-component to match the application's design (transparent backgrounds, padding hacks for scrolling).
*   **Plugins**:
    *   `@codemirror/lang-markdown`: Core parsing.
    *   `turndown`: Intercepts paste events to convert HTML to Markdown on the fly.
    *   `CodeBlockPlugin`: Custom logic for handling fenced code blocks.

### 3. File System & Management

The Sidebar (`src/components/Sidebar/`) is not just a UI list; it's a fully functional file explorer.

*   **Data Structure**: Recursive `FileNode` tree.
*   **Operations**:
    *   **Listing**: `GET /api/files` - Recursively walks the directory tree from the configured root.
    *   **Reading**: `GET /api/files/read?path=...`
    *   **Writing**: `POST /api/files` (Create), `PUT` (Update content).
    *   **Management**: `DELETE`, `PATCH` (Rename/Move).
*   **Security**: The API restricts access to the configured `ROOT_DIRECTORY` (defined in `user-config.json`) to prevent arbitrary system access.

### 4. Application State (Context vs. Local)

*   **AppContext (`src/context/AppContext.tsx`)**:
    *   Handles "Global App Preferences" like **Theme** (Dark/Light) and **Focus Mode**.
    *   These are preferences that persist across different files.
*   **Local Component State**:
    *   `Sidebar`: Manages open/closed folder states, selection, and drag-and-drop state.
    *   `Editor`: Manages the current document's transient state (cursor position, history).

### 5. PDF Export Strategy

Due to limitations with canvas-based rendering (html2canvas) for text-heavy documents, we utilize a **Native Browser Print** approach:

1.  **Iframe Injection**: We create an invisible `iframe`.
2.  **Content Rendering**: We inject the raw HTML (parsed from Markdown) into this iframe.
3.  **Styling**: We inject specific "Print CSS" to ensure margins, page breaks, and fonts look like a document.
4.  **Print**: We call `iframe.contentWindow.print()`, triggering the browser's native "Save to PDF" dialog, which produces superior vector-based text compared to canvas screenshots.

## Directory Structure

*   `src/components/`: Pure React components.
*   `app/api/`: The backend logic layer.
*   `app/`: Pages and layouts.
*   `src/lib/` or `src/utils/`: Shared utilities (config, parsing helpers).

## Future Considerations

*   **Electron Wrapper**: To bundle this as a standalone desktop app without needing a separate browser window.
*   **Tauri**: Alternative to Electron for a lighter footprint.
*   **Search Indexing**: Implementing a server-side search index for fast full-text search across the workspace.
