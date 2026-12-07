const movies = [
  { title: '3 Idiots', year: 2009, genre: 'Comedy · Drama', tags: ['Comedy', 'Drama', 'Family'], colors: ['#277e79', '#142c37'], description: 'Three friends reunite on a funny, moving search for their missing college companion.' },
  { title: 'Dangal', year: 2016, genre: 'Drama · Sport', tags: ['Drama', 'Family'], colors: ['#aa6337', '#2b211b'], description: 'A former wrestler trains his daughters to become champions, challenging expectations in and out of the ring.' },
  { title: 'Chhichhore', year: 2019, genre: 'Comedy · Drama', tags: ['Comedy', 'Drama'], colors: ['#498278', '#172c2b'], description: 'College friends look back on their hostel days and discover how friendship lasts through every setback.' },
  { title: 'Hera Pheri', year: 2000, genre: 'Comedy · Crime', tags: ['Comedy'], colors: ['#ad7737', '#292019'], description: 'A trio of cash-strapped housemates get tangled in a chaotic plan after a wrong-number phone call.' },
  { title: 'Andaz Apna Apna', year: 1994, genre: 'Comedy · Romance', tags: ['Comedy', 'Family'], colors: ['#9a4b36', '#251821'], description: 'Two lovable, hapless rivals compete to win the heart of a wealthy heiress.' },
  { title: 'Sholay', year: 1975, genre: 'Action · Adventure', tags: ['Action', 'Drama'], colors: ['#bd6534', '#292018'], description: 'Two small-time criminals are hired by a retired officer to help protect a village from a ruthless bandit.' },
  { title: 'PK', year: 2014, genre: 'Comedy · Drama', tags: ['Comedy', 'Drama'], colors: ['#4f817a', '#202a31'], description: 'An curious visitor asks big questions about faith, belonging, and the customs people take for granted.' },
  { title: 'Munna Bhai M.B.B.S.', year: 2003, genre: 'Comedy · Drama', tags: ['Comedy', 'Drama'], colors: ['#55785e', '#1d2622'], description: 'A streetwise good-hearted man enrolls in medical school to make his father proud.' },
  { title: 'Welcome', year: 2007, genre: 'Comedy · Crime', tags: ['Comedy'], colors: ['#a67839', '#29221b'], description: 'A man falls for a woman whose eccentric gangster family makes a peaceful life anything but simple.' },
  { title: 'Bhagam Bhag', year: 2006, genre: 'Comedy · Mystery', tags: ['Comedy'], colors: ['#8c4936', '#1d2027'], description: 'A theatre troupe touring abroad gets caught up in a frantic chain of mistaken identities and mishaps.' },
  { title: 'Golmaal: Fun Unlimited', year: 2006, genre: 'Comedy', tags: ['Comedy'], colors: ['#48757e', '#1a2028'], description: 'Four mischievous friends land at a quiet home for the visually impaired and invent a tangled story.' },
  { title: 'Dhamaal', year: 2007, genre: 'Comedy · Adventure', tags: ['Comedy', 'Family'], colors: ['#ad7334', '#282018'], description: 'Four friends embark on a wildly chaotic race to find a hidden treasure.' }
];

const grid = document.querySelector('#movie-grid');
const searchInput = document.querySelector('#movie-search');
const searchForm = document.querySelector('#search-form');
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const resultCount = document.querySelector('#results-count');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#movie-dialog');
let activeFilter = 'All';
let searchTerm = '';

