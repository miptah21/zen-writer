import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';

const execAsync = util.promisify(exec);

export async function POST() {
    try {
        // Modern Folder Picker using OpenFileDialog hack
        // "File Explorer" style instead of "Tree View"
        // Standard FolderBrowserDialog - Flattened command to avoid newline/exec issues
        // Use single quotes for inner strings to avoid conflict with outer double quotes
        const psScript = `
            Add-Type -AssemblyName System.Windows.Forms;
            $d = New-Object System.Windows.Forms.FolderBrowserDialog;
            $d.Description = 'Select Root Directory';
            $d.ShowNewFolderButton = $true;
            $d.RootFolder = 'MyComputer';
            $result = $d.ShowDialog();
            if ($result.ToString() -eq 'OK') { 
                Write-Output $d.SelectedPath 
            } else { 
                Write-Output 'CANCELLED' 
            }
        `.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();

        const psCommand = `powershell -NoProfile -Sta -ExecutionPolicy Bypass -Command "${psScript}"`;

        const { stdout, stderr } = await execAsync(psCommand);
        
        console.log('Browse API STDOUT:', stdout);
        
        // Only treat stderr as fatal if we got no stdout, because PS sometimes logs non-fatal warnings to stderr
        if (stderr && !stdout.trim()) {
            console.error('Browse Fatal Error:', stderr);
            return NextResponse.json({ error: 'Failed to open dialog or script failure', details: stderr }, { status: 500 });
        } else if (stderr) {
             console.warn('Browse Warning (Non-fatal):', stderr);
        }

        const path = stdout.trim();

        if (path === 'CANCELLED' || !path) {
             return NextResponse.json({ cancelled: true });
        }

        return NextResponse.json({ path });

    } catch (error) {
        console.error('System Error:', error);
        return NextResponse.json({ error: 'Internal system error' }, { status: 500 });
    }
}
