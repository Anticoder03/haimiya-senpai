const files = [
  '[001] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[002] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[003] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[004] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[005] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[006] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[007] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[008.5] Haimiya Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[008] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[009.5] Haimiya Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[009] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[010] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[011] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[012] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[013] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[014] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[015] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[016] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[017] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[018] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[019] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[020] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[021] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[022] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[023] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[024] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[025] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[026] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[027] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[028] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[030] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[031] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[032] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[25.5] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[29.1] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf',
  '[29.2] Haimiya-Senpai is Scary but Cute @Manga_Horizon.pdf'
];

const grid = document.querySelector('#pdf-grid');
const searchInput = document.querySelector('#search-input');
const sortSelect = document.querySelector('#sort-select');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');

function chapterNumber(filename) {
  return Number(filename.match(/^\[([\d.]+)\]/)[1]);
}

function safeFileUrl(filename) {
  return encodeURI(filename).replace(/#/g, '%23');
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const direction = sortSelect.value === 'desc' ? -1 : 1;
  const visibleFiles = files
    .filter((filename) => filename.toLowerCase().includes(query))
    .sort((a, b) => (chapterNumber(a) - chapterNumber(b)) * direction);

  resultCount.textContent = `${visibleFiles.length} ${visibleFiles.length === 1 ? 'chapter' : 'chapters'}`;
  emptyState.hidden = visibleFiles.length > 0;
  grid.innerHTML = visibleFiles.map((filename, index) => {
    const chapter = filename.match(/^\[([\d.]+)\]/)[1];
    const url = safeFileUrl(filename);
    return `
      <article class="pdf-card" style="animation-delay: ${Math.min(index, 12) * 35}ms">
        <div>
          <div class="pdf-card__number">CHAPTER ${chapter}</div>
          <div class="pdf-card__line"></div>
          <h3 class="pdf-card__title">Haimiya Senpai</h3>
          <p class="pdf-card__meta">PDF document</p>
        </div>
        <div class="pdf-card__actions">
          <a class="card-button card-button--primary" href="${url}" target="_blank" rel="noopener">Open</a>
          <a class="card-button" href="${url}" download>Save</a>
        </div>
      </article>`;
  }).join('');
}

searchInput.addEventListener('input', render);
sortSelect.addEventListener('change', render);
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
});

render();