function youtubeSearch(title, type) {
  const query = type === 'trailer' ? `${title} official trailer` : `${title} full movie official free`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
function mxSearch(title) {
  return `https://www.mxplayer.in/search?q=${encodeURIComponent(title)}`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
function posterMarkup(movie) {
  const title = escapeHtml(movie.title);
  return `<div class="poster-wrap poster-art" style="--poster-a:${movie.colors[0]};--poster-b:${movie.colors[1]}">
    <span class="poster-glow" aria-hidden="true"></span>
    <span class="poster-kicker">FREE MOVIE PICK</span>
    <span class="free-badge">FREE</span>
    <span class="poster-fallback-title">${title}</span>
    <span class="card-overlay"><span>Free-source search</span><strong>View movie details ↗</strong></span>
  </div>`;
}
function movieCard(movie, index) {
  const title = escapeHtml(movie.title);
  const genre = escapeHtml(movie.genre);
  return `<article class="movie-card" style="animation-delay:${Math.min(index * 35, 280)}ms" data-movie="${title}" tabindex="0" aria-label="View details for ${title}">
    ${posterMarkup(movie)}
    <h3>${title}</h3>
    <div class="card-meta"><span>${movie.year}</span><span class="meta-dot">•</span><span class="genre">${genre}</span><span class="meta-dot">•</span><span class="free-text">FREE</span></div>
    <div class="quick-actions">
      <a class="quick-action primary" href="${youtubeSearch(movie.title, 'trailer')}" target="_blank" rel="noopener noreferrer" aria-label="Search YouTube for ${title} official trailer">▶ Trailer</a>
      <a class="quick-action" href="${youtubeSearch(movie.title, 'movie')}" target="_blank" rel="noopener noreferrer" aria-label="Search YouTube for ${title} full movie official free">Watch free</a>
      <a class="quick-action mx" href="${mxSearch(movie.title)}" target="_blank" rel="noopener noreferrer" aria-label="Search ${title} on MX Player">MX Player ↗</a>
    </div>
  </article>`;
}
function renderMovies() {
  const visible = movies.filter(movie => {
    const matchesText = movie.title.toLowerCase().includes(searchTerm);
    const matchesFilter = activeFilter === 'All' || movie.tags.includes(activeFilter);
    return matchesText && matchesFilter;
  });
  grid.innerHTML = visible.map(movieCard).join('');
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? 'movie' : 'movies'}`;
  emptyState.hidden = visible.length > 0;
}
function openMovie(title) {
  const movie = movies.find(item => item.title === title);
  if (!movie) return;
  const poster = document.querySelector('#dialog-poster');
  poster.style.setProperty('--poster-a', movie.colors[0]);
  poster.style.setProperty('--poster-b', movie.colors[1]);
  poster.querySelector('.poster-fallback-title').textContent = movie.title;
  document.querySelector('#dialog-title').textContent = movie.title;
  document.querySelector('#dialog-meta').innerHTML = `<span>${movie.year}</span><span>·</span><span>${escapeHtml(movie.genre)}</span><span>·</span><span class="free-text">FREE</span>`;
  document.querySelector('#dialog-description').textContent = movie.description;
  document.querySelector('#dialog-actions').innerHTML = `<a href="${youtubeSearch(movie.title, 'trailer')}" target="_blank" rel="noopener noreferrer">▶ Watch Free Trailer</a><a class="secondary" href="${youtubeSearch(movie.title, 'movie')}" target="_blank" rel="noopener noreferrer">Watch Free Movie ↗</a><a class="mx" href="${mxSearch(movie.title)}" target="_blank" rel="noopener noreferrer">MX Player ↗</a>`;
  if (typeof dialog.showModal === 'function') dialog.showModal();
}

renderMovies();
searchInput.addEventListener('input', () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  renderMovies();
});
searchForm.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#movies').scrollIntoView({ behavior: 'smooth' });
});
filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  renderMovies();
}));
document.querySelector('#reset-search').addEventListener('click', () => {
  searchInput.value = '';
  searchTerm = '';
  activeFilter = 'All';
  filterButtons.forEach(button => {
    const selected = button.dataset.filter === 'All';
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderMovies();
});
document.addEventListener('click', event => {
  const card = event.target.closest('[data-movie]');
  if (!card || event.target.closest('a')) return;
  openMovie(card.dataset.movie);
});
document.addEventListener('keydown', event => {
  const card = event.target.closest('[data-movie]');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    openMovie(card.dataset.movie);
  }
  if (event.key === 'Escape' && dialog.open) dialog.close();
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.querySelector('.note-dismiss').addEventListener('click', () => {
  document.querySelector('.legal-note').remove();
});
