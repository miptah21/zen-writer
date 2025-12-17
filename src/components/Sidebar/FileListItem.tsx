
import React from 'react';

interface FileListItemProps {
    filename: string;
    isActive: boolean;
    onClick: (e: React.MouseEvent) => void;
    onDelete: (e: React.MouseEvent) => void;
    onRename: (e: React.MouseEvent) => void;
    onMove: (e: React.MouseEvent) => void;
}

const FileListItem: React.FC<FileListItemProps> = ({ filename, isActive, onClick, onDelete, onRename, onMove }) => {
    return (
        <div 
            onClick={onClick}
            className={`
                group flex items-center justify-between px-3 py-2 rounded cursor-pointer text-sm transition-colors
                ${isActive ? 'bg-[#e6e4dd] text-[var(--text-color)] dark:bg-[#333] dark:text-gray-100' : 'text-[var(--text-muted)] hover:bg-[#f0ede6] hover:text-[var(--text-color)] dark:text-gray-400 dark:hover:bg-[#2a2a2a] dark:hover:text-gray-200'}
            `}
        >
            <div className="flex items-center truncate">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2 opacity-70 flex-shrink-0">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                <span className="truncate max-w-[140px]">{filename.replace('.md', '')}</span>
            </div>
            
            <div className="opacity-0 group-hover:opacity-100 flex items-center transition-opacity">
                <button 
                    onClick={onRename}
                    className="p-1 hover:text-blue-400 mr-1"
                    title="Rename"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                </button>
                <button 
                    onClick={onMove}
                    className="p-1 hover:text-green-400 mr-1"
                    title="Move to folder"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="9 10 4 15 9 20"></polyline>
                        <path d="M20 4v7a4 4 0 0 1-4 4H4"></path>
                    </svg>
                </button>
                <button 
                    onClick={onDelete}
                    className="p-1 hover:text-red-400"
                    title="Delete file"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                       <polyline points="3 6 5 6 21 6"></polyline>
                       <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default FileListItem;
