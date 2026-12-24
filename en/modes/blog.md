# Blog mode

Blog mode is a workbench for people who keep their blog repository in Git. It is not a CMS wrapped around a text box: it stands directly on your static site repository, leaving repository structure, front-matter conventions and build commands unchanged while removing the need to jump between a terminal and an editor for writing, link checks, diffs and previews.

## Supported site frameworks

When you open a folder, Talc detects six static site frameworks:

- **Hugo** (`hugo.toml` / `config.toml`)
- **Hexo** (`_config.yml`)
- **VitePress** (`.vitepress/config.ts` etc.)
- **VuePress** (`.vuepress/config.*`)
- **Docusaurus** (`docusaurus.config.*`)
- **Astro** (`astro.config.*`)

Otherwise Talc infers a plain content folder from the Markdown directory layout. "New blog" on the launcher can also generate a minimal runnable skeleton.

## Article library and search

The left **Articles** panel groups repository content into four categories: **Drafts, Published, Pages and Repository files** (`_index.md`, section pages or auxiliary files).

The search box searches body text and also supports front-matter filters:

| Query        | Meaning                                 |
| ------------ | --------------------------------------- |
| `date:2026`  | Articles dated in 2026                  |
| `draft:true` | Drafts only                             |
| `kind:page`  | Standalone pages only                   |
| `-tag:旅行`  | Exclude articles matching a tag or term |

Keywords and filters can be combined, e.g. `步行 draft:true date:2026`.

## Views and preview

- In **Source** view you can open the live Markdown preview pane on the right (`Ctrl+Alt+P` toggles it): write markup on the left, see typeset output on the right.
- In **Hybrid** view, headings, bold, links, images and math are rendered inline while the line under the cursor reveals its markup.
- The top-bar **View** segmented control or the per-pane view button switches views; every pane is independent. See [Three editor views](/en/modes/views).

## Cover workbench

Cover images for blog posts tend to get messy: where does the file go, is the field `cover` or `image`, should unused covers be removed? The cover workbench brings this into one panel:

- browse articles grouped by **covered / uncovered**, with thumbnails and the current field value;
- assign a cover to one or many articles, remove in bulk, import images, resize and crop, track old-cover cleanup and undo;
- configure the cover field name, default cover folder and remote image policy (reference or download locally).

To see it in action, open the cover panel in [Live demo](/en/demo) blog mode, which comes with covered and uncovered sample articles and four illustration covers.

## Preflight checks

Clicking **Preflight check** runs a static check on the current article:

1. **Missing images**: referenced images that do not exist in the repository;
2. **Broken links**: relative links pointing at missing local files or anchors;
3. **Unclosed code fences**: an odd number of ``` fences that would swallow the rest of the article;
4. **Missing front-matter or required fields**: for example a missing title or invalid draft flag;
5. **Leftover TODO markers**: `TODO`-style notes still in the body.

Each finding carries a line number and jumps there when clicked. Clean articles show a pass state; the draft "巷弄里的记忆地图" is a good example of finding issues ([try it in the demo](/en/demo)).

## Read next

- [Site console & preflight checks](/en/features/site): config forms, data tables, theme market and dev server.
- [Git version control](/en/features/git): branches, diffs and commits while writing.
