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
