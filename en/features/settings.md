# Appearance & settings

Open Settings (`Ctrl+,`) to adjust appearance, editor behaviour, shortcuts and extensions. Everything applies instantly and is stored locally.

## Themes and colours

- **Three base themes**: Dark, Light and Sepia (warm paper, easy on the eyes for long reading). Press `Ctrl+Shift+T` to cycle through them.
- **Eight accent presets**: Sage (default), Mist, Clay, Iris, Rose, Amber, Slate and Teal, plus **custom colours** and **follow system accent**.
- Accent colour is not just for buttons: it propagates to links, selection states, blockquote rules and washes, Git line markers and graph highlights, forming one coherent palette.
- Title bar, top bar, sidebar, paper and text each have their own contrast tokens per theme, so light mode never suffers from unreadable grey text.

## Typography, size and density

- **Font size**: three presets, plus an adjustable body measure (`--measure`, how wide a line can grow — narrow for focused reading, wide for side-by-side tables or code).
- **UI density**: **Compact** and **Standard**. Standard gives panels more breathing room; Compact suits small screens or scanning hundreds of notes. Control heights are driven by tokens such as `--h-ctl`, so the layout never breaks when fonts grow.
- **Fonts**: the UI uses the system UI stack (Segoe UI Variable / Microsoft YaHei on Windows, SF Pro / PingFang SC on macOS), while code and source mode use a monospace stack (Cascadia Mono / JetBrains Mono / Consolas and friends).

## Immersive writing (`F11`)

Press `F11` to enter immersive writing (native fullscreen on desktop) when you want zero distractions:

- choose **which elements to keep** in settings: top bar, mode switcher, sidebar, status bar, format bar and exit button — minimal or informative, your call;
- to keep fullscreen layouts readable, immersive mode shows at most **two panes**;
- press `Esc` or `F11` again to return to the normal window layout.

## Customisable shortcuts

**Settings → Shortcuts** lists every command and its current binding:

- click an entry and press a new combination to rebind;
- clear a binding or restore defaults;
- conflicts with existing commands are highlighted so you never end up with dead keys.

## Language and file association

- **Interface language**: **简体中文** and **English**; menus, panels and hints update together.
- **Windows `.md` association**: register or remove the `.md` association in one click. Once registered, double-clicking a Markdown file opens a single-instance Talc window, and settings also link to the Windows default-apps page.

## Extension switches

Math (KaTeX / MathLive), diagrams (Mermaid) and canvas whiteboards can be toggled per mode. Disable them for pure prose writing to reduce rendering overhead; matching code blocks are preserved intact and never deleted.

## Background image and window texture (advanced)

The token system also supports a custom window background image with surface opacity controls (in appearance customisation): when enabled, chrome panels and the canvas layer over the wallpaper with your chosen blur and opacity. For long focused reading, the default solid paper surface remains the most comfortable choice.
