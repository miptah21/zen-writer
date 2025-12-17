import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getContentDir } from '../../../src/lib/config';

// Helper to recursively build file tree
async function getFileTree(dir: string, relativePath: string = ''): Promise<any[]> {
    if (!fs.existsSync(dir)) return [];
    
    // ... rest of function remains same, just ensuring header is clean

    const entries = await fs.promises.readdir(dir, { withFileTypes: true });
    
    // Sort: Directories first, then files
    entries.sort((a, b) => {
        if (a.isDirectory() && !b.isDirectory()) return -1;
        if (!a.isDirectory() && b.isDirectory()) return 1;
        return a.name.localeCompare(b.name);
    });

    const nodes = [];
    
    for (const entry of entries) {
        const entryPath = relativePath ? `${relativePath}/${entry.name}` : entry.name;
        
        if (entry.isDirectory()) {
            nodes.push({
                name: entry.name,
                type: 'directory',
                path: entryPath,
                children: await getFileTree(path.join(dir, entry.name), entryPath)
            });
        } else if (entry.isFile() && entry.name.endsWith('.md')) {
            nodes.push({
                name: entry.name,
                type: 'file',
                path: entryPath
            });
        }
    }
    
    return nodes;
}

export async function GET() {
    try {
        const CONTENT_DIR = getContentDir();
        if (!fs.existsSync(CONTENT_DIR)) {
             fs.mkdirSync(CONTENT_DIR, { recursive: true });
        }
        const tree = await getFileTree(CONTENT_DIR);
        return NextResponse.json(tree);
    } catch (error) {
        console.error("Tree error:", error);
        return NextResponse.json({ error: 'Failed to read directory' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { filename, content, type } = body;
        const CONTENT_DIR = getContentDir();

        if (!filename) {
            return NextResponse.json({ error: 'Filename is required' }, { status: 400 });
        }

        // Basic safety: avoid writing outside CONTENT_DIR
        // Allow creating files in subdirectories, but block '..'
        if (filename.includes('..')) {
            return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
        }

        const filePath = path.join(CONTENT_DIR, filename);
        
        if (type === 'directory') {
            if (!fs.existsSync(filePath)) {
                await fs.promises.mkdir(filePath, { recursive: true });
            }
            return NextResponse.json({ message: 'Folder created successfully', filename: filename });
        }

        const dirPath = path.dirname(filePath);

        // Ensure subdirectories exist
        if (!fs.existsSync(dirPath)) {
            await fs.promises.mkdir(dirPath, { recursive: true });
        }

        await fs.promises.writeFile(filePath, content || '');
        
        return NextResponse.json({ message: 'File saved successfully', filename: filename });
    } catch (error) {
        console.error('Save error:', error);
        return NextResponse.json({ error: 'Failed to write file' }, { status: 500 });
    }
}

export async function PATCH(request: Request) {
    try {
        const body = await request.json();
        const { oldPath, newPath } = body;
        const CONTENT_DIR = getContentDir();

        if (!oldPath || !newPath) {
            return NextResponse.json({ error: 'Old path and new path are required' }, { status: 400 });
        }

         // Basic safety
        if (oldPath.includes('..') || newPath.includes('..')) {
            return NextResponse.json({ error: 'Invalid path' }, { status: 400 });
        }

        const oldFullPath = path.join(CONTENT_DIR, oldPath);
        const newFullPath = path.join(CONTENT_DIR, newPath);
        const newDir = path.dirname(newFullPath);

        if (!fs.existsSync(oldFullPath)) {
            return NextResponse.json({ error: 'Source file not found' }, { status: 404 });
        }

        // Ensure target directory exists
        if (!fs.existsSync(newDir)) {
             await fs.promises.mkdir(newDir, { recursive: true });
        }

        // Rename (Move)
        await fs.promises.rename(oldFullPath, newFullPath);

        return NextResponse.json({ message: 'Moved successfully' });
    } catch (error) {
        console.error('Move error:', error);
        return NextResponse.json({ error: 'Failed to move/rename file' }, { status: 500 });
    }
}
