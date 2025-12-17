import { ViewPlugin, Decoration, EditorView, ViewUpdate, WidgetType } from "@codemirror/view";
import { RangeSetBuilder, EditorState } from "@codemirror/state";
import { syntaxTree } from "@codemirror/language";

function isLineActive(state: EditorState, lineStart: number, lineEnd: number) {
    for (const range of state.selection.ranges) {
        // If selection head (cursor) is within this line (inclusive)
        if (range.head >= lineStart && range.head <= lineEnd) return true;
    }
    return false;
}

const livePreviewPlugin = ViewPlugin.fromClass(class {
    decorations: any;

    constructor(view: EditorView) {
        this.decorations = this.computeDecorations(view);
    }

    update(update: ViewUpdate) {
        if (update.docChanged || update.viewportChanged || update.selectionSet) {
            this.decorations = this.computeDecorations(update.view);
        }
    }

    computeDecorations(view: EditorView) {
        const builder = new RangeSetBuilder<Decoration>();
        const decos: { from: number; to: number; value: Decoration }[] = [];
        
        for (const { from, to } of view.visibleRanges) {
            syntaxTree(view.state).iterate({
                from,
                to,
                enter: (node) => {
                    const line = view.state.doc.lineAt(node.from);
                    // Check if *this* line is active
                    const isActive = isLineActive(view.state, line.from, line.to);

                    if (!isActive) {
                        // Apply Heading Styles
                        if (node.name === "ATXHeading1") {
                             decos.push({ from: line.from, to: line.from, value: Decoration.line({ attributes: { class: "cm-live-heading-1" } }) });
                        }
                        if (node.name === "ATXHeading2") {
                             decos.push({ from: line.from, to: line.from, value: Decoration.line({ attributes: { class: "cm-live-heading-2" } }) });
                        }
                        if (node.name === "ATXHeading3") {
                             decos.push({ from: line.from, to: line.from, value: Decoration.line({ attributes: { class: "cm-live-heading-3" } }) });
                        }

                        // Hide Markers
                        if (["HeaderMark", "QuoteMark", "EmphasisMark", "CodeMark"].includes(node.name)) {
                            // "Replace" with empty decoration -> hidden
                            // For headers, this hides ###
                            // For bold, hides **
                            decos.push({ from: node.from, to: node.to, value: Decoration.replace({}) });
                        }
                        
                        // Handle list markers if desired? ListMark
                        // Usually lists match nicely anyway, but let's hide the * or -?
                        // Obsidian keeps the bullet but makes it pretty. 
                        // Let's leave ListMark visible for now as it *is* the bullet.
                    }
                }
            });
        }

        // Sort to ensure valid RangeSetBuilder order (Start asc, then end asc)
        decos.sort((a, b) => a.from - b.from || a.to - b.to);

        // Deduplicate line decorations? 
        // Iterate adds duplicate line decos if we aren't careful?
        // ATXHeading1 might be visited once.
        // But if we encounter multiple nodes on same line we might push multiple line decos?
        // Only one line decoration allowed per line usually? well, classes merge or last wins.
        // Let's filter slightly or just trust simple sort.
        
        let lastPos = -1;
        
        for (const d of decos) {
             // Avoid adding point decos that conflict?
             // Builder handles point vs range well if sorted.
             builder.add(d.from, d.to, d.value);
        }

        return builder.finish();
    }
}, {
    decorations: v => v.decorations
});

export { livePreviewPlugin };
