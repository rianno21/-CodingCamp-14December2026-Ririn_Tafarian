# Design

## Project Structure

```
revo/
├── index.html          ← App shell and all markup
├── css/
│   └── style.css       ← Design tokens + all component styles (single file)
├── js/
│   └── app.js          ← All runtime logic (single file, 'use strict')
├── .kiro               ← Kiro IDE config / attribution
├── requirements.md
├── design.md
├── tasks.md
└── README.md
```

---

## Layout

```
┌──────────────────────────────────────────┐
│           Theme Toggle (fixed)           │
├──────────────────────────────────────────┤
│           Greeting Card (full width)     │
│         Clock · Date · Greeting          │
├────────────────────┬─────────────────────┤
│   Focus Timer      │                     │
│  (Col 1, Row 1)    │    To-Do List       │
├────────────────────┤  (Col 2, Row 1–2)   │
│   Quick Links      │                     │
│  (Col 1, Row 2)    │                     │
└────────────────────┴─────────────────────┘
```

- 2-column CSS Grid below the greeting card.
- Collapses to single-column on viewports ≤ 720 px.
- Body uses flexbox (column) for top-level spacing.

---

## Design Tokens (CSS custom properties)

| Token | Light | Dark |
|-------|-------|------|
| `--bg-from` | `#3b2f8f` | `#0f0c29` |
| `--bg-to` | `#6b3fa0` | `#302b63` |
| `--surface` | `#ffffff` | `#1e293b` |
| `--surface-2` | `#f1f5f9` | `#334155` |
| `--border` | `#e2e8f0` | `#475569` |
| `--accent` | `#5b5ef4` | `#6366f1` |
| `--danger` | `#ef4444` | `#ef4444` |
| `--text` | `#1e293b` | `#f1f5f9` |
| `--text-muted` | `#64748b` | `#94a3b8` |

Theme is applied by setting `data-theme="light"` or `data-theme="dark"` on `<html>`.

---

## Module Design (app.js)

### Section 0 — Theme
| Symbol | Purpose |
|--------|---------|
| `applyTheme(theme)` | Sets `data-theme`, updates button emoji/title |
| `initTheme()` | Reads `localStorage` or falls back to `prefers-color-scheme` |

### Section 1 — Clock & Greeting
| Symbol | Purpose |
|--------|---------|
| `updateClock()` | Runs every 1 000 ms; updates time, date, and greeting text |

### Section 2 — Focus Timer
| Symbol | Purpose |
|--------|---------|
| `timerRemaining` | Countdown state in seconds |
| `startTimer()` | Begins `setInterval`, disables Start, enables Stop |
| `stopTimer()` | Clears interval, shows PAUSED |
| `resetTimer()` | Restores `TOTAL_SECONDS`, shows READY |
| `renderTimer()` | Formats MM:SS and sets display text |

### Section 3 — To-Do List
| Symbol | Purpose |
|--------|---------|
| `loadTodos()` | Reads array from `localStorage` |
| `saveTodos(todos)` | Writes array to `localStorage` |
| `getSortedTodos(todos)` | Returns sorted copy preserving original indices |
| `renderTodos()` | Rebuilds the `<ul>` from sorted storage |
| `addTodo()` | Validates, checks duplicates, persists, re-renders |
| `startEditTodo(idx, li, span)` | Inline edit with blur / Enter / Escape handling |

### Section 4 — Quick Links
| Symbol | Purpose |
|--------|---------|
| `loadLinks()` | Reads array from `localStorage` |
| `saveLinks(links)` | Writes array to `localStorage` |
| `normalizeUrl(url)` | Prepends `https://` if no protocol present |
| `getFavicon(url)` | Builds Google favicon proxy URL |
| `getSortedLinks(links)` | Returns sorted copy preserving original indices |
| `renderLinks()` | Rebuilds the chip grid |
| `addLink()` | Validates, checks duplicates, persists, re-renders |

### Utilities
| Symbol | Purpose |
|--------|---------|
| `showToast(message)` | Appends a `.toast` element, removes after 3 s |
| `shakeInput(el)` | Adds `.input-error` class (CSS shake + red border) |

---

## Styling Approach

- All colors use CSS custom properties — single source of truth per theme.
- BEM-lite naming: `.card`, `.btn`, `.btn-primary`, `.btn-sort`, `.todo-item`, `.link-chip`, etc.
- `--transition: 0.18s ease` token used consistently across interactive elements.
- Toast uses `toast-in` / `toast-out` keyframe pair (opacity + translateY).
- Invalid input triggers `shake` keyframe animation + `--danger` border via `.input-error`.
