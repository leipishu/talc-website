# Math, diagrams & canvas

These three rich content blocks are **on-demand extensions**: you can toggle them independently per mode in Settings. When disabled they add no startup cost to writing.

## KaTeX math

Inline and block math are both supported:

- inline: `$E = mc^2$`;
- block: multi-line math wrapped in `$$ ... $$`.

When editing block math you can write LaTeX directly or open the **MathLive visual math panel**: pick fractions, roots, scripts, matrices and Greek letters while seeing the formula rendered close to its final look. The standard LaTeX source is written back to the `.md` file, so formulas render on GitHub, Typora or any KaTeX/MathJax tool.

```markdown
Inline math $a^2 + b^2 = c^2$ for the Pythagorean theorem.

$$
f(x) = \int_{-\infty}^{\infty} \hat{f}(\xi)\,e^{2\pi i \xi x}\,d\xi
$$
```

## Mermaid diagrams

Six common Mermaid diagram types are supported: **flowchart, sequence, class, state, Gantt and pie**.

For people who do not want to memorise Mermaid syntax there are two editors:

- **Form mode**: fill in node names, connections, start/end and task ranges; the diagram code is generated for you;
- **Source mode**: write ` ```mermaid ` blocks directly with a live rendering alongside.

The saved body remains a standard Mermaid code block that GitHub, GitLab and VitePress render natively.

```mermaid
flowchart LR
  A[Walk & observe] --> B[Note cards]
  B --> C{Formed a view?}
  C -->|Yes| D[Draft a blog post]
  C -->|No| B
```

## Whiteboard (canvas)

Talc stores a lightweight whiteboard in Markdown as a `canvas` code block — handy for article outlines, spatial sketches and flow diagrams:

- draw **rectangles, ellipses, arrows and text**;
- a visual panel lets you drag, place and adjust shapes;
- whiteboard data is serialised inside the code block, so it stays plain text, diffable and Git-manageable, and renders as crisp vector graphics in preview and export.

## Per-mode switches

- Blog mode leans towards publish-friendly defaults, notes mode enables wikilinks and extension blocks by default, and simple mode stays lean;
- the switches live in **Settings → Extensions**. Turning an extension off still shows existing code blocks safely as plain code without losing content, and turning it back on restores rendering immediately.
