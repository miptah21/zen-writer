import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getContentDir } from '../../../../src/lib/config';

// Define params type as Promise
type Params = Promise<{ filename: string[] }>;

export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  const { filename: filenameParts } = await params;
  if (!filenameParts || filenameParts.length === 0) {
      return NextResponse.json({ error: 'Filename is required' }, { status: 400 });
  }

  const filename = filenameParts.join('/');
  
  if (filename.includes('..')) {
      return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
  }

  const CONTENT_DIR = getContentDir();
  const filePath = path.join(CONTENT_DIR, filename);

  try {
      if (!fs.existsSync(filePath)) {
          return NextResponse.json({ error: 'File not found' }, { status: 404 });
      }

      const content = await fs.promises.readFile(filePath, 'utf8');
      return NextResponse.json({ filename, content });
  } catch (error) {
      return NextResponse.json({ error: 'Failed to read file' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Params }
) {
  const { filename: filenameParts } = await params;
  if (!filenameParts || filenameParts.length === 0) {
      return NextResponse.json({ error: 'Filename is required' }, { status: 400 });
  }

  const filename = filenameParts.join('/');
  
  if (filename.includes('..')) {
      return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
  }

  const CONTENT_DIR = getContentDir();
  const filePath = path.join(CONTENT_DIR, filename);

  try {
      if (!fs.existsSync(filePath)) {
          return NextResponse.json({ error: 'File not found' }, { status: 404 });
      }

      await fs.promises.rm(filePath, { recursive: true, force: true });
      return NextResponse.json({ message: 'Item deleted successfully' });
  } catch (error) {
      console.error('Delete error:', error);
      return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
  }
}
