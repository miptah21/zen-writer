import { ViewPlugin, Decoration, EditorView, WidgetType, ViewUpdate } from "@codemirror/view";
import { RangeSetBuilder } from "@codemirror/state";
import { syntaxTree } from "@codemirror/language";

class CopyButtonWidget extends WidgetType {
  constructor(readonly code: string) {
    super();
  }

  eq(other: CopyButtonWidget) {
    return other.code === this.code;
  }

  toDOM() {
    const container = document.createElement("div");
    container.className = "code-block-header"; // Container for positioning
    
    const button = document.createElement("button");
    button.className = "code-block-copy-btn";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code");
    
    button.onclick = (e) => {
        e.preventDefault();
        navigator.clipboard.writeText(this.code).then(() => {
            button.textContent = "Copied!";
            button.classList.add("copied");
            setTimeout(() => {
                button.textContent = "Copy";
                button.classList.remove("copied");
            }, 2000);
        });
    };
    
    container.appendChild(button);
    return container; 
    // Using a container allows us to potentially add language labels later or style easier
    // But for now it just holds the button.
  }

  ignoreEvent() {
    return true;
  }
}

function codeBlockDeco(view: EditorView) {
  const builder = new RangeSetBuilder<Decoration>();
  const decos: { from: number; to: number; value: Decoration }[] = [];
  
  for (const { from, to } of view.visibleRanges) {
    syntaxTree(view.state).iterate({
      from,
      to,
      enter: (node) => {
        if (node.name === "FencedCode") {
             const blockText = view.state.doc.sliceString(node.from, node.to);
             const lines = blockText.split('\n');
             const content = lines.length > 2 ? lines.slice(1, -1).join('\n') : blockText;
             
             // 1. Copy Widget (Header)
             // We place it at the start of the block.
             // Note: using side: -1 or 1 depending on where we want it relative to other content.
             const widgetDeco = Decoration.widget({
                widget: new CopyButtonWidget(content),
                side: 0, 
                block: false 
            });
            decos.push({ from: node.from, to: node.from, value: widgetDeco });

            // 2. Line Decorations (Background)
            const startLine = view.state.doc.lineAt(node.from);
            const endLine = view.state.doc.lineAt(node.to);

            for (let i = startLine.number; i <= endLine.number; i++) {
                const lineInfo = view.state.doc.line(i);
                const lineDeco = Decoration.line({
                    attributes: { class: "cm-codeblock-line" }
                });
                decos.push({ from: lineInfo.from, to: lineInfo.from, value: lineDeco });
            }
        }
      },
    });
  }

  // Sort decorations by 'from' position to ensure RangeSetBuilder accepts them
  // Sort decorations by position and then by startSide to satisfy RangeSetBuilder
  decos.sort((a, b) => {
      if (a.from !== b.from) return a.from - b.from;
      return a.value.startSide - b.value.startSide;
  });

  for (const d of decos) {
      // RangeSetBuilder doesn't allow overlapping ranges for some things, but these are point decos or line decos?
      // decoration.line is point deco (length 0).
      // decoration.widget is point deco.
      // So simple adding in order is fine.
      builder.add(d.from, d.to, d.value);
  }

  return builder.finish();
}

export const codeBlockPlugin = ViewPlugin.fromClass(
  class {
    decorations: any;

    constructor(view: EditorView) {
      this.decorations = codeBlockDeco(view);
    }

    update(update: ViewUpdate) {
      if (update.docChanged || update.viewportChanged) {
        this.decorations = codeBlockDeco(update.view);
      }
    }
  },
  {
    decorations: (v) => v.decorations,
  }
);
