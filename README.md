# Zen Writer

A description-free, local-first markdown editor built for focus and performance.
Developed with **Next.js 15**, **React 19**, **TypeScript**, and **CodeMirror 6**.

## Features

### ✍️ Writing Experience
- **Distraction-Free UI**: Minimalist interface with focus mode (`Ctrl+Shift+F`).
- **Advanced Editor**: powered by **CodeMirror 6**.
  - Real-time Markdown syntax highlighting.
  - Auto-growing editor canvas.
  - "Zen" typography and spacing.
  - Vim Mode support (future).
- **Rich Media**:
  - Paste HTML as Markdown (auto-conversion via Turndown).
  - Code Block support with language detection.

### 📂 File Management
- **Local Filesystem Access**: Reads and writes directly to your local folders via Next.js API routes.
- **File Explorer**:
  - Create, Rename, Delete, and Move files/folders.
  - Drag & Drop support for file organization.
  - Multi-select (Shift/Ctrl click).
- **Download as Zip**: Export entire folders as zip archives.

### 🛠️ Productivity Tools
- **PDF Export**: High-fidelity PDF export using browser-native printing.
- **Live Stats**: Word and character counts.
- **Theming**: Dark/Light mode support (Dracula-inspired dark theme).

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Editor Core**: [CodeMirror 6](https://codemirror.net/)
- **Type Safety**: TypeScript
- **Testing**: Vitest + React Testing Library

## Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

### Configuration

On first launch, you may need to configure the **Root Directory** where Zen Writer will read/write files.
- Click the **Settings** (gear icon) in the sidebar.
- Enter the absolute path to your desired workspace (e.g., `C:/Users/Name/Documents/Notes`).

## Project Structure

```bash
zen-writer-app/
├── app/                  # Next.js App Router pages & API
│   ├── api/              # Backend API routes (Filesystem operations)
│   ├── layout.tsx        # Root layout & providers
│   └── page.tsx          # Main application view
├── src/
│   ├── components/
│   │   ├── Editor/       # CodeMirror implementation
│   │   ├── Sidebar/      # File explorer & management
│   │   └── UI/           # Shared UI components
│   ├── context/          # React Context (Theme, App State)
│   └── hooks/            # Custom hooks (useLocalStorage, etc.)
└── public/               # Static assets
```

## Contributing

1. Fork the repo.
2. Create a feature branch: `git checkout -b feature/amazing-feature`.
3. Commit your changes: `git commit -m 'Add amazing feature'`.
4. Push to the branch: `git push origin feature/amazing-feature`.
5. Open a Pull Request.

## License

MIT
