
import html2pdf from 'html2pdf.js';
import { marked } from 'marked';

export const exportToPdf = async (title: string, content: string) => {
    // 1. Convert Markdown to HTML
    const htmlContent = await marked(content);
    
    // 2. Create a temporary container
    const element = document.createElement('div');
    element.innerHTML = `
        <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; line-height: 1.6;">
            <h1 style="border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-bottom: 30px;">${title}</h1>
            <div class="markdown-body">
                ${htmlContent}
            </div>
            <style>
                /* Typography & Spacing */
                .markdown-body h1 { font-size: 2em; margin-bottom: 0.5em; }
                .markdown-body h2 { font-size: 1.5em; margin-bottom: 0.5em; margin-top: 1.5em; }
                .markdown-body h3 { font-size: 1.25em; margin-bottom: 0.5em; margin-top: 1.25em; }
                .markdown-body p { margin-bottom: 1em; }
                .markdown-body pre { background: #f1f5f9; padding: 15px; border-radius: 5px; overflow-x: auto; margin-bottom: 1em; }
                .markdown-body code { background: #f1f5f9; padding: 2px 4px; border-radius: 4px; font-family: monospace; }
                .markdown-body blockquote { border-left: 4px solid #cbd5e1; padding-left: 15px; color: #64748b; margin: 0 0 1em 0; }
                .markdown-body ul, .markdown-body ol { margin-left: 20px; margin-bottom: 1em; }
                .markdown-body li { margin-bottom: 0.25em; }
                img { max-width: 100%; border-radius: 5px; }
            </style>
        </div>
    `;

    // 3. Configure html2pdf options (Balanced for Resolution vs Stability)
    const opt = {
        margin:       10,
        filename:     `${title.replace(/\s+/g, '_')}.pdf`,
        image:        { type: 'jpeg' as const, quality: 1 },
        html2canvas:  { scale: 1.5, useCORS: true, letterRendering: true }, 
        jsPDF:        { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
    };

    // 4. Generate PDF
    try {
        await html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error("PDF Export Error:", error);
        alert("Failed to export PDF.");
    }
};
