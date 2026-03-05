# Bookmark Manager - Implementation Plan

## Context

The project is a blank slate — no application code exists yet. The goal is to build a single-page bookmark manager web app using vanilla HTML/CSS/JS with localStorage persistence and a Matrix-style hacker theme (green on black, monospace fonts, CRT effects). This plan covers the full architecture, file structure, data model, and implementation details with code samples.

---

## 1. File Structure

```
src/
├── index.html              # Single-page entry point
├── css/
│   └── styles.css          # All styles, Matrix theme, BEM naming
└── js/
    ├── BookmarkStore.js    # localStorage CRUD class
    ├── ui.js               # DOM rendering functions
    └── app.js              # Entry point: event binding, orchestration
public/
└── (static assets)
tests/
└── BookmarkStore.test.js   # Unit tests for the store class (optional)
package.json                # Minimal: metadata + live-server dev script
```

**Responsibilities:**
- `index.html` — semantic markup, loads CSS and JS modules via `<script type="module">`
- `styles.css` — single stylesheet with CSS custom properties for the Matrix theme, all BEM classes, animations
- `BookmarkStore.js` — pure data layer, no DOM knowledge, exports a class
- `ui.js` — pure rendering functions that accept data and return HTML strings
- `app.js` — glue layer: instantiates the store, binds DOM events, calls UI functions

---

## 2. Data Model

Each bookmark stored as JSON array in localStorage under key `"bookmarks"`:

```js
{
  id: "bm_1709654321000_a7f3",   // "bm_" + timestamp + "_" + random hex
  url: "https://example.com",
  title: "Example Site",
  tags: ["reference", "docs"],    // parsed from comma-separated input
  createdAt: 1709654321000        // Date.now() at creation
}
```

---

## 3. HTML Structure (`src/index.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>// BOOKMARK_MANAGER v1.0</title>
  <link rel="stylesheet" href="css/styles.css">
</head>
<body class="matrix">
  <!-- CRT scanline overlay (purely decorative) -->
  <div class="matrix__scanlines" aria-hidden="true"></div>

  <header class="header">
    <h1 class="header__title">
      <span class="header__prompt">&gt;_</span> BOOKMARK_MANAGER
    </h1>
    <p class="header__subtitle">// organize. tag. retrieve.</p>
  </header>

  <main class="main">
    <!-- Add Bookmark Form -->
    <section class="add-form" aria-label="Add bookmark">
      <h2 class="add-form__heading">[ NEW ENTRY ]</h2>
      <form class="add-form__form" id="bookmark-form">
        <div class="add-form__field">
          <label class="add-form__label" for="bookmark-url">URL://</label>
          <input class="add-form__input" type="url" id="bookmark-url"
                 placeholder="https://..." required>
        </div>
        <div class="add-form__field">
          <label class="add-form__label" for="bookmark-title">TITLE:</label>
          <input class="add-form__input" type="text" id="bookmark-title"
                 placeholder="Site name..." required>
        </div>
        <div class="add-form__field">
          <label class="add-form__label" for="bookmark-tags">TAGS:</label>
          <input class="add-form__input" type="text" id="bookmark-tags"
                 placeholder="comma, separated, tags">
        </div>
        <button class="add-form__submit" type="submit">[ SAVE ]</button>
      </form>
    </section>

    <!-- Search / Filter -->
    <section class="search" aria-label="Search bookmarks">
      <div class="search__field">
        <label class="search__label" for="search-input">SEARCH://</label>
        <input class="search__input" type="text" id="search-input"
               placeholder="filter by title or tag...">
      </div>
    </section>

    <!-- Bookmark List -->
    <section class="bookmark-list" aria-label="Bookmarks">
      <h2 class="bookmark-list__heading">
        [ ENTRIES: <span id="bookmark-count">0</span> ]
      </h2>
      <div class="bookmark-list__items" id="bookmark-container">
        <!-- Bookmark cards rendered here by JS -->
      </div>
      <p class="bookmark-list__empty" id="empty-message">
        No bookmarks found. Add your first entry above.
      </p>
    </section>
  </main>

  <footer class="footer">
    <p class="footer__text">SYSTEM READY // localStorage persistence active</p>
  </footer>

  <script type="module" src="js/app.js"></script>
