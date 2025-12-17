import React, { useEffect, useRef, useLayoutEffect } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, keymap, drawSelection, dropCursor } from '@codemirror/view'; // Adjusted based on usage
import { defaultKeymap, history, historyKeymap, undo, redo } from '@codemirror/commands';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { languages } from '@codemirror/language-data';
import { tags as t, styleTags } from '@lezer/highlight';
import { HighlightStyle, syntaxHighlighting, syntaxTree } from '@codemirror/language';

import { codeBlockPlugin } from './CodeBlockPlugin';
import { turndownService } from '../../utils/turndownService';

interface EditorProps {
    content: string;
    setContent: (val: string) => void;
    title: string;
    setTitle: (val: string) => void;
    onStatsUpdate?: (stats: { wordCount: number, charCount: number }) => void;
    onSave: () => void;
}

export const Editor: React.FC<EditorProps> = ({ content, setContent, title, setTitle, onStatsUpdate, onSave }) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const viewRef = useRef<EditorView | null>(null);
    const titleRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize title textarea
    useEffect(() => {
        if (titleRef.current) {
            titleRef.current.style.height = 'auto';
            titleRef.current.style.height = titleRef.current.scrollHeight + 'px';
        }
    }, [title]);

    const onStatsUpdateRef = useRef(onStatsUpdate);
    useEffect(() => { onStatsUpdateRef.current = onStatsUpdate; }, [onStatsUpdate]);

    // Initial Editor Setup
    useLayoutEffect(() => {
        if (!editorRef.current) return;

        // Custom Theme configuration to match Zen Writer aesthetic
        const zenTheme = EditorView.theme({
            "&": {
                backgroundColor: "transparent !important",
                // height: "100%", // Removed to allow auto-grow
                fontSize: "18px", // Explicit 18px as requested
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
            },
            ".cm-content": {
                padding: "0",
                paddingBottom: "80vh", // Huge padding bottom to allow scrolling past end and clicking below
                caretColor: "var(--caret-color)",
                lineHeight: "1.6",
                whiteSpace: "pre-wrap",
                wordBreak: "normal",
            },
            ".cm-line": {
                padding: "0",
            },
            ".cm-scroller": {
                // overflow: "hidden", // Removed to allow scrolling/growing
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                minHeight: "100vh", // Ensure editor fills at least the full viewport height
            },
            ".cm-cursor": {
                borderLeftColor: "var(--caret-color)", 
                borderLeftWidth: "2px", // Thicker caret specifically requested/implied for visibility
            },
            ".cm-selectionBackground": {
                backgroundColor: "var(--selection-bg) !important",
            },
            ".cm-focused": {
                outline: "none !important",
            },
            // Syntax Highlighting Overrides to match previous Prism style roughly
            ".cm-activeLine": { backgroundColor: "transparent" },
            ".cm-gutters": { display: "none" }, // No line numbers for Zen mode usually, or make optional
        });

        const myHighlightStyle = HighlightStyle.define([
            { tag: t.heading, color: "var(--syntax-heading)", fontWeight: "bold" },
            { tag: t.strong, fontWeight: "bold", color: "var(--text-color)" },
            { tag: t.emphasis, fontStyle: "italic", color: "var(--text-color)" },
            { tag: t.quote, color: "var(--text-muted)", fontStyle: "italic" },
            { tag: t.link, color: "var(--syntax-function)", textDecoration: "underline" }, // Blueish

            { tag: t.url, color: "var(--syntax-function)" },
            
            // Code Block / Inline Code Styling
            { tag: t.monospace, borderRadius: "3px" }, 
            { tag: t.meta, color: "var(--text-muted)" }, 
            { tag: t.labelName, color: "var(--text-muted)" }, 

            { tag: t.comment, color: "var(--syntax-comment)" },
            { tag: t.keyword, color: "var(--syntax-keyword)" }, // Purple
            { tag: t.string, color: "var(--syntax-string)" }, // Green
            { tag: t.number, color: "var(--syntax-number)" }, // Brown/Purple
            { tag: t.bool, color: "var(--syntax-number)" },
            { tag: t.propertyName, color: "var(--syntax-property)" }, // Red/Pink
            { tag: t.definition(t.variableName), color: "var(--syntax-function)" }, // Blue/Cyan
            { tag: t.variableName, color: "var(--syntax-variable)" }, // Dark/White
            { tag: [t.regexp, t.escape], color: "var(--syntax-number)" },
            { tag: t.processingInstruction, color: "var(--syntax-hash)", fontWeight: "bold" }, 
        ]);

        // Keymap for Code Block Auto-Close (Enter behavior)
        const insertCodeBlock: any = (view: EditorView) => {
            const { state } = view;
            const range = state.selection.main;
            if (!range.empty) return false;

            const line = state.doc.lineAt(range.head);
            const text = line.text.trim(); 

            // Match ``` or ```language
            if (/^```[\w-]*$/.test(text)) {
                 // Only trigger if cursor is at the end of the line
                 if (range.head !== line.to) return false;

                 // Syntax Tree Check to prevent duplicate/closing trigger
                 const tree = syntaxTree(state);
                 let node: any = tree.resolveInner(range.head, -1);

                 // Climb up to find the FencedCode block container because resolveInner might hit CodeMark
                 while (node && !node.name.includes("FencedCode") && node.parent) {
                     node = node.parent;
                 }
                 
                 // If we found a FencedCode block (meaning we are inside or at edge of one)
                 if (node && node.name.includes("FencedCode")) {
                     // 1. Check if the Block itself starts at this line.
                     // If node.from !== line.from, it means the block started earlier -> We are at closing fence.
                     if (node.from !== line.from) {
                         return false; 
                     }
                     
                     // 2. If the block is already 'long' (covers more than this line), it's likely already closed or swallowing content.
                     if (node.to > line.to + 1) { // Tolerance for newline
                         return false;
                     }
                 }

                 const changes = {
                     from: range.head,
                     insert: "\n\n```" 
                 };
                 
                 view.dispatch({
                     changes,
                     selection: { anchor: range.head + 1 }, 
                     scrollIntoView: true
                 });
                 return true;
            }
            return false;
        };

        const codeBlockKeymap = keymap.of([
            {
                key: "Enter",
                run: insertCodeBlock
            }
        ]);

        // Keymap for Save
        const saveKeymap = keymap.of([
            {
                key: "Mod-s",
                run: () => {
                   onSave();
                   return true;
                }
            }
        ]);

        // Paste Handler for HTML to Markdown
        const pasteHandler = EditorView.domEventHandlers({
            paste(event, view) {
                const clipboardData = event.clipboardData;
                if (!clipboardData) return;

                const html = clipboardData.getData('text/html');
                
                if (html) {
                    event.preventDefault();
                    
                    const markdown = turndownService.turndown(html);
                    
                    // Insert markdown at cursor
                    const { from, to } = view.state.selection.main;
                    view.dispatch({
                        changes: { from, to, insert: markdown },
                        selection: { anchor: from + markdown.length },
                        scrollIntoView: true
                    });
                }
                // If no HTML, fall back to default behavior (plain text paste)
            }
        });
        
        const startState = EditorState.create({
            doc: content,
            extensions: [
                codeBlockKeymap, // High priority check for Enter
                saveKeymap, // Add Save Keymap
                keymap.of([...defaultKeymap, ...historyKeymap]),
                history(),
                drawSelection(),
                dropCursor(),
                codeBlockPlugin,
                EditorState.allowMultipleSelections.of(true),
                pasteHandler, // <-- Added Paste Handler

                markdown({ 
                    base: markdownLanguage, 
                    codeLanguages: languages,
                    extensions: [{
                        props: [
                            styleTags({
                                "CodeMark": t.meta
                            })
                        ]
                    }]
                }),
                syntaxHighlighting(myHighlightStyle),
                EditorView.lineWrapping, 
                zenTheme,
                
                // Update listener to sync content back to React
                EditorView.updateListener.of((update) => {
                    if (update.docChanged) {
                        const newText = update.state.doc.toString();
                        // Only call setContent if it actually changed to avoid cycles if parent updates
                        if (newText !== content) {
                            setContent(newText);
                        }

                        // Calculate Stats immediately on change
                        if (onStatsUpdateRef.current) {
                             const text = newText.trim();
                             const wordCount = text ? text.split(/\s+/).length : 0;
                             const charCount = text.length;
                             onStatsUpdateRef.current({ wordCount, charCount });
                        }
                    }
                }),
            ],
        });

        const view = new EditorView({
            state: startState,
            parent: editorRef.current,
        });

        viewRef.current = view;

        // Force initial stats update
        if (onStatsUpdateRef.current) {
             const text = content.trim();
             const wordCount = text ? text.split(/\s+/).length : 0;
             const charCount = text.length;
             onStatsUpdateRef.current({ wordCount, charCount });
        }

        return () => {
            view.destroy();
        };
    }, []); // Run once on mount




    // Handle external content updates (e.g. loading a file)
    useEffect(() => {
        const view = viewRef.current;
        if (view && content !== view.state.doc.toString()) {
            // Create a transaction to replace content
            view.dispatch({
                changes: { from: 0, to: view.state.doc.length, insert: content }
            });
            
             // Sync stats on load (Restored)
            if (onStatsUpdateRef.current) {
                 const text = content.trim();
                 const wordCount = text ? text.split(/\s+/).length : 0;
                 const charCount = text.length;
                 onStatsUpdateRef.current({ wordCount, charCount });
            }
        }
    }, [content]);

    return (
        <div className="w-full flex flex-col items-center">
             <div className="w-full flex items-start gap-4 mb-2">
                <textarea
                    ref={titleRef}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Untitled"
                    className="flex-1 bg-transparent border-none text-4xl font-bold text-text outline-none py-2 placeholder:text-muted placeholder:opacity-30 text-left resize-none overflow-hidden"
                    rows={1}
                    spellCheck={false}
                    style={{ minHeight: '60px' }} // Initial minimal height
                />
            </div>
            <div className="h-[1px] w-full bg-muted opacity-20 mb-8" />
            
            <div className="relative w-full max-w-3xl min-h-[500px] text-lg leading-relaxed cursor-text">
                {/* CodeMirror Container */}
                <div ref={editorRef} className="w-full h-full min-h-[60vh]" />
            </div>
        </div>
    );
};

