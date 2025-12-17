import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export async function GET(
  request: Request,
  { params }: { params: Promise<{ filename: string }> } // In Next.js 15, params is a Promise
) {
  const filename = (await params).filename;
  const filePath = path.join(CONTENT_DIR, filename);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  try {
    const content = await fs.promises.readFile(filePath, 'utf8');
    return NextResponse.json({ filename, content });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read file' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  const filename = (await params).filename;
  const filePath = path.join(CONTENT_DIR, filename);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  try {
    const stats = await fs.promises.stat(filePath);
    if (stats.isDirectory()) {
         await fs.promises.rm(filePath, { recursive: true, force: true });
    } else {
         await fs.promises.unlink(filePath);
    }
    return NextResponse.json({ message: 'Deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