</body>
</html>
```

Bookmark card template (rendered by `ui.js`):

```html
<article class="bookmark" data-id="bm_...">
  <div class="bookmark__header">
    <h3 class="bookmark__title">
      <a class="bookmark__link" href="..." target="_blank" rel="noopener noreferrer">Title</a>
    </h3>
    <div class="bookmark__actions">
      <button class="bookmark__btn bookmark__btn--edit" data-action="edit" data-id="...">[ EDIT ]</button>
      <button class="bookmark__btn bookmark__btn--delete" data-action="delete" data-id="...">[ DEL ]</button>
    </div>
  </div>
  <p class="bookmark__url">https://...</p>
  <div class="bookmark__tags">
    <span class="bookmark__tag">tag-name</span>
  </div>
</article>
```

---

## 4. CSS Architecture (`src/css/styles.css`)

### Design Tokens

```css
:root {
  --color-bg:            #0a0a0a;
  --color-bg-card:       #0d1117;
  --color-primary:       #00ff41;
  --color-primary-dim:   #00cc33;
  --color-primary-faint: rgba(0, 255, 65, 0.1);
  --color-secondary:     #008f11;
  --color-danger:        #ff0040;
  --color-text:          #00ff41;
  --color-text-dim:      #00aa2a;
  --color-border:        #00ff4133;

  --font-mono: 'Courier New', 'Lucida Console', 'Consolas', monospace;
  --font-size-base: 14px;
  --font-size-lg:   18px;
  --font-size-sm:   12px;

  --glow-text:  0 0 7px #00ff41, 0 0 20px #00ff4166;
  --glow-box:   0 0 5px #00ff4133, 0 0 15px #00ff4122;
  --glow-input: inset 0 0 5px #00ff4122, 0 0 5px #00ff4133;

  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}
```

### Matrix Theme Effects

| Effect | Technique |
|--------|-----------|
| Glowing text | `text-shadow: 0 0 7px #00ff41, 0 0 20px #00ff4166` |
| CRT scanlines | Fixed overlay div with `repeating-linear-gradient` |
| Terminal cursor blink | `@keyframes blink` with `step-end` on `>_` prompt |
| Dark inputs | Black bg, green border, inner glow via `box-shadow` |
| Bracket UI chrome | Button text in `[ ]` brackets |
| Hover glow on cards | `box-shadow` transition on `.bookmark:hover` |
| Red delete danger | Delete turns red with red glow on hover |
| CRT flicker on load | Subtle opacity keyframe animation on body |

### Key CSS Blocks

```css
/* CRT Scanlines */
.matrix__scanlines {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 9999;
  background: repeating-linear-gradient(
    0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 3px
  );
}

/* Blinking cursor */
.header__prompt { animation: blink 1s step-end infinite; }
@keyframes blink { 50% { opacity: 0; } }

/* CRT flicker on load */
@keyframes crt-flicker { 0% { opacity: 0.95; } 5% { opacity: 0.85; } 10% { opacity: 0.95; } 100% { opacity: 1; } }
body.matrix { animation: crt-flicker 0.3s ease-in 1; }

/* Terminal inputs */
.add-form__input, .search__input {
  background: var(--color-bg); border: 1px solid var(--color-secondary);
  color: var(--color-primary); font-family: var(--font-mono);
  padding: var(--space-sm) var(--space-md); width: 100%;
  box-shadow: var(--glow-input); transition: border-color 0.2s, box-shadow 0.2s;
}
.add-form__input:focus, .search__input:focus {
  border-color: var(--color-primary); box-shadow: var(--glow-box);
}

/* Buttons */
.add-form__submit, .bookmark__btn {
  background: transparent; border: 1px solid var(--color-secondary);
  color: var(--color-primary); font-family: var(--font-mono); cursor: pointer;
}
.bookmark__btn--delete:hover {
  border-color: var(--color-danger); color: var(--color-danger);
  text-shadow: 0 0 7px #ff0040, 0 0 20px #ff004066;
}

/* Bookmark cards */
.bookmark {
  border: 1px solid var(--color-border); padding: var(--space-md);
  background: var(--color-bg-card); transition: border-color 0.2s, box-shadow 0.2s;
}
.bookmark:hover { border-color: var(--color-primary-dim); box-shadow: var(--glow-box); }
```

