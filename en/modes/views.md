# Three editor views

Talc's three views **share a single CodeMirror 6 editor instance**. This matters: many editors destroy the old editor and create a new one when switching between "source" and "preview", which loses the undo stack, jumps the cursor back to the top and stalls on large documents. Talc only swaps decoration layers, so switching is instant and **never rewrites your file**.

## How the views differ

### Source

Full control over the Markdown text:

- line numbers, syntax highlighting (hashes, quote markers, list bullets and link targets use distinct hues for easy scanning);
- a minimap to navigate long documents;
- an optional live preview pane on the right (`Ctrl+Alt+P`) — source on the left, rendered output on the right.

### Hybrid

Balances plain-text control with typeset readability:

- lines away from the cursor render bold, italics, headings, links, images and math visually, with markers hidden;
- when the cursor enters a line, its raw Markdown markers expand in place for precise editing;
- ideal for writing prose while adjusting formatting as you go.

### WYSIWYG

Hides markup completely and works like a typesetting app:

- what you see is the final layout: headings, quotes, tables, math, code blocks and alerts;
- selecting text brings up a **floating format bar** for bold/italic, headings, links and more;
- typing `/` on an empty line opens the **slash menu** for common blocks (heading, table, code block, math, quote, divider and more).

## How to switch

| Method                                                                         | Scope                         |
| ------------------------------------------------------------------------------ | ----------------------------- |
| Top-bar "View" segmented control                                               | All panes in the current mode |
| View button at the end of the tab strip (icon button with a three-option menu) | Only the current pane         |
| `Ctrl+E`                                                                       | Cycle through view modes      |

## One view per pane

Each pane remembers its own view mode. You can keep YAML front-matter in Source on the left, preview the body in WYSIWYG on the right, and open a reference page in a third pane. The limit is 4 panes per mode; `Ctrl+\` splits right, `Ctrl+Shift+\` splits down and `Ctrl+Shift+W` closes the current pane.

To compare the three views yourself, open simple mode in the [live demo](/en/demo) and click "直观 / 混合 / 源码" in the title bar.
