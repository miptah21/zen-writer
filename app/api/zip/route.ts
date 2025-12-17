
import { NextRequest, NextResponse } from 'next/server';
import archiver from 'archiver';
import fs from 'fs';
import path from 'path';
import { PassThrough } from 'stream';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const requestedPath = searchParams.get('path');
    
    if (!requestedPath) {
        return NextResponse.json({ error: 'Path is required' }, { status: 400 });
    }
    
    // Prevent directory traversal
    const safePath = requestedPath.replace(/\.\./g, '');
    const fullPath = path.join(CONTENT_DIR, safePath);
    
    if (!fs.existsSync(fullPath)) {
         return NextResponse.json({ error: 'Folder not found' }, { status: 404 });
    }
    
    const stats = fs.statSync(fullPath);
    if (!stats.isDirectory()) {
        return NextResponse.json({ error: 'Path is not a directory' }, { status: 400 });
    }
    
    const archive = archiver('zip', { zlib: { level: 9 } });
    const stream = new PassThrough();
    
    archive.pipe(stream);
    archive.directory(fullPath, false); // false = don't put inside a root folder in the zip
    
    // Handle errors (archiver events)
    archive.on('error', (err) => {
        console.error('Archiver error:', err);
    });

    archive.finalize();
    
    // Convert PassThrough to a Web ReadableStream for NextResponse
    // Node.js PassThrough is iterable, which plays nice with modern Response, but let's be explicit
    // Actually, NextResponse accepts a Node stream cast to any, or we can use the `duplex: 'half'` option in standard fetch.
    // In Next.js route handlers, returning a Node stream works.
    
    const headers = new Headers();
    headers.set('Content-Type', 'application/zip');
    headers.set('Content-Disposition', `attachment; filename="${path.basename(safePath) || 'root'}.zip"`);

    return new NextResponse(stream as any, {
        headers
    });
}
