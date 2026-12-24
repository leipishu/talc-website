# Export

Need a WeChat preview of a blog post, a PDF report to send to a colleague, or an Excel sheet from a Markdown table? All of it happens in the export dialog opened with `Ctrl+Shift+E`.

## Supported formats

| Format          | Notes                                                                                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Markdown**    | The `.md` text as-is or tidied, handy for colleagues who do not read source files                                                                        |
| **HTML**        | A complete standalone page with optional built-in themes; body images can be **embedded (Base64)** into a single HTML file so nothing breaks when shared |
| **Word (DOCX)** | Headings, lists, tables, code blocks and alerts converted into an editable Word document                                                                 |
| **PDF**         | Printed through the Chromium engine already on your system (Edge or Chrome), so pagination is what you see                                               |
| **XLSX**        | Tables in a document can be exported separately as an Excel workbook                                                                                     |

::: info How PDF export works
PDF export uses the Edge / Chrome print pipeline already on your system and needs no extra large runtime. If no usable browser is detected, make sure either Edge or Chrome is installed.
:::

## Export preview

The left side of the dialog is the **finished preview**:

- HTML / PDF and similar formats render into real page-sized paper previews; change font size or line height and the page count updates immediately;
- formulas (KaTeX), Mermaid diagrams, code highlighting, images and tables render in their final style instead of placeholder text;
- switching themes or paper settings regenerates the preview automatically.

## Layout options (Word and PDF)

The right options panel offers common print parameters:

- **Paper size and orientation**: A4, Letter and more;
- **Margins**: adjust spacing on all four sides;
- **Page numbers and table of contents**: toggle page numbers and a TOC generated from headings;
- **Scale and line height**: overall font scale and body line spacing (`lineHeight`);
- **Maximum image width**: keep oversized images inside the margins;
- **Code highlighting**: toggle syntax colors for code blocks.

## Output location and default file name

- On desktop, exported files are saved **next to the source file** by default; the name defaults to the article title or file name and can be changed in the save dialog.
- In the [live demo](/en/demo), HTML and Markdown exports trigger real browser downloads; complex binary Word/PDF generation relies on the desktop Rust converter, while the demo still offers previews and the formats the browser can produce.

## When copying beats exporting

If you just want to paste a passage into Word or an email, skip the file: select the text in WYSIWYG view and copy as **Word-compatible rich text** to keep formatting. See [Editing, forms & tables](/en/features/editing#rich-text-copy).
