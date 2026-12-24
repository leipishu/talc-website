# Notes mode

Notes mode is built for long-term accumulation: it turns a plain Markdown folder into a searchable, connected, memorable knowledge base. Every note is a plain `.md` file that you can open in any other tool at any time.

## Left and right panels

- **Left panel**: file tree, global search and replace, hierarchical tags, bookmarks and recent notes, plus the trash entry.
- **Right panel**: four views for the current note — backlinks, outgoing links, outline and properties — answering who links here, what this links to, how it is structured and what its metadata says.
- **Command palette and quick switcher**: `Ctrl+K` / `Ctrl+P` opens the command palette, `Ctrl+O` fuzzy-finds notes by name, and `Ctrl+Alt+R` picks a random note (skipping archive folders).

## Wikilinks, aliases and embeds

Familiar Obsidian-style connections are supported:

- `[[Note]]` or `[[Folder/Note]]` creates a wikilink; `aliases` declared in front-matter also resolve;
- `[[Note#Heading]]` links to a specific section;
- `[[Note#^block-id]]` links to a paragraph block marked `^block-id`;
- `![[Note]]`, `![[Note#Heading]]`, `![[Note#^block-id]]` **embed** the whole target note or part of it inline; embedding another section of the same note with `![[#Heading]]` does not loop;
- `@` mentions quickly reference people, entries or notes in the body.

Renaming a note inside Talc updates incoming links across the vault so the network does not silently break.

## Search operators

Global search (`Ctrl+Shift+F`) combines conditions and supports replace-all:

| Operator         | Example            | Meaning                            |
| ---------------- | ------------------ | ---------------------------------- |
| `tag:`           | `tag:#项目`        | Filter by tag                      |
| `path:`          | `path:日记/`       | Filter by path prefix              |
| `file:`          | `file:2026`        | Filter by file name                |
| `section:`       | `section:小结`     | Search within a section            |
| `line:`          | `line:42`          | Jump to a line                     |
| `task:`          | `task:todo`        | Only open tasks (also `task:done`) |
| `"exact phrase"` | `"十五分钟生活圈"` | Match a full phrase                |
| `-` prefix       | `-path:归档/`      | Exclude matches                    |

## Advanced notes

### Relationship graph

Press `Ctrl+Alt+G` or click the graph icon in the left rail:

- the **global graph** shows the whole vault; the **local graph** shows neighbours of the current note;
- filter by title keywords and tags, and toggle **orphans** (notes with no links) and **unresolved links** (wikilinks pointing at notes that do not exist yet — often your next writing ideas);
- force-directed layout runs in a Web Worker so editing never stutters; zoom with the wheel, pan by dragging, drag nodes to pin them and double-click to focus.

### Daily notes and templates

- **Today's daily note**: `Ctrl+Alt+D` opens today's note (switch to yesterday / tomorrow as needed). Daily folder, file name format and default template are configurable.
- **Template variables**: <code v-pre>{{title}}</code>, <code v-pre>{{date}}</code>, <code v-pre>{{time}}</code> and <code v-pre>{{date:FORMAT}}</code> (e.g. <code v-pre>{{date:YYYY-MM-DD}}</code>).
- **Built-in presets**: blank note, meeting notes, reading notes and weekly plan. Templates are plain Markdown files — edit the template file to change its format.

### Version history (snapshots)

Before each save, Talc keeps the previous version under `.talc/snapshots`:

- at most **20 snapshots** per file, kept for **7 days**, with a minimum **15 second** interval between snapshots;
- pick any snapshot in the history panel to preview it; restoring writes it back into the editor buffer rather than saving straight to disk, so you can review before pressing `Ctrl+S`.

### Trash

Deleting a file or folder moves it to the workspace's `.talc/trash` directory instead of erasing it immediately:

- preview deleted entries in the trash panel;
- restore to the original location, delete a single entry permanently, or empty the trash.

### Read-only Obsidian compatibility

When opening a folder with `.obsidian`, Talc reads daily-note, template and attachment paths read-only. Your Obsidian plugins, appearance and hotkey files are never modified. See [FAQ](/en/guide/faq#can-i-open-my-obsidian-vault).

## Try it in the live demo

[Live demo](/en/demo) notes mode ships with 32 interlinked notes about urban research, cognitive methods and writing craft: MOCs, book notes, four templates, several daily notes, a whiteboard, Mermaid diagrams, formulas and SVG attachments, plus an intentionally unresolved link and an archive folder for testing graph filters.
