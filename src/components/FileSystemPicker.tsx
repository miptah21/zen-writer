'use client';

import React, { useState } from 'react';

export const FileSystemPicker: React.FC = () => {
    const [dirHandle, setDirHandle] = useState<FileSystemDirectoryHandle | null>(null);
    const [folderName, setFolderName] = useState<string>('');
    const [fileList, setFileList] = useState<string[]>([]);
    const [statusLog, setStatusLog] = useState<string>('');

    const log = (msg: string) => setStatusLog(prev => `> ${msg}\n${prev}`);

    const handlePickFolder = async () => {
        try {
            // 1. Show Directory Picker
            const handle = await window.showDirectoryPicker({
                mode: 'readwrite',
                id: 'zen-writer-picker', // Remember last location
                startIn: 'documents'
            });

            // 2. Save Handle to State
            setDirHandle(handle);
            setFolderName(handle.name);
            log(`Selected folder: ${handle.name}`);

            // 3. List Files (Demo)
            const files: string[] = [];
            for await (const entry of handle.values()) {
                if (entry.kind === 'file') {
                    files.push(entry.name);
                }
            }
            setFileList(files);
            log(`Found ${files.length} files.`);

        } catch (err: any) {
            if (err.name === 'AbortError') {
                log('User cancelled folder selection.');
            } else {
                console.error(err);
                log(`Error: ${err.message}`);
            }
        }
    };

    const handleReadExample = async () => {
        if (!dirHandle) return;
        try {
            // Find first .md or .txt file
            const targetFile = fileList.find(f => f.endsWith('.md') || f.endsWith('.txt'));
            if (!targetFile) {
                log('No .md or .txt file found to read.');
                return;
            }

            const fileHandle = await dirHandle.getFileHandle(targetFile);
            const file = await fileHandle.getFile();
            const text = await file.text();
            
            log(`Read "${targetFile}": ${text.substring(0, 50)}${text.length > 50 ? '...' : ''}`);
        } catch (err: any) {
            log(`Read Error: ${err.message}`);
        }
    };

    const handleWriteExample = async () => {
        if (!dirHandle) return;
        try {
            const fileName = 'zen-demo.txt';
            // Create or retrieve file handler
            const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
            
            // Create writable stream
            const writable = await fileHandle.createWritable();
            
            const content = `Hello from Zen Writer!\nTimestamp: ${new Date().toISOString()}`;
            await writable.write(content);
            await writable.close();

            log(`Successfully wrote to "${fileName}"`);
            
            // Refresh list
            if (!fileList.includes(fileName)) {
                setFileList(prev => [...prev, fileName]);
            }
        } catch (err: any) {
             log(`Write Error: ${err.message}`);
        }
    };

    return (
        <div className="p-4 bg-gray-50 dark:bg-[#1e1e1e] border border-gray-200 dark:border-[#333] rounded-lg mt-4 max-w-md">
            <h3 className="text-sm font-bold uppercase text-gray-500 mb-3 tracking-wider">
                File System Access Demo
            </h3>
            
            {/* Folder Picker UI */}
            <div className="flex items-center gap-3 mb-4">
                <button
                    onClick={handlePickFolder}
                    className="flex items-center justify-center w-10 h-10 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg shadow-md transition-colors"
                    title="Select Folder"
                >
                    {/* Folder Icon matching app style */}
                    <svg 
                        width="20" 
                        height="20" 
                        viewBox="0 0 24 24" 
                        fill="currentColor" 
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M20 6H12L10 4H4C2.89 4 2.01 4.89 2.01 6L2 18C2 19.1 2.89 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6ZM20 18H4V8H20V18Z" />
                    </svg>
                </button>

                <div className="flex-1">
                    <label className="text-xs text-gray-400 block mb-1">Selected Folder</label>
                    <input 
                        type="text" 
                        readOnly 
                        value={folderName || 'No folder selected'} 
                        className="w-full text-sm bg-transparent border-b border-gray-300 dark:border-[#444] pb-1 text-[var(--text-color)] outline-none"
                    />
                </div>
            </div>

            {/* Action Buttons (Only enabled if handle exists) */}
            <div className="flex gap-2 mb-4">
                <button 
                    onClick={handleReadExample}
                    disabled={!dirHandle}
                    className="px-3 py-1.5 text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded disabled:opacity-50"
                >
                    Read Example
                </button>
                <button 
                    onClick={handleWriteExample}
                    disabled={!dirHandle}
                    className="px-3 py-1.5 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded disabled:opacity-50"
                >
                    Write Example
                </button>
            </div>

            {/* Status Log */}
            <div className="bg-black/5 dark:bg-black/30 p-2 rounded text-xs font-mono h-24 overflow-y-auto whitespace-pre-wrap text-gray-600 dark:text-gray-400">
                {statusLog || '// Ready...'}
            </div>
        </div>
    );
};
