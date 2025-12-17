import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

const customTheme = {
    "code[class*=\"language-\"]": {
        color: "var(--text-color)",
        background: "none",
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: "inherit",
        textAlign: "left",
        whiteSpace: "pre",
        wordSpacing: "normal",
        wordBreak: "normal",
        wordWrap: "normal",
        lineHeight: "1.6",
        tabSize: 4,
        hyphens: "none"
    },
    "pre[class*=\"language-\"]": {
        color: "var(--text-color)",
        background: "none",
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: "inherit",
        textAlign: "left",
        whiteSpace: "pre",
        wordSpacing: "normal",
        wordBreak: "normal",
        wordWrap: "normal",
        lineHeight: "1.6",
        tabSize: 4,
        hyphens: "none",
        margin: 0,
        padding: 0,
        overflow: "auto",
    },
    "comment": { color: "var(--syntax-comment)" },
    "prolog": { color: "var(--syntax-comment)" },
    "doctype": { color: "var(--syntax-comment)" },
    "cdata": { color: "var(--syntax-comment)" },
    "punctuation": { color: "var(--text-muted)" }, // or inherit
    "property": { color: "var(--syntax-property)" },
    "tag": { color: "var(--syntax-keyword)" },
    "boolean": { color: "var(--syntax-number)" },
    "number": { color: "var(--syntax-number)" },
    "constant": { color: "var(--syntax-number)" },
    "symbol": { color: "var(--syntax-property)" },
    "deleted": { color: "#f8f8f2" },
    "selector": { color: "var(--syntax-keyword)" },
    "attr-name": { color: "var(--syntax-property)" },
    "string": { color: "var(--syntax-string)" },
    "char": { color: "var(--syntax-string)" },
    "builtin": { color: "var(--syntax-keyword)" }, // or function
    "inserted": { color: "#f8f8f2" },
    "operator": { color: "var(--text-color)" },
    "entity": { color: "#f8f8f2", cursor: "help" },
    "url": { color: "var(--syntax-function)" },
    ".language-css .token.string": { color: "var(--syntax-string)" },
    ".style .token.string": { color: "var(--syntax-string)" },
    "variable": { color: "var(--syntax-variable)" },
    "atrule": { color: "var(--syntax-keyword)" },
    "attr-value": { color: "var(--syntax-string)" },
    "function": { color: "var(--syntax-function)" },
    "class-name": { color: "var(--syntax-function)" },
    "keyword": { color: "var(--syntax-keyword)" },
    "regex": { color: "var(--syntax-number)" },
    "important": { color: "#f8f8f2", fontWeight: "bold" },
    "bold": { fontWeight: "bold" },
    "italic": { fontStyle: "italic" }
};

interface PreviewProps {
    title: string;
    content: string;
}

const CodeBlock = ({ node, inline, className, children, ...props }: any) => {
    const match = /language-(\w+)/.exec(className || '');
    const [copied, setCopied] = useState(false);
    const codeString = String(children).replace(/\n$/, '');

    const handleCopy = () => {
        navigator.clipboard.writeText(codeString);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!inline && match) {
        return (
            <div className="relative group my-6 rounded-lg overflow-hidden border border-[rgba(128,128,128,0.2)] bg-[var(--code-bg)]">
                <button
                    onClick={handleCopy}
                    className={`code-block-copy-btn ${copied ? 'copied' : ''}`}
                >
                    {copied ? 'Copied!' : 'Copy'}
                </button>
                <SyntaxHighlighter
                    style={customTheme as any}
                    language={match[1]}
                    PreTag="div"
                    customStyle={{
                        margin: 0,
                        padding: '1.5rem',
                        background: 'transparent', 
                        fontSize: '0.875rem',
                        lineHeight: '1.6',
                        fontFamily: '"JetBrains Mono", monospace',
                    }}
                    {...props}
                >
                    {codeString}
                </SyntaxHighlighter>
            </div>
        );
    }

    return (
        <code className="bg-[var(--code-bg)] text-[var(--text-color)] px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
            {children}
        </code>
    );
};

export const Preview: React.FC<PreviewProps> = ({ title, content }) => {
    return (
        <div className="w-full flex flex-col items-center">
            {/* Title Render */}
            <h1 className="w-full max-w-3xl text-4xl font-bold text-text mb-4 text-left leading-tight bg-transparent">
                {title || "Untitled"}
            </h1>
            
            <div className="h-[1px] w-full bg-muted opacity-20 mb-8" />

            {/* Markdown Content Render */}
            <div className="w-full max-w-3xl text-lg leading-relaxed text-text markdown-preview pb-24">
                <ReactMarkdown 
                    remarkPlugins={[remarkGfm]}
                    components={{
                        code: CodeBlock,
                        // Headings
                        h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-8 mb-4 text-[var(--text-color)]" {...props} />,
                        h2: ({node, ...props}) => <h2 className="text-2xl font-bold mt-6 mb-3 text-[var(--text-color)]" {...props} />,
                        h3: ({node, ...props}) => <h3 className="text-xl font-bold mt-4 mb-2 text-[var(--text-color)]" {...props} />,
                        p: ({node, ...props}) => <p className="mb-4 text-justify" {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-4" {...props} />,
                        ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-4" {...props} />,
                        li: ({node, ...props}) => <li className="mb-1" {...props} />,
                        blockquote: ({node, ...props}) => (
                           <blockquote className="border-l-4 border-muted pl-4 italic text-muted mb-4 opacity-80" {...props} />
                        ),
                        a: ({node, ...props}) => <a className="text-[#a3e635] underline hover:opacity-80 transition-opacity" {...props} />,
                        hr: ({node, ...props}) => <hr className="my-8 border-muted opacity-20" {...props} />,
                        table: ({node, ...props}) => (
                            <div className="w-full overflow-x-auto my-6 mb-8 rounded-lg border border-[rgba(128,128,128,0.2)]">
                                <table className="w-full border-collapse text-left text-sm" {...props} />
                            </div>
                        ),
                        thead: ({node, ...props}) => <thead className="bg-[var(--code-bg)] text-[var(--text-color)] font-semibold border-b border-[rgba(128,128,128,0.2)]" {...props} />,
                        tbody: ({node, ...props}) => <tbody className="divide-y divide-[rgba(128,128,128,0.2)]" {...props} />,
                        tr: ({node, ...props}) => <tr className="hover:bg-[rgba(128,128,128,0.05)] transition-colors" {...props} />,
                        th: ({node, ...props}) => <th className="px-4 py-3 font-semibold tracking-wider text-xs uppercase" {...props} />,
                        td: ({node, ...props}) => <td className="px-4 py-3" {...props} />,
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </div>
    );
};
