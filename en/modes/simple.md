# Simple mode

Not every piece of writing needs a workspace. Sometimes you just want to edit an email draft, write one page of meeting notes, or typeset a Markdown note into a PDF to send to someone. Simple mode is built for those moments.

## Nothing but writing

Simple mode has **no left file tree, no right backlinks panel and no Git or site panels** — only a title bar and the editor.

- Start from "New blank document" on the launcher, or "Open file" to pick a `.md`;
- `Ctrl+O` opens another file; tabs still work and up to 4 panes can be split;
- when you are done, press `Ctrl+Shift+E` to open the export preview and export PDF, Word, HTML or Markdown.

## Switch between three views at any time

Simple mode supports **WYSIWYG, Hybrid and Source** views (`Ctrl+E` cycles):

- the default **WYSIWYG** view looks like a typeset page, with a toolbar for `H1 / H2 / H3`, `B / I / S` and more;
- switch to Source to see raw markup with line numbers and a minimap;
- switching views only changes editor decorations — it never rewrites the text on disk or clears the undo stack.

## Copy for people, not for parsers

Writing often ends up outside Markdown — in chat, email or Word. When you copy selected text in WYSIWYG view you can choose the clipboard format:

1. **Markdown**: keep `**bold**`, `# headings` and other markup for Markdown-aware tools;
2. **Plain text**: strip all markup and keep clean text;
3. **Rich text (Word-compatible)**: paste into Word or rich-text editors with heading levels, list indentation, table borders, code blocks and alert blocks intact.

See [Editing, forms & tables](/en/features/editing#rich-text-copy) for details.