---

## 5. JavaScript Modules

### `BookmarkStore.js` — localStorage CRUD

```js
const STORAGE_KEY = 'bookmarks';

export class BookmarkStore {
  #bookmarks;

  constructor() {
    this.#bookmarks = this.#load();
  }

  #load() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch { return []; }
  }

  // Best practice: handle QuotaExceededError when writing to localStorage
  #save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.#bookmarks));
    } catch (e) {
      if (e instanceof DOMException && e.name === 'QuotaExceededError') {
        console.error('localStorage quota exceeded — bookmark not saved');
      }
      throw e;
    }
  }

  #generateId() {
    return `bm_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`;
  }

  getAll() { return [...this.#bookmarks]; }

  getById(id) { return this.#bookmarks.find(b => b.id === id) ?? null; }

  add({ url, title, tags }) {
    const bookmark = {
      id: this.#generateId(),
      url: url.trim(), title: title.trim(),
      tags: this.#parseTags(tags),
      createdAt: Date.now(),
    };
    this.#bookmarks.unshift(bookmark);
    this.#save();
    return bookmark;
  }

  update(id, updates) {
    const index = this.#bookmarks.findIndex(b => b.id === id);
    if (index === -1) return null;
    // Best practice: avoid mutating the caller's object — spread into a new object
    const parsed = { ...updates };
    if (parsed.tags !== undefined && typeof parsed.tags === 'string') {
      parsed.tags = this.#parseTags(parsed.tags);
    }
    this.#bookmarks[index] = { ...this.#bookmarks[index], ...parsed };
    this.#save();
    return this.#bookmarks[index];
  }

  delete(id) {
    const index = this.#bookmarks.findIndex(b => b.id === id);
    if (index === -1) return false;
    this.#bookmarks.splice(index, 1);
    this.#save();
    return true;
  }

  search(query) {
    const q = query.toLowerCase().trim();
    if (!q) return this.getAll();
    return this.#bookmarks.filter(b =>
      b.title.toLowerCase().includes(q) ||
      b.tags.some(tag => tag.toLowerCase().includes(q))
    );
  }

  #parseTags(tagString) {
    if (Array.isArray(tagString)) return tagString;
    return (tagString || '').split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
  }
}
```

### `ui.js` — Rendering Functions

```js
export function renderBookmarkCard(bookmark) {
  const tagsHtml = bookmark.tags
    .map(tag => `<span class="bookmark__tag">${escapeHtml(tag)}</span>`).join('');
  return `
    <article class="bookmark" data-id="${bookmark.id}">
      <div class="bookmark__header">
        <h3 class="bookmark__title">
          <a class="bookmark__link" href="${escapeHtml(bookmark.url)}"
             target="_blank" rel="noopener noreferrer">${escapeHtml(bookmark.title)}</a>
        </h3>
        <div class="bookmark__actions">
          <button class="bookmark__btn bookmark__btn--edit" data-action="edit" data-id="${bookmark.id}">[ EDIT ]</button>
          <button class="bookmark__btn bookmark__btn--delete" data-action="delete" data-id="${bookmark.id}">[ DEL ]</button>
        </div>
      </div>
      <p class="bookmark__url">${escapeHtml(bookmark.url)}</p>
      <div class="bookmark__tags">${tagsHtml}</div>
    </article>`;
}

export function renderBookmarkList(bookmarks) {
  return bookmarks.map(renderBookmarkCard).join('');
}

export function renderEditForm(bookmark) {
  return `
    <article class="bookmark bookmark--editing" data-id="${bookmark.id}">
      <div class="add-form__field">
        <label class="add-form__label">URL://</label>
        <input class="add-form__input" type="url" data-field="url" value="${escapeHtml(bookmark.url)}">
      </div>
      <div class="add-form__field">
        <label class="add-form__label">TITLE:</label>
        <input class="add-form__input" type="text" data-field="title" value="${escapeHtml(bookmark.title)}">
      </div>
      <div class="add-form__field">
        <label class="add-form__label">TAGS:</label>
        <input class="add-form__input" type="text" data-field="tags" value="${escapeHtml(bookmark.tags.join(', '))}">
      </div>
      <div class="bookmark__actions">
        <button class="bookmark__btn bookmark__btn--edit" data-action="save" data-id="${bookmark.id}">[ SAVE ]</button>
        <button class="bookmark__btn bookmark__btn--delete" data-action="cancel" data-id="${bookmark.id}">[ CANCEL ]</button>
      </div>
    </article>`;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
```

