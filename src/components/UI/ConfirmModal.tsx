
import React from 'react';

interface ConfirmModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    confirmText?: string;
    onSecondary?: () => void;
    secondaryText?: string;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Confirm', onSecondary, secondaryText }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity">
            <div className="bg-[#fffefc] dark:bg-[#252525] border border-[#e6e4dd] dark:border-[#333] rounded-lg shadow-xl p-6 w-full max-w-sm animate-in fade-in zoom-in duration-200">
                <h3 className="text-lg font-bold text-[var(--text-color)] dark:text-gray-200 mb-2">{title}</h3>
                <p className="text-[var(--text-muted)] dark:text-gray-400 text-sm mb-6">{message}</p>
                
                <div className="flex justify-end gap-3">
                    <button 
                        onClick={onCancel}
                        className="px-4 py-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-[#f0ede6] dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-[#333] rounded transition-colors"
                    >
                        Cancel
                    </button>
                    {onSecondary && secondaryText && (
                        <button 
                            onClick={onSecondary}
                            className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 border border-transparent hover:border-red-200 dark:hover:border-red-800 rounded transition-colors"
                        >
                            {secondaryText}
                        </button>
                    )}
                    <button 
                        onClick={onConfirm}
                        className="px-4 py-2 text-sm bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-200 dark:hover:bg-red-900/80 border border-red-200 dark:border-red-900 rounded transition-colors"
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};
