# Site console & preflight checks

When you open a static site repository in blog mode, a **Site** entry appears in the left tool panel. It gathers repository-wide operations into six tabs so you **never have to leave the editor** to edit TOML, read docs or type terminal commands.

## 1. Config forms

Common fields in `hugo.toml` and similar config files become forms with explanations:

- every field carries a description, current value example, docs link and a **risk level** (distinguishing safe day-to-day options from ones that can affect the whole site);
- saving rewrites the exact TOML key while preserving existing structure and comments;
- site title, `baseURL`, pagination, theme name, default author, summary length and more are all editable from the form.

## 2. Config files and data tables

- **Config files**: list site config files (such as `hugo.toml`) and view or edit them in a code view with schema-aware hints and tolerant parse diagnostics.
- **Data tables**: static sites often keep authors, taxonomies, navigation and social links in YAML / TOML / JSON files under `data/`. The data editor edits `data/authors.yml`, `data/tags.yml` and friends by entry and field, no manual indentation required.

## 3. Theme management

- View installed themes and the active one; **switch, update or delete themes**;
- confirm theme directory and parameter changes in config or preview before switching.

## 4. GitHub theme market

Finding a new theme should not require browsing a website and downloading a zip:

- fetch popular Hugo themes from the theme source, sorted by **GitHub stars**, with license, summary and preview info;
- installing runs `git clone` into the site's `themes/` directory with a live progress bar that can be **cancelled** at any time;
- installed themes appear in the theme list ready to switch. The market and clone require network access and an installed `git`.

## 5. Dev server and preview

The **Dev server** tab runs local preview in one place:

- see the command for the current site type (e.g. `hugo server -D` or `npm run dev`) and whether required tools are installed (e.g. Hugo extended);
- **install dependencies, start and stop** the server with one click;
- watch the live log stream; background jobs show progress and can be cancelled;
- once running, click **Preview** to view the rendered site inside the app or open it in an external browser. A preview proxy and frame-block detection avoid blank previews caused by X-Frame-Options.

## 6. Site checks

**Site checks** (repository-level static analysis) catch configuration inconsistencies before building:

- **directory or section conflicts** between articles and `_index.md` sections;
- **undeclared authors / tags / taxonomies** referenced in front-matter but missing from `data/authors.yml` or `data/tags.yml`;
- **unknown schema fields** not covered by recognition rules;
- **dead sidebar links** whose target pages do not exist.

These rarely produce syntax errors but silently drop content once deployed. The sample repository deliberately keeps a few warning samples so you can inspect the level-tagged result list in the Site console's Check tab in the [live demo](/en/demo).

## Preflight checks (per article)

Site checks inspect the repository; **preflight checks** inspect the current article itself: missing images, broken links, unclosed code fences, missing front-matter or required fields, and leftover `TODO` markers. Together they make sure everything you publish holds up.
