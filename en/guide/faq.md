# FAQ

## What is the difference between the live demo and the desktop app?

The live demo runs the **same SolidJS interface components**, with the Rust file system, Git and process APIs replaced by an in-memory implementation in the browser:

- What it can do: write text, switch views, edit front-matter, explore wikilinks and backlinks, open the graph, inspect Git diffs, commit, browse site config, run preflight checks, preview paginated exports, and download HTML / Markdown to your computer.
- What it cannot do: write files on your computer, access your private repositories, spawn real Hugo processes or print native PDF files. Those belong to the desktop app.

All demo changes live only in the current browser tab's memory; closing or refreshing restores the initial state.

## Is my data stored in the cloud? Do I need an account?

No. Talc has no accounts, no cloud sync and no real-time collaboration. It only reads and writes plain `.md` files in your local folders and never uploads content to any server.

If you want to sync across devices, hand the folder to Git, Syncthing, OneDrive or any tool you already trust — because the files are plain text, Talc does not need to know about your sync tool.

## Can I open my Obsidian vault?

Yes. Pick your vault folder as a notes vault; an Obsidian vault is just a folder of Markdown files.

If the folder contains `.obsidian`, Talc reads the daily-note path, template folder and attachment settings **read-only**, so daily notes, templates and attachment placement follow your habits. Talc never writes to `.obsidian` and never reads plugin-specific private formats.

## What happens to old links when I rename a note?

When you rename a note through Talc in notes mode, it automatically updates `[[wikilinks]]` pointing at it (updating links is optional) and reports how many places changed. If you rename files in an external file manager, rebuild the index in Talc and update stale links with global search.

## Which Markdown syntax is supported?

- Standard CommonMark and GFM: headings, lists, task lists, tables, blockquotes, footnotes, fenced code blocks, strikethrough, links and images;
- Front-matter: YAML / TOML edited through a form;
- Writing extensions: five GitHub alert types (Note / Tip / Important / Warning / Caution), VitePress containers (`::: tip` etc.), `[[wikilinks]]`, `![[embeds]]` (whole note, `#heading` section, `^block`), and `@` mentions;
- Extension blocks: KaTeX math, Mermaid diagrams and `canvas` whiteboards. These are toggled per mode and load on demand.

## Which export formats are available?

**Markdown, HTML, Word (DOCX) and PDF**, plus **XLSX** for tables. Word and PDF support paper size, margins, page numbers, table of contents, scale, line height, image width and code highlighting. PDF is produced through the Chromium browser already on your system (Edge or Chrome), so no extra 300 MB runtime is needed. See [Export](/en/features/export).

## Why is there no installer download on GitHub yet?

The project is still a working prototype; the UI and internal formats are still evolving, so no prebuilt installers have been published. Try the [live demo](/en/demo) or run the desktop app from source following the [Quick start](/en/guide/). The Download page will list official installers once they are ready.

## What license does Talc use?

Talc is dual-licensed under **MIT OR Apache-2.0** — pick either one to use, modify and distribute.
