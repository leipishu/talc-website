# Editing, forms & tables

Talc's day-to-day writing experience has a clear goal: keep all the plain-text freedom Markdown offers, while handing the tedious "get the syntax right" work to the interface.

## Views and formatting entry points

- In **WYSIWYG** view, selecting text shows a floating format bar; the top bar also has formatting buttons (`H1`, `H2`, `H3`, `B`, `I`, `S`), and typing `/` at the start of a line opens the slash menu for blocks.
- In **Hybrid** view, markup appears only on the line under the cursor; other lines stay typeset.
- In **Source** view you get line numbers, Markdown syntax highlighting and a minimap.
- Shortcuts are listed in [Keyboard shortcuts](/en/guide/keyboard#in-editor-formatting-shortcuts).

## Front-matter forms

The front-matter block (YAML or TOML) at the top of each article becomes an **editable form**:

- booleans render as switches, dates as date pickers, tag/category lists can add and remove entries, and plain fields use text inputs;
- saving writes back **only the fields you changed**: comments, key order, quoting style and blank lines in the original file are preserved, so your `hugo.toml`-style front-matter is never reformatted.

## Tables and XLSX

Typing `|---|` tables by hand is painful. In Talc a table is an interactive grid:

- click a cell to type; `Tab` and arrow keys move between cells;
- toolbar buttons insert rows above/below, insert columns left/right, delete rows or columns, and set column alignment (left / center / right);
- a table can also be **exported separately as `.xlsx`** to share with Excel users (document export covers Markdown, HTML, Word and PDF — see [Export](/en/features/export)).

## Alerts and containers

Both popular alert syntaxes are supported with styled rendering:

- **GitHub alerts**: start a blockquote with `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]` or `> [!CAUTION]`;
- **VitePress containers**: `::: tip Title` … `:::` with `tip`, `warning`, `info`, `danger` and other common types.

## Task lists, footnotes and mentions

- Task lists `- [ ]` / `- [x]` toggle by clicking the checkbox in WYSIWYG view, and search filters open items with `task:todo`;
- footnotes `[^1]` link between the body and definitions at the end;
- inline code, inline math `$x$`, code blocks and syntax highlighting share consistent radii and monospace tokens.

## Images and attachments

- **Insert images** from the menu or **paste** a screenshot from the clipboard;
- **auto-copy to the attachment folder**: images are copied into your configured attachment directory (blog defaults to `static/images` or the site's recommended folder; notes folders are configurable) and a relative reference is written into the body, so you never end up with a bare `C:\Users\...` path only your machine can open;
- **reference management**: deleting an image reference in the body lets you delete the reference, move the file to trash or keep it; the cover workbench also offers resizing and cropping (see [Blog mode](/en/modes/blog#cover-workbench)).

## Rich-text copy

Finished writing often has to go somewhere that is not Markdown. Copying from WYSIWYG view writes multiple clipboard formats and lets you choose plain text, Markdown or Word-compatible rich text:

- pasting into Word, Feishu docs, WeChat editors or email keeps heading levels, bold/italic, ordered and unordered lists, tables, code blocks and alerts;
- pasting into code or commit message fields degrades cleanly to plain text or Markdown source.

## External changes and unsaved prompts

When a file is changed on disk by another program, Talc prompts you to compare the diff and decide which side to keep (see [Workspaces & modes](/en/guide/workspace#when-another-program-modifies-a-file)). Unsaved tabs show a clear marker in the tab strip, and closing with `Ctrl+W` asks first when there are unsaved changes.
