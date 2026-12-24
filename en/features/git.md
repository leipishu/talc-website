# Git version control

If your blog or knowledge base lives in a Git repository, the most flow-breaking moment is finishing three paragraphs and having to switch to another Git client or type commands in a terminal just to commit. Talc builds the Git operations daily writing needs into the left tool panel.

## Changes panel

The **Changes** area splits uncommitted work into **Staged** and **Unstaged** groups:

- **stage, unstage or discard** single files or whole groups (destructive actions ask first);
- click any file to expand or open a **diff view** with **side-by-side** and **unified** layouts, line-level add/remove colors and +/- counts;
- the commit box accepts a hand-written message or an assisted draft, with **Commit** and **Commit & Push**.

## History, branches and merges

- **Commit history**: browse commits with author, date, message and per-file diffs; the list includes a lane-style **commit graph** showing branches and merges.
- **Branches**: view local and remote branches, create and switch branches, fetch remote updates, or merge a branch into the current one.
- **Stash**: temporarily stash unfinished work and restore it later.
- **Merge conflicts**: conflicted files are clearly marked; choose **keep ours**, **keep theirs** or **abort the merge** to return to the pre-merge state instead of being stuck halfway.

## Inline line-level baseline

One worry with blogs is "which lines changed in this already-published article?" Talc shows **add/modify markers relative to the Git baseline** next to the editor gutter:

- added lines show a green bar, modified lines a softer bar (matching your theme's diff palette);
- edit two paragraphs in an old article and both the sidebar and the editor tell you what changed without scanning the whole file.

## Under the hood

To balance responsiveness with Git compatibility, reads and writes deliberately take two paths:

- **reads go through libgit2 (the `talc-git` crate)**: status, branches, history and diffs are read locally and cached per `.git/HEAD` state, so switching tabs or viewing changes is near-instant;
- **writes and network operations use the system `git` CLI**: commit, push, pull and merge call the real `git` on your machine, so your credential manager, SSH keys, GPG signing and `.gitconfig` behave exactly like the command line.

Demo note: in the [live demo](/en/demo), the Git backend is an in-memory simulation — status toggles, diffs, commits, branches and the commit graph are all interactive, but no real repository is touched and no network push happens.
