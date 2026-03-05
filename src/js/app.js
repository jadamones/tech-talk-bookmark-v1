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
