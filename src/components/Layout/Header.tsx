import React from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import IconButton from '../UI/IconButton';

interface HeaderProps {
    wordCount: number;
    charCount: number;
    onExport: () => void;
    onExportPdf: () => void;
    isPreview: boolean;
    onTogglePreview: () => void;
    onToggleSidebar: () => void;
    onSave: () => void;
    isSidebarOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
  wordCount, 
  charCount, 
  onExport, 
  onExportPdf,
  isPreview, 
  onTogglePreview, 
  onToggleSidebar,
  onSave,
  isSidebarOpen
}) => {
    const { isFocusMode, toggleFocusMode, toggleTheme } = useAppContext();

    return (
        <header 
            className={`fixed top-0 left-0 w-full px-8 py-4 flex justify-between items-center z-50 bg-gradient-to-b from-[var(--header-bg)] to-transparent transition-opacity duration-300
            ${isFocusMode ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}
        >
            <div className={`flex items-center gap-4 transition-all duration-500 ease-in-out ${isSidebarOpen ? 'translate-x-[230px]' : ''}`}>
                <button 
                    onClick={onToggleSidebar} 
                    className={`text-muted hover:text-text transition-all duration-500 ease-in-out ${isSidebarOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>

                <div className="font-mono text-xs text-muted transition-all duration-500 ease-in-out">
                    {wordCount} words · {charCount} chars
                </div>
            </div>
            
            <div className="flex items-center gap-2">
            
            <button 
                onClick={onSave}
                className="p-2 hover:bg-[#2A2A2A] rounded-lg transition-colors text-[#888888] hover:text-[#E0E0E0] md:hidden"
                title="Save (Ctrl+S)"
            >            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                            <polyline points="17 21 17 13 7 13 7 21"></polyline>
                            <polyline points="7 3 7 8 15 8"></polyline>
                        </svg>
            </button>
                <IconButton 
                    label="Toggle Focus Mode (Ctrl+Shift+F)" 
                    onClick={toggleFocusMode}
                    icon={
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
                        </svg>
                    }
                />
                <IconButton 
                    label="Toggle Dark Mode" 
                    onClick={toggleTheme}
                    icon={
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                        </svg>
                    }
                />



                <IconButton 
                    label={isPreview ? "Edit Mode" : "Preview Mode"}
                    onClick={onTogglePreview}
                    icon={
                        isPreview ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                        )
                    }
                />
                <IconButton 
                    label="Export PDF" 
                    onClick={onExportPdf}
                    icon={
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                            <polyline points="10 9 9 9 8 9"></polyline>
                        </svg>
                    }
                />
                <IconButton   
                    label="Export Markdown" 
                    onClick={onExport}
                    icon={
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                    }
                />
            </div>
        </header>
    );
};
