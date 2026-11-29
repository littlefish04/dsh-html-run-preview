# dsh-html-run-preview

A DeepSeek Harness (DSH) Web UI plugin that adds a **Run** (`运行`) button to HTML (`html` / `htm`) code blocks in Chat—aligned in the same header row as the Copy button—and previews the rendered HTML live in the right sidebar.

## Features

- Adds a **Run** (`运行`) button to the top-right action bar of `html` and `htm` fenced code blocks in Chat, right beside the Wrap and Copy buttons.
- Opens a dedicated **HTML Preview** (`HTML 预览`) tab in the right sidebar on click and immediately renders the HTML in a sandboxed `iframe` (`sandbox="allow-scripts allow-forms allow-modals"`, isolated without `allow-same-origin`).
- Updates live (debounced) if clicked while an HTML block is still streaming, and flushes immediately when streaming completes.
- Includes quick toolbar controls inside the preview tab: Desktop / Mobile (`375px`) viewport toggle, Copy HTML, Download `.html`, and Re-run.
- Adapts automatically to DSH light/dark themes and English / Chinese (`en` / `zh`) locales.

## Installation

### From npm

```sh
dsh plugin --profile <your-profile> add dsh-html-run-preview
```

Or install directly inside the DSH Web GUI under **Plugins** → **Add plugin**.

### From GitHub

```sh
dsh plugin --profile <your-profile> add github:littlefish04/dsh-html-run-preview
```
