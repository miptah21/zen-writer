import { NextResponse } from 'next/server';
import { getConfig, setConfig } from '../../../src/lib/config';
import fs from 'fs';

export async function GET() {
    return NextResponse.json(getConfig());
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { rootDirectory } = body;

        if (rootDirectory) {
            // Verify if path exists or create it
            if (!fs.existsSync(rootDirectory)) {
               try {
                   await fs.promises.mkdir(rootDirectory, { recursive: true });
               } catch (e) {
                   return NextResponse.json({ error: 'Invalid path or permission denied' }, { status: 400 });
               }
            }
            setConfig({ rootDirectory });
        }

        return NextResponse.json(getConfig());
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update config' }, { status: 500 });
    }
}
