import { useState, useEffect, useRef, useCallback } from 'react';
import { MainLayout } from './components/Layout/MainLayout';
import { Header } from './components/Layout/Header';
import { Editor } from './components/Editor/Editor';
import { Preview } from './components/Preview/Preview';
import { AppProvider } from './context/AppContext';
import { exportMarkdown } from './utils/export';
import { exportToPdf } from './utils/pdfExport';
import Sidebar from './components/Sidebar/Sidebar';
import { ConfirmModal } from './components/UI/ConfirmModal';


function AppContent() {
  // State
  // We use standard useState and manually hydrate to have full control over initialization timing
  // This prevents race conditions where autosave triggers before data is fully loaded
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [currentFile, setCurrentFile] = useState<string | null>(null);
  
  // Preview preference can still use the hook or be manual, let's keep it manual for consistency
  const [isPreview, setIsPreview] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false); // Guard for persistence
  
  // Hydration Effect
  useEffect(() => {
    if (typeof window !== 'undefined') {
        const checkBootId = async () => {
            try {
                // Fetch current server Boot ID
                const res = await fetch('/api/system/boot');
                const data = await res.json();
                const serverBootId = data.bootId;
                const clientBootId = window.localStorage.getItem('zen_bootId');

                // If Boot ID mismatch (Server Restarted), clear session state
                if (serverBootId !== clientBootId) {
                    console.log("[Zen] Server Restart Detected. Clearing Session State.");
                    window.localStorage.removeItem('zen_title');
                    window.localStorage.removeItem('zen_content');
                    window.localStorage.removeItem('zen_currentFile');
                    // Update Boot ID
                    window.localStorage.setItem('zen_bootId', serverBootId);
                } else {
                    console.log("[Zen] Same Session Detected. Restoring State.");
                    // Restore State (Browser Refresh)
                    const savedTitle = window.localStorage.getItem('zen_title');
                    const savedContent = window.localStorage.getItem('zen_content');
                    const savedCurrentFile = window.localStorage.getItem('zen_currentFile');

                    if (savedTitle) {
                         const val = JSON.parse(savedTitle);
                         setTitle(val);
                         lastSavedTitleRef.current = val;
                    }
                    if (savedContent) {
                         const val = JSON.parse(savedContent);
                         setContent(val);
                         lastSavedContentRef.current = val;
                         // Calc stats
                         const text = val.trim();
                         setStats({
                             wordCount: text ? text.split(/\s+/).length : 0,
                             charCount: text.length
                         });
                    }
                    if (savedCurrentFile) {
                         setCurrentFile(JSON.parse(savedCurrentFile));
                    }
                }
                
                // Always restore non-document preferences
                const savedIsPreview = window.localStorage.getItem('zen_isPreview');
                if (savedIsPreview) setIsPreview(JSON.parse(savedIsPreview));

                setIsHydrated(true);

            } catch (e) {
                console.warn("[Zen] Failed to check boot ID, assuming clean start", e);
                setIsHydrated(true);
            }
        };

        checkBootId();
    }
  }, []);

  // Persistence Effects
  // [ENABLED] Doc state is persisted, but validated against Boot ID on load.
  useEffect(() => { if(isHydrated) window.localStorage.setItem('zen_title', JSON.stringify(title)); }, [title, isHydrated]);
  useEffect(() => { if(isHydrated) window.localStorage.setItem('zen_content', JSON.stringify(content)); }, [content, isHydrated]);
  useEffect(() => { if(isHydrated) window.localStorage.setItem('zen_currentFile', JSON.stringify(currentFile)); }, [currentFile, isHydrated]);
  useEffect(() => { if(isHydrated) window.localStorage.setItem('zen_isPreview', JSON.stringify(isPreview)); }, [isPreview, isHydrated]);

  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [stats, setStats] = useState({ wordCount: 0, charCount: 0 });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Refs for state access in callbacks/effects without causing re-renders or stale closures
  const titleRef = useRef(title);
  const contentRef = useRef(content);
  const currentFileRef = useRef(currentFile);
  // Dirty Check Refs (Initialize with current state)
  const lastSavedContentRef = useRef(content);
  const lastSavedTitleRef = useRef(title);
  const isRenamingRef = useRef(false);

  useEffect(() => { titleRef.current = title; }, [title]);
  useEffect(() => { contentRef.current = content; }, [content]);
  useEffect(() => { currentFileRef.current = currentFile; }, [currentFile]);

  // Modal State
  const [isOverwriteModalOpen, setIsOverwriteModalOpen] = useState(false);
  const [pendingSave, setPendingSave] = useState<{filename: string, content: string} | null>(null);

  /* 
   * Perform Save
   * - Saves content to `filename`.
   * - If `oldFilename` is provided (and different), deletes it (Move/Rename).
   * - Returns true if successful, false otherwise.
   */
  const performSave = useCallback(async (filename: string, contentToSave: string, oldFilename?: string) => {
      try {
          const res = await fetch('/api/files', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ 
                  filename: filename, 
                  content: contentToSave 
              })
          });
          
          if (res.ok) {
              const data = await res.json();
              
              const isDifferentFile = currentFileRef.current !== data.filename;

              // Update state silently if it's just a content update (same filename)
              if (isDifferentFile) {
                  setCurrentFile(data.filename);
                  setRefreshTrigger(prev => prev + 1); 
              }
              
              setIsOverwriteModalOpen(false); 
              setPendingSave(null);

              // Update Last Saved Refs
              lastSavedContentRef.current = contentToSave;
              lastSavedTitleRef.current = isDifferentFile ? filename.replace('.md', '') : titleRef.current;
              
              // Delete old file if renaming
              if (oldFilename && oldFilename !== filename) {
                  try {
                      const delRes = await fetch(`/api/files/${encodeURIComponent(oldFilename)}`, { method: 'DELETE' });
                      if (!delRes.ok && delRes.status !== 404) {
                          throw new Error(`Delete failed: ${delRes.status}`);
                      }
                       setRefreshTrigger(prev => prev + 1);
                  } catch (e) {
                      console.warn("Internal Warning: Failed to cleanup old file during rename", e);
                  }
              }
              return true;
          } else {
              // Gracefully handle server errors (offline, permissions, etc)
              const errText = await res.text();
              console.warn(`Save operation failed (Server ${res.status}): ${errText}`);
          }
      } catch (err) {
          console.warn("Save operation failed (Network/Offline)", err);
      }
      return false;
  }, [setCurrentFile]);

  const handleSave = useCallback(async (newContent?: string, newTitle?: string) => {
      const contentToSave = newContent !== undefined ? newContent : contentRef.current;
      const titleToSave = newTitle !== undefined ? newTitle : titleRef.current;
      // Normalize separators to forward slash for consistent comparison
      const normalizePath = (p: string | null) => p ? p.replace(/\\/g, '/').trim() : null;
      
      const currentFn = normalizePath(currentFileRef.current);
      
      const safeTitle = titleToSave.trim() || 'Untitled';
      let targetFilename = `${safeTitle}.md`;

      // Preserve directory of current file
      if (currentFn) {
          const lastSlashIndex = currentFn.lastIndexOf('/');
          
          if (lastSlashIndex !== -1) {
              const dir = currentFn.substring(0, lastSlashIndex);
              targetFilename = `${dir}/${safeTitle}.md`;
          }
      }

      const filename = targetFilename;
      // Case-insensitive check to avoid Windows path issues
      const isRenaming = currentFn && currentFn.toLowerCase() !== filename.toLowerCase();

      // ACTUAL DIRTY CHECK
      // If NOT renaming, check if content/title matches last saved
      if (!isRenaming && 
          contentToSave === lastSavedContentRef.current && 
          titleToSave === lastSavedTitleRef.current) {
          // console.log(`[App] handleSave: clean state, skipping.`); // Removed noisy log
          return true; // Nothing to save (Success)
      }

      // Direct Save (No Pre-check for conflict)
      return await performSave(filename, contentToSave, (isRenaming && currentFn) ? currentFn : undefined);
  }, [performSave]);

  const getUniqueFilename = async (baseName: string) => {
      let name = `${baseName}.md`;
      let counter = 1;
      while (counter < 100) {
          try {
              const res = await fetch(`/api/files/${name}`);
              if (!res.ok) return name; 
              name = `${baseName} (${counter}).md`;
              counter++;
          } catch (e) {
              return name;
          }
      }
      return name;
  };

  const handleNewFile = useCallback(async () => {
      // Force Save before new
      if (currentFileRef.current) {
          await handleSave();
      }

      const filename = await getUniqueFilename('Untitled');
      // Set Title to match the actual filename (e.g. "Untitled (1)") to avoid conflict on next save
      const safeTitle = filename.replace(/\.md$/, '');
      setTitle(safeTitle);
      
      setContent('');
      setCurrentFile(filename); 
      
      // Update refs immediately
      currentFileRef.current = filename;
      lastSavedContentRef.current = '';
      lastSavedTitleRef.current = safeTitle;
      
      // Manual Sync to prevent race condition on New File too
      titleRef.current = safeTitle;
      contentRef.current = '';

      // Reset Stats
      setStats({ wordCount: 0, charCount: 0 });

      // Create the file immediately
      await performSave(filename, '');
  }, [handleSave, performSave, setCurrentFile, setTitle, setContent, isOverwriteModalOpen]);

  const handleSelectFile = useCallback(async (filename: string) => {
      // 1. Force Save Current Work before switching
      if (currentFileRef.current) {
          await handleSave(); // Just save, ignore result
      }

      if (!filename) {
          // Explicitly clear state instead of creating new file
          setTitle('');
          setContent('');
          setCurrentFile(null);
          currentFileRef.current = null;
          lastSavedContentRef.current = '';
          lastSavedTitleRef.current = '';
          titleRef.current = '';
          contentRef.current = '';
          setStats({ wordCount: 0, charCount: 0 });
          return;
      }
      
      try {
          const res = await fetch(`/api/files/${filename}`);
          if (res.ok) {
              const data = await res.json();
              const basename = filename.split('/').pop() || filename;
              const newTitle = basename.replace('.md', '');
              
              setTitle(newTitle);
              setContent(data.content);
              setCurrentFile(filename);

              // Update refs immediately to prevent race condition (Fixes "File jumping to folder" bug AND "Duplicate/Rename" bug)
              currentFileRef.current = filename;
              lastSavedContentRef.current = data.content;
              lastSavedTitleRef.current = newTitle;
              
              // CRITICAL FIX: Also sync titleRef/contentRef immediately. 
              // waiting for useEffect causes a race condition if user rapid-clicks or save triggers during render.
              titleRef.current = newTitle;
              contentRef.current = data.content;

              // Force Update Stats (Fixes "Stats not updating in Preview Mode" bug)
              const text = data.content.trim();
              setStats({
                  wordCount: text ? text.split(/\s+/).length : 0,
                  charCount: text.length
              });
          }
      } catch (err) {
          console.error("Failed to load file", err);
      }
  }, [handleSave, setCurrentFile, setContent, setTitle, isOverwriteModalOpen, handleNewFile]);

  // Debounced auto-save
  const isMounted = useRef(false);
  useEffect(() => {
      // Skip the first run on mount to prevent aggressive autosave/conflicts on load
      if (!isMounted.current) {
          isMounted.current = true;
          return;
      }

      // Auto-save everything, even draft (saves as Untitled.md if not named)
      const timer = setTimeout(() => {
          // Only autosave if we actually have a file open (or we are in the middle of editing a draft that was explicitly created)
          // However, user requested "no automatic file creation".
          // So if currentFile is null, we do NOT save.
          if (currentFileRef.current) {
              handleSave(content, title);
          }
      }, 500); // Reduced to 500ms for faster response
      return () => clearTimeout(timer);
  }, [content, title, handleSave]); // Added handleSave to dep array for correctness

  // Keyboard Shortcut: Ctrl/Cmd + Alt + P to toggle Preview
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.altKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setIsPreview((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsPreview]);


  const handleExport = () => {
    exportMarkdown(title, content);
  };


  const handleChangeDirectory = useCallback(async (newPath: string) => {
      // 1. Force Save Current Work (to OLD directory)
      if (currentFileRef.current) {
          const saved = await handleSave();
          if (saved === false) {
             if (isOverwriteModalOpen) return false; // Blocked by modal
             const force = window.confirm("Failed to save current file. Discard changes and switch directory?");
             if (!force) return false;
          }
      }
      
      // 2. Call API to update config
      try {
          const res = await fetch('/api/config', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ rootDirectory: newPath })
          });
          
          if (res.ok) {
              // 3. Reset Editor State (Blank Slate for new dir)
              // We do NOT want to carry over the old file content as "Untitled" in the new dir, 
              // because the user said "files do not move".
              // So we clear everything.
              setTitle('Untitled');
              setContent('');
              setCurrentFile(null);
              
              // clear refs
              lastSavedTitleRef.current = 'Untitled';
              lastSavedContentRef.current = '';
              
              // Trigger refresh to update Sidebar list
              setRefreshTrigger(prev => prev + 1);
              return true;
          }
      } catch (e) {
          console.error("Failed to change directory", e);
      }
      return false;
  }, [handleSave, isOverwriteModalOpen]);

  return (
    <MainLayout isSidebarOpen={isSidebarOpen}>
      <ConfirmModal 
          isOpen={isOverwriteModalOpen}
          title="File Already Exists"
          message={`A file named "${pendingSave?.filename}" already exists. Do you want to overwrite it?`}
          onConfirm={() => pendingSave && performSave(pendingSave.filename, pendingSave.content, currentFile || undefined)}
          onCancel={() => setIsOverwriteModalOpen(false)}
          confirmText="Overwrite"
          onSecondary={() => {
              // Discard Changes Logic
              if (currentFileRef.current) {
                  // Revert to last saved
                  setTitle(lastSavedTitleRef.current);
                  setContent(lastSavedContentRef.current);
              } else {
                  // If new file, reset to default new
                  setTitle('Untitled');
                  setContent('');
              }
              setIsOverwriteModalOpen(false);
              setPendingSave(null);
          }}
          secondaryText="Discard Changes"
      />

      <Sidebar 
          visible={isSidebarOpen} 
          currentFile={currentFile}
          onSelectFile={handleSelectFile} 
          onNewFile={handleNewFile}
          onChangeDirectory={handleChangeDirectory}
          onClose={() => setIsSidebarOpen(false)}
          refreshTrigger={refreshTrigger}
      />
      
      <Header 
        wordCount={stats.wordCount} 
        charCount={stats.charCount} 
        onExport={handleExport}
        onExportPdf={() => exportToPdf(title, content)}
        isPreview={isPreview}
        onTogglePreview={() => setIsPreview(!isPreview)}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onSave={() => handleSave()}
        isSidebarOpen={isSidebarOpen}
      />
      <div className="w-full max-w-[720px] mx-auto pt-[100px] px-5 relative z-10">
         
        {!currentFile ? (
            <div className="flex flex-col items-center justify-center h-[60vh] text-muted opacity-50 select-none">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mb-4">
                    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                    <polyline points="13 2 13 9 20 9"></polyline>
                </svg>
                <p className="text-lg font-light">Select a file or create a new one</p>
                <div className="flex gap-2 mt-4">
                     <button onClick={handleNewFile} className="px-4 py-2 bg-[var(--text-color)] text-[var(--bg-color)] rounded hover:opacity-90 transition-opacity">
                        New File
                     </button>
                     <button onClick={() => setIsSidebarOpen(true)} className="px-4 py-2 border border-[var(--text-muted)] rounded hover:bg-[var(--selection-bg)] transition-colors">
                        Open Sidebar
                     </button>
                </div>
            </div>
        ) : isPreview ? (
            <Preview title={title} content={content} />
        ) : (
            <Editor 
              title={title} 
              setTitle={setTitle}
              content={content} 
              setContent={setContent}
              onStatsUpdate={setStats}
              onSave={() => handleSave()}
            />
        )}
      </div>
    </MainLayout>
  );
}

// Removed wrapper App component since Context is provided in layout.tsx
export default AppContent;
