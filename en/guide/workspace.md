# Workspaces & modes

Talc's interface is organised around modes. Once you understand mode isolation and the pane tree, it is clear why switching around never mixes up drafts or overwrites layouts.

## Each mode is independent

Every `ModeId` owns its own session (`ModeSession`):

- its own **tab set** and active tab;
- its own **pane layout tree** (up to 4 panes, split horizontally or vertically between leaf nodes);
- its own **tool panels** (article library / Git / site in blog mode, file tree / search / tags in notes mode, no sidebar at all in simple mode);
- its own **buffers, cursor positions and undo stack**.

Switch from blog to notes and back, and the article you left half-written and its undo history are still exactly where you left them. Drag tabs to other panes to split, or reorder them within a tab strip; each pane independently picks **Source / Hybrid / WYSIWYG** view.

## Launcher: the home of workspaces

Press `Ctrl+Shift+H` or use the brand menu to return to the launcher.

- **Recent and pinned**: recently opened workspaces sorted by time; pin frequently used projects.
- **Card workbench**: the launcher is built from cards — continue writing, new, open, favourites, calendar, clock and more. Cards can be dragged into a layout of your choice, or switched to a calmer minimal layout.
- **Sample workspaces**: the quick area offers Blog / Notes / Simple sample buttons that open the matching in-memory demo workspace without touching files on disk.

## Opening files and folders

- **Open a notes vault (folder)**: pick any Markdown directory as a notes vault. Talc only expects plain `.md` files and imposes no folder structure.
- **Open a blog repository**: pick a directory containing `hugo.toml`, `_config.yml`, `.vitepress/config.*`, `astro.config.*` and similar markers; Talc detects the site framework and content folders automatically. Plain Markdown folders are inferred from directory structure.
- **Open from Explorer**: after registering the `.md` association on Windows, double-clicking a Markdown file opens it in a single-instance Talc window instead of spawning another app window every time.
- **New file and blank document**: `Ctrl+N` creates one in the current mode; "New blank document" on the launcher opens simple mode.

## When another program modifies a file

The desktop app watches files with a 300 ms debounce. If you edit an article in Talc while another editor or `git checkout` changes the same file:

- Talc never silently overwrites your buffer;
- it prompts you to **compare the diff**, **load the disk version**, or **keep your local edits** and keep writing.

## Where data lives

- Body text, front-matter and image attachments: plain files in your folder.
- Snapshots: stored under `.talc/snapshots` in the workspace, outside your content folders.
- Trash: deleted files move to `.talc/trash` in the workspace first and can be restored or purged at any time.
- UI settings and shortcuts: stored in the app's local settings. If notes mode detects an `.obsidian` folder it reads daily-note, template and attachment settings **read-only** and never modifies your Obsidian configuration.
