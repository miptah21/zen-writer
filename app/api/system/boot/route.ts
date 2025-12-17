import { NextResponse } from 'next/server';
import crypto from 'crypto';

// Declare the global property to satisfy TypeScript
declare global {
  var serverBootId: string | undefined;
}

let bootId: string;

if (!global.serverBootId) {
    // Generate a unique ID for this server process
    global.serverBootId = crypto.randomUUID 
        ? crypto.randomUUID() 
        : Date.now().toString() + '-' + Math.random().toString(36).substring(2);
}
bootId = global.serverBootId;

export async function GET() {
    return NextResponse.json({ bootId });
}
