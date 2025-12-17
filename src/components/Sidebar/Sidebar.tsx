
import React, { useState, useEffect } from 'react';
import FileListItem from './FileListItem';
import { ConfirmModal } from '../UI/ConfirmModal';
import { FileSystemPicker } from '../FileSystemPicker';

interface SidebarProps {
    currentFile: string | null;
    onSelectFile: (filename: string) => void;
    onNewFile: () => void;
    onChangeDirectory: (newPath: string) => Promise<boolean>;
    visible: boolean;
    onClose: () => void;
    refreshTrigger: number;
}

interface FileNode {
    name: string;
    type: 'file' | 'directory';
    path: string;
    children?: FileNode[];
}

// Helper to get all directory paths recursively
const getAllDirectories = (nodes: FileNode[]): string[] => {
    let dirs: string[] = [];
    nodes.forEach(node => {
        if (node.type === 'directory') {
            dirs.push(node.path);
            if (node.children) {
                dirs = dirs.concat(getAllDirectories(node.children));
            }
        }
    });
    return dirs;
};

const FileTreeNode: React.FC<{
    node: FileNode;
    currentFile: string | null;
    selectedPaths: Set<string>;
    expandedPaths: Set<string>; // NEW
    onToggleExpand: (path: string) => void; // NEW
    onSelect: (path: string, multiple: boolean, range: boolean) => void; // UPDATED
    onDelete: (path: string, e: React.MouseEvent) => void;
    onRename: (path: string, e: React.MouseEvent) => void; 
    onMove: (path: string, e: React.MouseEvent) => void;
    onDrop: (draggedPaths: string[], targetPath: string) => void;
    onDragEnd: () => void;
    level?: number;
}> = ({ node, currentFile, selectedPaths, expandedPaths, onToggleExpand, onSelect, onDelete, onRename, onMove, onDrop, onDragEnd, level = 0 }) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const isFile = node.type === 'file';
    const isOpen = expandedPaths.has(node.path); // Controlled
    
    // DnD Handlers
    const handleDragStart = (e: React.DragEvent) => {
        let pathsToDrag = [node.path];
        if (selectedPaths.has(node.path)) {
            pathsToDrag = Array.from(selectedPaths);
        } else {
            // If dragging an unselected item, select it immediately
            onSelect(node.path, false, false);
        }
        
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('application/json', JSON.stringify(pathsToDrag));
        e.stopPropagation();
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.dropEffect = 'move';
        setIsDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
         e.preventDefault();
         e.stopPropagation();
         setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
        const data = e.dataTransfer.getData('application/json');
        if (!data) return;
        
        const draggedPaths: string[] = JSON.parse(data);
        
        if (draggedPaths.includes(node.path)) return; 

        if (isFile) {
             const parts = node.path.split('/');
             parts.pop(); 
             const parentPath = parts.join('/');
             onDrop(draggedPaths, parentPath);
        } else {
             onDrop(draggedPaths, node.path);
        }
    };

    // Selection Handler
    const handleClick = (e: React.MouseEvent) => {
        const multiple = e.ctrlKey || e.metaKey;
        const range = e.shiftKey;
        onSelect(node.path, multiple, range);
    };

    const isSelected = selectedPaths.has(node.path);
    const isActive = currentFile === node.path;

    if (isFile) {
         return (
            <div 
                draggable
                onDragStart={handleDragStart}
                onDragEnd={onDragEnd}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative ${isDragOver ? 'bg-blue-100 dark:bg-blue-900/30' : ''}`}
                style={{ paddingLeft: level > 0 ? `${level * 20}px` : '0' }}
            >
               <FileListItem 
                   filename={node.name} 
                   isActive={isActive || isSelected} 
                   onClick={handleClick}
                   onDelete={(e) => onDelete(node.path, e)}
                   onRename={(e) => { e.stopPropagation(); onRename(node.path, e); }}
                   onMove={(e) => { e.stopPropagation(); onMove(node.path, e); }}
               />
            </div>
         );
    }

    return (
        <div>
            <div 
                draggable
                onDragStart={handleDragStart}
                onDragEnd={onDragEnd}
                className={`flex items-center py-1 px-4 cursor-pointer text-gray-700 dark:text-gray-300 select-none group relative
                    ${isDragOver ? 'bg-blue-100 dark:bg-blue-900/30' : ''}
                    ${isSelected ? 'bg-blue-50 dark:bg-[#333]' : 'hover:bg-gray-100 dark:hover:bg-[#333]'}
                `}
                style={{ paddingLeft: level > 0 ? `${level * 20 + 16}px` : '1rem' }}
                onClick={(e) => {
                    // Logic: 
                    // 1. Click on arrow -> Toggle Expand
                    // 2. Click on row -> Select (or Toggle Expand if no selection intent?)
                    // VS Code: Click on row -> Selects folder AND Toggles Expand
                    // Windows Explorer: Click on row -> Selects folder. Arrow -> Toggles.
                    // User Request: "File Explorer" style.
                    
                    // If target is arrow/icon (we can't easily detect checking target element here without refs)
                    // Let's split: Double click or arrow click = Toggle. Single click = Select.
                    // For now simplicity: 
                    // IF Ctrl/Shift -> Selection Logic
                    // IF Normal Click -> Selection Logic AND Toggle Expand? 
                    // Let's separate Arrow and Content if possible, but structure is block.
                    
                    if (e.ctrlKey || e.metaKey || e.shiftKey) {
                        handleClick(e);
                    } else {
                         // Normal click on folder: Selects it (so it can be moved/deleted) AND toggles it?
                         // Usually just selects. Arrow toggles.
                         // But we don't have separate arrow hit target easily.
                         // Let's do: Selects it.
                         handleClick(e);
                         // Also functionality to open/close?
                         // Let's say click toggles too for convenience unless selection modifier used.
                         onToggleExpand(node.path);
                    }
                }}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <span 
                    className="mr-2 text-xs opacity-70 w-3 inline-block cursor-pointer hover:text-black dark:hover:text-white"
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleExpand(node.path);
                    }}
                >
                    {isOpen ? '▼' : '▶'}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2 opacity-70">
                     <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
                <span className="text-sm font-medium flex-1 truncate">{node.name}</span>
                
                {/* Folder Actions */}
                <div className="hidden group-hover:flex items-center gap-1 bg-white dark:bg-[#252525] pl-2 shadow-sm">
                     <button 
                        onClick={(e) => { 
                            e.stopPropagation(); 
                            window.location.href = `/api/zip?path=${encodeURIComponent(node.path)}`; 
                        }} 
                        className="p-1 hover:text-green-500" 
                        title="Download Folder (.zip)"
                     >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                     </button>
                     <button onClick={(e) => { e.stopPropagation(); onMove(node.path, e); }} className="p-1 hover:text-blue-500" title="Move Folder">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="9 10 4 15 9 20"></polyline>
                            <path d="M20 4v7a4 4 0 0 1-4 4H4"></path>
                        </svg>
                     </button>
                     <button onClick={(e) => onDelete(node.path, e)} className="p-1 hover:text-red-500" title="Delete Folder">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                     </button>
                </div>
            </div>
            {isOpen && node.children && (
                <div>
                    {node.children.map((child) => (
                        <FileTreeNode 
                            key={child.path} 
                            node={child} 
                            currentFile={currentFile} 
                            selectedPaths={selectedPaths}
                            expandedPaths={expandedPaths}
                            onToggleExpand={onToggleExpand}
                            onSelect={onSelect} 
                            onDelete={onDelete}
                            onRename={onRename}
                            onMove={onMove}
                            onDrop={onDrop}
                            onDragEnd={onDragEnd}
                            level={level + 1}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

const Sidebar: React.FC<SidebarProps> = ({ currentFile, onSelectFile, onNewFile, onChangeDirectory, visible, onClose, refreshTrigger }) => {
    const [fileTree, setFileTree] = useState<FileNode[]>([]);
    const [loading, setLoading] = useState(false);
    
    // Drag Over States
    const [isListDragOver, setIsListDragOver] = useState(false);

    // Multi-Select State
    const [selectedPaths, setSelectedPaths] = useState<Set<string>>(new Set());
    const [lastSelectedPath, setLastSelectedPath] = useState<string | null>(null); // Anchor for range

    // Expansion State
    const [expandedPaths, setExpandedPaths] = useState<Set<string>>(new Set());

    // Delete Modal State
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [fileToDelete, setFileToDelete] = useState<string | null>(null);

    // Rename Modal State
    const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
    const [fileToRename, setFileToRename] = useState<string | null>(null);
    const [renameNewName, setRenameNewName] = useState('');

    // Move Modal State
    const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);
    const [fileToMove, setFileToMove] = useState('');
    const [renamePath, setRenamePath] = useState('');

    const [availableFolders, setAvailableFolders] = useState<string[]>([]);
    const [selectedFolder, setSelectedFolder] = useState<string | null>(null);

    // New Folder Modal State
    const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);
    const [newFolderName, setNewFolderName] = useState('');

    // Settings Modal State
    const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
    const [rootDirecoryInput, setRootDirectoryInput] = useState('');
    const [isBrowsing, setIsBrowsing] = useState(false);

    // Filter Logic for Move Modal - DIRECT pass through since search is removed
    const filteredFolders = availableFolders;

    const handleUpdateRootDirectory = async () => {
        if (!rootDirecoryInput.trim()) return;
        
        // Use parent callback to safely switch directory (save work, clear state, etc.)
        const success = await onChangeDirectory(rootDirecoryInput);
        
        if (success) {
            // Fetch files is handled by parent triggering refresh or we can do it here if needed.
            // But usually App will trigger a refresh via prop.
            // Let's assume parent handles the "Heavy lifting". 
            // We just close modal.
            setIsSettingsModalOpen(false);
            // Optionally fetchFiles if we want immediate list update, though App might trigger refreshTrigger.
            fetchFiles(); 
        } else {
             alert("Failed to change directory. Please check the path and try again.");
        }
    };

    const fetchConfig = async () => {
        try {
            const res = await fetch('/api/config');
            if (res.ok) {
                const data = await res.json();
                setRootDirectoryInput(data.rootDirectory);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleOpenSettings = () => {
        fetchConfig();
        setIsSettingsModalOpen(true);
    };

    const handleCreateFolder = async () => {
        if (!newFolderName.trim()) return;
        try {
            await fetch('/api/files', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ filename: newFolderName, type: 'directory' })
            });
            fetchFiles();
            setIsNewFolderModalOpen(false);
            setNewFolderName('');
        } catch (error) {
            console.error(error);
        }
    };
    
    const handleRenameFile = async () => {
        if (!fileToRename || !renameNewName.trim()) return;
        const currentPath = fileToRename;
        const parentDir = currentPath.substring(0, currentPath.lastIndexOf('/'));
        const newPath = parentDir ? `${parentDir}/${renameNewName}` : renameNewName;
        
        if (newPath === currentPath) {
            setIsRenameModalOpen(false);
            return;
        }

        try {
             // Rename via PATCH
             const res = await fetch('/api/files', {
                 method: 'PATCH',
                 headers: { 'Content-Type': 'application/json' },
                 body: JSON.stringify({ oldPath: currentPath, newPath })
            });
            if (res.ok) {
                fetchFiles();
                if (currentFile === currentPath) {
                    onSelectFile(newPath);
                }
                setIsRenameModalOpen(false);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleMoveFile = async () => {
        if (!fileToMove || selectedFolder === null) return;
        
        const fileName = fileToMove.split('/').pop();
        // If selectedFolder is empty string, it's root
        const newPath = selectedFolder ? `${selectedFolder}/${fileName}` : fileName;

        if (newPath === fileToMove) {
             setIsMoveModalOpen(false);
             return;
        }

        try {
            const res = await fetch('/api/files', {
                 method: 'PATCH',
                 headers: { 'Content-Type': 'application/json' },
                 body: JSON.stringify({ oldPath: fileToMove, newPath })
            });
            if (res.ok) {
                fetchFiles();
                if (currentFile === fileToMove) {
                    onSelectFile(newPath || '');
                }
                setIsMoveModalOpen(false);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const fetchFiles = async () => {
        if (fileTree.length === 0) {
            setLoading(true);
        }
        try {
            const res = await fetch('/api/files');
            if (res.ok) {
                const data = await res.json();
                setFileTree(data);
            }
        } catch (error) {
            console.error("Failed to fetch files", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFiles();
    }, [refreshTrigger]);

    const toggleExpand = (path: string) => {
        const newSet = new Set(expandedPaths);
        if (newSet.has(path)) {
            newSet.delete(path);
        } else {
            newSet.add(path);
        }
        setExpandedPaths(newSet);
    };

    // Helper to extract visible nodes linearly
    const getVisibleNodes = (nodes: FileNode[]): string[] => {
        let visible: string[] = [];
        nodes.forEach(node => {
            visible.push(node.path);
            if (node.children && expandedPaths.has(node.path)) {
                visible = visible.concat(getVisibleNodes(node.children));
            }
        });
        return visible;
    };

    const handleSelectInteraction = (path: string, multiple: boolean, range: boolean) => {
        if (range && lastSelectedPath) {
            // Shift + Click Range Logic
            const visibleNodes = getVisibleNodes(fileTree);
            const startIndex = visibleNodes.indexOf(lastSelectedPath);
            const endIndex = visibleNodes.indexOf(path);
            
            if (startIndex !== -1 && endIndex !== -1) {
                const start = Math.min(startIndex, endIndex);
                const end = Math.max(startIndex, endIndex);
                
                const rangePaths = visibleNodes.slice(start, end + 1);
                
                // Add range to existing selection if Ctrl also held? 
                // Standard behavior: Shift replaces selection with range, unless Ctrl+Shift (complex).
                // Let's implement: Shift extends selection from anchor to target.
                
                const newSet = new Set(selectedPaths);
                rangePaths.forEach(p => newSet.add(p));
                setSelectedPaths(newSet);
                // Don't update lastSelectedPath on range extend? Usually we DO update current focus, but keeping anchor is better for continued shift-click.
                // Standard: Anchor remains same, or moves?
                // Windows: Click A. Shift+Click C. Range A-C selected. 
                // Shift+Click D. Range A-D selected (Anchor A is user-intent start). 
                // So we do NOT update lastSelectedPath if range.
            }

        } else if (multiple) {
            // Ctrl + Click
            const newSet = new Set(selectedPaths);
            if (newSet.has(path)) {
                newSet.delete(path);
            } else {
                newSet.add(path);
            }
            setSelectedPaths(newSet);
            setLastSelectedPath(path); // Update anchor
        } else {
            // Single Click
            setSelectedPaths(new Set([path]));
            setLastSelectedPath(path); // Update anchor
            
            if (path.endsWith('.md')) { 
                 onSelectFile(path);
            }
        }
    };

    const initiateDelete = (path: string, e: React.MouseEvent) => {
        e.stopPropagation();
        
        // If the item clicked is part of selection and selection > 1, verify bulk delete
        if (selectedPaths.has(path) && selectedPaths.size > 1) {
            setFileToDelete(null); // Indicates bulk
            setIsDeleteModalOpen(true);
        } else {
            // Single delete
            setFileToDelete(path);
            setIsDeleteModalOpen(true);
        }
    };

    const handleFileClick = (file: any, e: React.MouseEvent) => {
        e.stopPropagation();
        onSelectFile(file.path);
    };

    const initiateRename = (path: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setFileToRename(path);
        setRenameNewName(path.split('/').pop() || '');
        setIsRenameModalOpen(true);
    };

    const initiateMove = (path: string, e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        // Move supports only single for modal currently, or we adapt logic
        // For simplicity, modal move is single item. Drag/Drop handles bulk.
        setFileToMove(path);
        setAvailableFolders(['', ...getAllDirectories(fileTree)]); // Add Root + all dirs
        setAvailableFolders(['', ...getAllDirectories(fileTree)]); // Add Root + all dirs
        setSelectedFolder(null);
        setIsMoveModalOpen(true);
    };

    const handleDrop = async (draggedPaths: string[], targetFolderPath: string) => {
        setIsListDragOver(false); 
        if (!draggedPaths || draggedPaths.length === 0) return;
        
        // Bulk Move
        for (const draggedPath of draggedPaths) {
            if (!draggedPath || (targetFolderPath === undefined) || draggedPath === targetFolderPath) continue;
            if (targetFolderPath && targetFolderPath.startsWith(draggedPath + '/')) continue;

            const fileName = draggedPath.split('/').pop();
            const newPath = targetFolderPath ? `${targetFolderPath}/${fileName}` : fileName;
            
            if (newPath === draggedPath) continue;

            try {
                await fetch('/api/files', {
                     method: 'PATCH',
                     headers: { 'Content-Type': 'application/json' },
                     body: JSON.stringify({ oldPath: draggedPath, newPath })
                });
            } catch (error) {
                console.error(`Failed to move ${draggedPath}`, error);
            }
        }
        
        fetchFiles();
    };

    const confirmDelete = async () => {
        const pathsToDelete = fileToDelete ? [fileToDelete] : Array.from(selectedPaths);
        
        for (const path of pathsToDelete) {
             try {
                // Fix: Encode segments individually to preserve slashes for the API route
                const encodedPath = path.split('/').map(segment => encodeURIComponent(segment)).join('/');
                await fetch(`/api/files/${encodedPath}`, { method: 'DELETE' });
            } catch (error) {
                console.error(`Failed to delete ${path}`, error);
            }
        }
        
        fetchFiles();
        
        // If current file was deleted, close it
        if (pathsToDelete.includes(currentFile || '')) {
             onSelectFile('');
        }
        
        setIsDeleteModalOpen(false);
        setFileToDelete(null);
        setSelectedPaths(new Set()); // Clear selection
    };

    return (
        <>
            <ConfirmModal 
                isOpen={isDeleteModalOpen}
                title="Delete Items"
                message={fileToDelete ? `Are you sure you want to delete "${fileToDelete}"?` : `Are you sure you want to delete ${selectedPaths.size} items?`}
                onConfirm={confirmDelete}
                onCancel={() => setIsDeleteModalOpen(false)}
                confirmText="Delete"
            />
            
            {isNewFolderModalOpen && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/20 backdrop-blur-sm">
                    <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-lg shadow-xl border border-gray-200 dark:border-[#333] w-80">
                        <h3 className="text-lg font-bold mb-4 text-[var(--text-color)]">New Folder</h3>
                        <input 
                            autoFocus
                            type="text" 
                            value={newFolderName}
                            onChange={e => setNewFolderName(e.target.value)}
                            placeholder="Folder Name"
                            className="w-full px-3 py-2 border rounded bg-transparent dark:border-[#444] mb-4 outline-none focus:border-blue-500 text-[var(--text-color)]"
                            onKeyDown={e => e.key === 'Enter' && handleCreateFolder()}
                        />
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setIsNewFolderModalOpen(false)} className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">Cancel</button>
                            <button onClick={handleCreateFolder} className="px-3 py-1 text-sm bg-black text-white rounded hover:bg-gray-800 dark:bg-white dark:text-black">Create</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Settings Modal */}
             {isSettingsModalOpen && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/20 backdrop-blur-sm">
                    <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-lg shadow-xl border border-gray-200 dark:border-[#333] w-96">
                        <h3 className="text-lg font-bold mb-4 text-[var(--text-color)]">Settings</h3>
                        <label className="block text-sm text-gray-500 mb-1">Root Directory</label>
                        <div className="flex gap-2 mb-4">
                            <input 
                                type="text" 
                                value={rootDirecoryInput}
                                onChange={e => setRootDirectoryInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleUpdateRootDirectory()}
                                placeholder="e.g. C:/Users/Name/Documents/Notes"
                                className="flex-1 px-3 py-2 border rounded bg-transparent dark:border-[#444] outline-none focus:border-blue-500 text-[var(--text-color)]"
                            />
                            <button 
                                onClick={async () => {
                                    setIsBrowsing(true);
                                    try {
                                        // Use Server-Side Dialog to get FULL PATH (Requested Functionality)
                                        const res = await fetch('/api/system/browse', { method: 'POST' });
                                        if (res.ok) {
                                            const data = await res.json();
                                            if (data.path) {
                                                setRootDirectoryInput(data.path);
                                                // Removed auto-save: User wants to review the path first and save manually
                                            }
                                        }
                                    } catch (e) {
                                        console.error(e);
                                        alert("Failed to browse server directory");
                                    } finally {
                                        setIsBrowsing(false);
                                    }
                                }}
                                disabled={isBrowsing}
                                className={`px-3 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded text-sm transition-colors ${isBrowsing ? 'opacity-50 cursor-wait' : ''}`}
                                title="Browse Server Directory"
                            >
                                {isBrowsing ? '⏳' : (
                                     <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M20 6H12L10 4H4C2.89 4 2.01 4.89 2.01 6L2 18C2 19.1 2.89 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6ZM20 18H4V8H20V18Z" />
                                     </svg>
                                )}
                            </button>
                        </div>
                         <p className="text-xs text-gray-400 mb-4">
                            Files will be read from/saved to this folder. Ensure the path is absolute and valid.
                        </p>
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setIsSettingsModalOpen(false)} className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">Cancel</button>
                            <button onClick={() => handleUpdateRootDirectory()} className="px-3 py-1 text-sm bg-black text-white rounded hover:bg-gray-800 dark:bg-white dark:text-black">Save</button>
                        </div>
                    </div>
                </div>
            )}
            
            {/* Rename Modal */}
            {isRenameModalOpen && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/20 backdrop-blur-sm">
                    <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-lg shadow-xl border border-gray-200 dark:border-[#333] w-80">
                        <h3 className="text-lg font-bold mb-4 text-[var(--text-color)]">Rename File</h3>
                        <input 
                            autoFocus
                            type="text" 
                            value={renameNewName}
                            onChange={e => setRenameNewName(e.target.value)}
                            className="w-full px-3 py-2 border rounded bg-transparent dark:border-[#444] mb-4 outline-none focus:border-blue-500 text-[var(--text-color)]"
                            onKeyDown={e => e.key === 'Enter' && handleRenameFile()}
                        />
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setIsRenameModalOpen(false)} className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">Cancel</button>
                            <button onClick={handleRenameFile} className="px-3 py-1 text-sm bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-200 dark:hover:bg-blue-900/80 border border-blue-200 dark:border-blue-900 rounded transition-colors">Rename</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Move Modal */}
            {isMoveModalOpen && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/20 backdrop-blur-sm">
                    <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-lg shadow-xl border border-gray-200 dark:border-[#333] w-96 max-h-[80vh] flex flex-col">
                        <h3 className="text-lg font-bold mb-4 text-[var(--text-color)]">Move to Folder</h3>
                        


                        <div className="flex-1 overflow-y-auto min-h-[150px] border border-gray-200 dark:border-[#333] rounded mb-4">
                            {filteredFolders.map(folder => (
                                <div 
                                    key={folder}
                                    onClick={() => setSelectedFolder(folder)}
                                    className={`
                                        px-3 py-2 cursor-pointer text-sm flex items-center
                                        ${selectedFolder === folder 
                                            ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-200' 
                                            : 'hover:bg-gray-50 dark:hover:bg-[#333] text-[var(--text-color)]'}
                                    `}
                                >
                                    <span className="mr-2 opacity-50">📁</span>
                                    {folder === '' ? '(Root)' : folder}
                                </div>
                            ))}
                            {filteredFolders.length === 0 && (
                                <div className="p-3 text-gray-500 text-sm italic">No folders found</div>
                            )}
                        </div>

                        <div className="flex justify-end gap-2">
                            <button onClick={() => setIsMoveModalOpen(false)} className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700">Cancel</button>
                            <button 
                                onClick={handleMoveFile} 
                                disabled={selectedFolder === null}
                                className={`px-3 py-1 text-sm rounded transition-colors ${selectedFolder !== null ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                            >
                                Move Here
                            </button>
                        </div>
                    </div>
                </div>
            )}


            <aside 
                className={`
                    fixed top-0 left-0 h-full bg-[#fffefc] dark:bg-[#252525] border-r border-[#e6e4dd] dark:border-[#333] z-[60] transition-transform duration-500 ease-in-out w-64
                    ${visible ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="p-4 border-b border-[#e6e4dd] dark:border-[#333] flex justify-between items-center transition-colors">
                        <h2 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider pointer-events-none">Files</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 6L6 18M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>

                    {/* File List */}
                    <div 
                        className={`flex-1 overflow-y-auto p-2 transition-colors ${
                            isListDragOver ? 'bg-gray-50 dark:bg-[#333]' : ''
                        }`}
                        onDragOver={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            e.dataTransfer.dropEffect = 'move';
                            setIsListDragOver(true);
                        }}
                        onDragLeave={(e) => {
                             if (e.currentTarget.contains(e.relatedTarget as Node)) return;
                             setIsListDragOver(false);
                        }}
                        onDrop={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setIsListDragOver(false);
                            const data = e.dataTransfer.getData('application/json');
                            if (data) {
                                const draggedPaths = JSON.parse(data);
                                handleDrop(draggedPaths, '');
                            }
                        }}
                    >
                        {loading ? (
                            <div className="text-center text-gray-500 text-sm mt-4">Loading...</div>
                        ) : (
                            <div className="space-y-1">
                                {fileTree.map(node => (
                                    <FileTreeNode 
                                        key={node.path} 
                                        node={node} 
                                        currentFile={currentFile}
                                        selectedPaths={selectedPaths}
                                        expandedPaths={expandedPaths}
                                        onToggleExpand={toggleExpand}
                                        onSelect={handleSelectInteraction}
                                        onDelete={initiateDelete}
                                        onRename={initiateRename}
                                        onMove={initiateMove}
                                        onDrop={handleDrop}
                                        onDragEnd={() => setIsListDragOver(false)}
                                    />
                                ))}
                                {fileTree.length === 0 && (
                                    <div className="text-center text-gray-400 dark:text-gray-600 text-xs mt-4">No files found</div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Footer Actions */}
                    <div className="p-4 border-t border-[#e6e4dd] dark:border-[#333] grid grid-cols-2 gap-2">
                        <button 
                            onClick={onNewFile}
                            className="py-2 px-3 bg-[#f0ede6] hover:bg-[#e6e4dd] text-gray-900 dark:bg-[#333] dark:hover:bg-[#444] dark:text-gray-200 text-sm rounded flex items-center justify-center transition-colors font-medium"
                            title="New File"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1">
                                <path d="M12 5v14M5 12h14"></path>
                            </svg>
                            File
                        </button>
                        <button 
                            onClick={() => setIsNewFolderModalOpen(true)}
                            className="py-2 px-3 bg-[#f0ede6] hover:bg-[#e6e4dd] text-gray-900 dark:bg-[#333] dark:hover:bg-[#444] dark:text-gray-200 text-sm rounded flex items-center justify-center transition-colors font-medium"
                            title="New Folder"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1">
                                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                                <line x1="12" y1="11" x2="12" y2="17"></line>
                                <line x1="9" y1="14" x2="15" y2="14"></line>
                            </svg>
                            Folder
                        </button>
                        <button 
                             onClick={handleOpenSettings}
                             className="col-span-2 py-1 px-3 mt-1 bg-transparent hover:bg-gray-100 dark:hover:bg-[#333] text-gray-500 dark:text-gray-400 text-xs rounded flex items-center justify-center transition-colors"
                             title="Settings"
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1">
                                <circle cx="12" cy="12" r="3"></circle>
                                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                            </svg>
                            Change Working Directory
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
