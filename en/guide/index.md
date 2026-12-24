# Quick start

Talc is a desktop workbench that edits local Markdown files directly. It fits people who keep their blog in Git as well as people who maintain a long-lived wikilink knowledge base. This page gets you running and explains the boundary between the browser demo and the desktop app.

## How to get Talc today

Talc is currently a **working prototype** and has not published official installers on GitHub Releases yet. There are two ways to use it:

1. **Try the live demo (fastest, zero install)**: open [Live demo](/en/demo) and use the real Talc interface in your browser, preloaded with a blog repository, a 32-note linked vault and a single-file sample.
2. **Run the desktop app from source (full capability)**: real disk I/O, system Git, Hugo dev servers and PDF / Word export require the desktop shell. The repository lives at [leipishu/Talc](https://github.com/leipishu/Talc).

## Desktop requirements

| Dependency                | Version                                       | Notes                                                                |
| ------------------------- | --------------------------------------------- | -------------------------------------------------------------------- |
| Node.js                   | ≥ 20                                          | Used for front-end builds and site dev servers                       |
| pnpm                      | 12 (matches `packageManager`, e.g. `12.23.0`) | Package manager                                                      |
| Rust                      | ≥ 1.92                                        | Powers the 12 backend crates                                         |
| WebView2 & MSVC toolchain | Latest stable                                 | Required by Tauri 2 on Windows; Windows 10/11 usually ships WebView2 |

## Run the desktop app from source

```bash
git clone https://github.com/leipishu/Talc.git
cd Talc
pnpm install
pnpm tauri dev
```

Useful commands:

```bash
pnpm dev          # browser UI dev environment only, http://localhost:5183
pnpm tauri dev    # desktop app (real files, Git, site console and export)
pnpm tauri build  # build installers (MSI, NSIS and HTML wizard)
pnpm check        # types, lint, format, IPC, line budgets, error codes, styles and i18n
```

## Windows installation notes for future installers

Once official installers are published, installing on Windows is straightforward:

1. Double-click the `.exe` installer and choose an install location (C: by default, or another drive).
2. Follow the wizard to confirm the location and `.md` file association, then check "Run Talc" to finish.

> **Windows says "Unknown publisher / Windows protected your PC", or antivirus software blocks it?**
>
> The project does not currently buy a code-signing certificate, so unsigned installers are labelled "Unknown publisher" by SmartScreen and may be flagged by heuristic antivirus rules. Click "More info" → "Run anyway", or add an exception in your antivirus software. You can always audit the open-source code and build it yourself.

## What to click first

- **Launcher**: the app opens on a launcher with recent workspaces, pinned favourites, a calendar, a clock and quick actions. To jump straight in, use the sample workspace buttons (Blog / Notes / Simple) in the quick area; they open the built-in samples in the desktop app, and in browser mode they switch to the matching demo.
- **Three modes**: switch between **Blog / Notes / Simple** from the top-left title bar. Each mode owns its own tabs, pane layout, tool panels and shortcuts.
- **Back to the launcher**: press `Ctrl+Shift+H`.

## Desktop app vs. live demo

| Capability                                         | Desktop app (Tauri)                  | Browser live demo                                |
| -------------------------------------------------- | ------------------------------------ | ------------------------------------------------ |
| Editing and three views                            | ✅                                   | ✅ (in-memory file system)                       |
| Wikilinks, search, graph, snapshots, trash         | ✅ (local index)                     | ✅ (front-end demo index + in-memory snapshots)  |
| Git changes, diffs, commits, commit graph          | ✅ (real repositories)               | ✅ (in-memory simulated repository, interactive) |
| Site config, data tables, themes, preflight checks | ✅                                   | ✅ (against the built-in Hugo sample)            |
| Site dev server                                    | Spawns real Hugo / Node processes    | Simulated logs and in-app preview                |
| Export Markdown / HTML / Word / PDF                | All supported                        | Markdown and HTML download; preview available    |
| Writes files on your computer                      | Yes (inside the repository you open) | Never                                            |
