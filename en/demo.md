---
layout: talc-wide
title: Live demo
description: Open a real Talc workspace right in your browser and explore the blog, notes and simple modes without installing anything.
---

<DemoEmbed height="min(80vh, 820px)" />

::: info Browser demo vs. desktop app
The browser demo runs the real interface against an in-memory file system and sample data: you can edit files, stage Git changes, commit, restore snapshots and recover trashed notes — but a refresh resets everything. Real disk access, system Git network operations and native window features are available in the desktop app (see [Quick start](/en/guide/)).
:::

## Suggested walkthrough

### Blog mode: from draft to publish

1. **Article library & source preview**: the left "Articles" panel groups drafts, published posts, pages and repository files. Switch the view between source, hybrid and WYSIWYG from the top bar.
2. **Run a preflight check**: open the draft "巷弄里的记忆地图" (`lane-memory-draft.md`) and run the preflight check to see real missing-image, broken-link and `TODO` findings; click a finding to jump to its line.
3. **Explore the site console**: open the Site panel to browse config forms (with risk notes), the `data/authors.yml` data table and themes. Start the simulated dev server and open Preview to see the built-in sample site.
4. **Inspect Git diffs and graph**: switch to the Git panel, open a changed file for a side-by-side diff and open the Graph tab to see the main and feature branch lanes merge. Stage a file, write a commit message and commit — history updates for real.
5. **Browse the cover workbench**: open an article and click "查看封面" to enter the cover workbench with covered / uncovered groups, candidate images, site URLs and a detail pane. Try assigning a cover to an article without one.
6. **Export the current article**: press `Ctrl+Shift+E`, adjust paper or line height, check the paginated preview and export HTML or Markdown (the browser downloads a real file).

### Notes mode: from wikilinks to the graph

1. **Follow wikilinks**: "十五分钟生活圈" opens by default. Click wikilinks in the body (such as `[[城市/街道界面]]`) and watch the backlinks panel update.
2. **Embeds and math**: go back to "首页" or open an embed note to see full-note embeds, section embeds and KaTeX formulas.
3. **Graph filters**: press `Ctrl+Alt+G` to open the global graph and toggle "orphans" and "unresolved links" in the filter panel — you will find the intentionally unresolved `城市/夜间灯光数据` node.
4. **Operator search**: press `Ctrl+Shift+F` and try `tag:#城市/观察`, `task:todo` or `"十五分钟" -path:日记/`.
5. **Snapshots and trash**: right-click a tab to open version history and preview an automatic snapshot; switch the left file tree to Trash and restore a pre-seeded deleted note.

### Simple mode: lightweight writing and typesetting

1. **Three views**: click "直观 / 混合 / 源码" in the title bar and compare the same article across views. The file is never rewritten.
2. **Formatting and slash menu**: select text in WYSIWYG view for the floating format bar, or type `/` at the start of a line for the block menu.
3. **Export preview**: press `Ctrl+Shift+E` to preview the typeset output.

## Keyboard notes in the browser

- `Ctrl+S` is intercepted by the browser ("Save page"); edits in the demo stay in the in-memory buffer automatically.
- `Ctrl+K` may focus the address bar in some browsers; use the search icon or `Ctrl+P` (command palette in notes mode) instead.
- To try immersive writing, focus the iframe and press `F11` (some browsers take over fullscreen themselves — that is expected).
