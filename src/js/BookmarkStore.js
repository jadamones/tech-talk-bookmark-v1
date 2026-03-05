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