### `app.js` — Orchestration

```js
import { BookmarkStore } from './BookmarkStore.js';
import { renderBookmarkList, renderEditForm } from './ui.js';

const store = new BookmarkStore();
const form = document.getElementById('bookmark-form');
const urlInput = document.getElementById('bookmark-url');
const titleInput = document.getElementById('bookmark-title');
const tagsInput = document.getElementById('bookmark-tags');
const searchInput = document.getElementById('search-input');
const container = document.getElementById('bookmark-container');
const countEl = document.getElementById('bookmark-count');
const emptyMsg = document.getElementById('empty-message');

function refresh(bookmarks = null) {
  const data = bookmarks ?? store.getAll();
  container.innerHTML = renderBookmarkList(data);
  countEl.textContent = data.length;
  emptyMsg.style.display = data.length === 0 ? 'block' : 'none';
}

// Add bookmark
form.addEventListener('submit', (e) => {
  e.preventDefault();
  store.add({ url: urlInput.value, title: titleInput.value, tags: tagsInput.value });
  form.reset();
  urlInput.focus();
  refresh();
});

// Search (debounced 200ms)
let searchTimeout;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => refresh(store.search(searchInput.value)), 200);
});

// Delegated click handling for edit/delete/save/cancel
container.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const { action, id } = btn.dataset;

  // Simplified: edit is the only action that doesn't need a full refresh
  if (action === 'edit') {
    const bookmark = store.getById(id);
    if (!bookmark) return;
    container.querySelector(`[data-id="${id}"]`).outerHTML = renderEditForm(bookmark);
    return;
  }

  if (action === 'save') {
    const article = container.querySelector(`[data-id="${id}"]`);
    store.update(id, {
      url: article.querySelector('[data-field="url"]').value.trim(),
      title: article.querySelector('[data-field="title"]').value.trim(),
      tags: article.querySelector('[data-field="tags"]').value,
    });
  } else if (action === 'delete') {
    store.delete(id);
  }

  // delete, save, and cancel all end with a refresh
  refresh(store.search(searchInput.value));
});

refresh();
```

---

## 6. Key Interaction Flows

| Flow | Steps |
|------|-------|
| **Add** | Fill form -> submit -> `store.add()` -> form reset -> `refresh()` |
| **Delete** | Click `[ DEL ]` -> `store.delete(id)` -> `refresh()` |
| **Edit** | Click `[ EDIT ]` -> inline edit form replaces card -> modify fields -> `[ SAVE ]` -> `store.update()` -> `refresh()` |
| **Search** | Type in search -> debounced `store.search(query)` -> `refresh(results)` |

---

## 7. `package.json`

```json
{
  "name": "bookmark-manager",
  "version": "1.0.0",
  "description": "Matrix-themed bookmark manager",
  "scripts": {
    "start": "npx live-server src --port=3000",
    "test": "echo \"Tests not yet configured\" && exit 0"
  }
}
```

---

## 8. Implementation Sequence

1. Create directory structure: `src/`, `src/css/`, `src/js/`, `public/`, `tests/`
2. Create `package.json`
3. Create `src/css/styles.css` — design tokens, base styles, components
4. Create `src/js/BookmarkStore.js` — store class
5. Create `src/js/ui.js` — rendering functions
6. Create `src/js/app.js` — wire everything together
7. Create `src/index.html` — the page markup
8. Run `npm start` and test manually

---

## 9. Verification

- `npm start` serves the app at localhost:3000
- Add a bookmark — verify it appears in the list and in localStorage
- Refresh the page — verify bookmarks persist
- Edit a bookmark — verify inline form works, save updates the entry
- Delete a bookmark — verify it's removed
- Type in search — verify filtering by title and tag works
- Inspect the Matrix theme — scanlines, glowing text, terminal inputs, blinking cursor
