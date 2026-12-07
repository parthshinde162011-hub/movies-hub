const movies = [
  { title: 'Jawan', year: 2023, genre: 'Action · Thriller', rating: '7.0', category: 'Bollywood', tags: ['Action', 'Drama'], poster: '/y1N6x3I2VvS2F1K8cKjG9b7x6Yx.jpg', colors: ['#9a2c20', '#241514'], description: 'A high-octane action thriller about a man driven by a personal vendetta to right the wrongs of society.' },
  { title: 'Pathaan', year: 2023, genre: 'Action · Thriller', rating: '5.9', category: 'Bollywood', tags: ['Action'], poster: '/arf00BkwvXo0CFbaV9wLAh1f0r.jpg', colors: ['#79623d', '#171b20'], description: 'An exiled RAW agent races against time to stop a deadly mercenary from unleashing a devastating attack.' },
  { title: '3 Idiots', year: 2009, genre: 'Comedy · Drama', rating: '8.4', category: 'Bollywood', tags: ['Comedy', 'Drama'], poster: '/66A9MqXOyVFCssoloscw79z8Tew.jpg', colors: ['#52958e', '#142c37'], description: 'Three friends reunite on a hilarious and heartfelt search for their missing college companion.' },
  { title: 'Dangal', year: 2016, genre: 'Drama · Sport', rating: '8.3', category: 'Bollywood', tags: ['Drama'], poster: '/7Gz1K4o0K1b5t9V3f4qH1m8X6rP.jpg', colors: ['#aa6337', '#2b211b'], description: 'A former wrestler trains his daughters to become champions, challenging expectations in and out of the ring.' },
  { title: 'Pushpa 2', year: 2024, genre: 'Action · Drama', rating: '6.2', category: 'Bollywood', tags: ['Action', 'Drama'], poster: '/1XDDXPXGiI8id7MrUxK36ke7gkX.jpg', colors: ['#a64120', '#29110d'], description: 'The red sandalwood smuggler returns, facing new rivals as his influence and ambition grow.' },
  { title: 'Kalki 2898 AD', year: 2024, genre: 'Sci-Fi · Action', rating: '7.0', category: 'Bollywood', tags: ['Sci-Fi', 'Action', 'Drama'], poster: '/1J7xq4N1bQ9s8m6V7cD3f5g2hKp.jpg', colors: ['#ae753c', '#281b28'], description: 'In a distant future, a group of unlikely heroes embark on a mission that could change the fate of humanity.' },
  { title: 'Avengers: Endgame', year: 2019, genre: 'Action · Sci-Fi', rating: '8.4', category: 'Hollywood', tags: ['Action', 'Sci-Fi', 'Drama'], poster: '/or06FN3Dka5tukK1e9sl16pB3iy.jpg', colors: ['#536575', '#171c24'], description: 'The remaining Avengers assemble for one final stand to undo the devastation of a universe forever changed.' },
  { title: 'Interstellar', year: 2014, genre: 'Sci-Fi · Drama', rating: '8.7', category: 'Hollywood', tags: ['Sci-Fi', 'Drama'], poster: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', colors: ['#7a654b', '#16191d'], description: 'A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.' },
  { title: 'KGF: Chapter 2', year: 2022, genre: 'Action · Drama', rating: '8.2', category: 'Bollywood', tags: ['Action', 'Drama'], poster: '/khNVygolU0TxLIDWff5tQlAhZ23.jpg', colors: ['#b17c42', '#1d1b19'], description: 'Rocky commands a growing empire while powerful adversaries close in on his gold and his throne.' },
  { title: 'Animal', year: 2023, genre: 'Action · Crime', rating: '6.1', category: 'Bollywood', tags: ['Action', 'Drama'], poster: '/aMiN2T8p8d8XU9m7V6f2L4Q5z1c.jpg', colors: ['#992d29', '#1d1718'], description: 'A volatile heir sets out to prove himself to his distant father, igniting a brutal family conflict.' },
  { title: 'RRR', year: 2022, genre: 'Action · Drama', rating: '7.8', category: 'Bollywood', tags: ['Action', 'Drama'], poster: '/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg', colors: ['#bc672f', '#291c18'], description: 'Two revolutionaries take on an oppressive regime in a spectacular story of friendship and courage.' },
  { title: 'Spider-Man: No Way Home', year: 2021, genre: 'Action · Sci-Fi', rating: '8.2', category: 'Hollywood', tags: ['Action', 'Sci-Fi'], poster: '/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', colors: ['#9e302d', '#151e29'], description: 'Peter Parker asks for help with his secret identity, but the spell unleashes threats from across the multiverse.' }
];

const posterBase = 'https://image.tmdb.org/t/p/w500';
const grid = document.querySelector('#movie-grid');
const searchInput = document.querySelector('#movie-search');
const searchForm = document.querySelector('#search-form');
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const resultCount = document.querySelector('#results-count');
const emptyState = document.querySelector('#empty-state');
const trendingRow = document.querySelector('#trending-row');
const dialog = document.querySelector('#movie-dialog');
let activeFilter = 'All';
let searchTerm = '';
let toastTimer;

function trailerUrl(title) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} Trailer`)}`;
}
function watchUrl(title) {
  return `https://www.justwatch.com/in/search?q=${encodeURIComponent(title)}`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
function posterMarkup(movie, extraClass = '') {
  const title = escapeHtml(movie.title);
  const image = `${posterBase}${movie.poster}`;
  return `<div class="poster-wrap poster-art ${extraClass}" style="--poster-a:${movie.colors[0]};--poster-b:${movie.colors[1]}">
    <span class="poster-kicker">MOVIES HUB ORIGINALS</span>
    <span class="poster-fallback-title">${title}</span>
    <img class="poster-image" src="${image}" alt="${title} movie poster" loading="lazy" onerror="this.remove()">
    <span class="poster-rating">${movie.rating}</span>
    <span class="card-overlay"><span>Discover film</span><strong>View movie details ↗</strong></span>
  </div>`;
}
function movieCard(movie, index) {
  const title = escapeHtml(movie.title);
  const category = escapeHtml(movie.category);
  const genre = escapeHtml(movie.genre);
  return `<article class="movie-card" style="animation-delay:${Math.min(index * 35, 280)}ms" data-title="${title.toLowerCase()}" data-movie="${title}" tabindex="0" aria-label="View details for ${title}">
    ${posterMarkup(movie)}
    <h3>${title}</h3>
    <div class="card-meta"><span>${movie.year}</span><span class="meta-dot">•</span><span class="genre">${genre}</span></div>
    <div class="quick-actions">
      <a class="quick-action primary" href="${trailerUrl(movie.title)}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${title} trailer on YouTube">▶ Trailer</a>
      <a class="quick-action" href="${watchUrl(movie.title)}" target="_blank" rel="noopener noreferrer" aria-label="Find where to watch ${title}">Where to watch</a>
    </div>
  </article>`;
}
function renderMovies() {
  const visible = movies.filter(movie => {
    const matchesText = movie.title.toLowerCase().includes(searchTerm);
    const matchesFilter = activeFilter === 'All' || movie.category === activeFilter || movie.tags.includes(activeFilter);
    return matchesText && matchesFilter;
  });
  grid.innerHTML = visible.map(movieCard).join('');
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? 'movie' : 'movies'}`;
  emptyState.hidden = visible.length > 0;
}
function renderTrending() {
  trendingRow.innerHTML = movies.slice(0, 5).map((movie, index) => {
    const image = `${posterBase}${movie.poster}`;
    return `<article class="trend-card" tabindex="0" data-movie="${escapeHtml(movie.title)}" style="--trend-bg:linear-gradient(90deg,rgba(12,12,12,.9),rgba(12,12,12,.18)),url('${image}'),linear-gradient(135deg,${movie.colors[0]},${movie.colors[1]})">
      <span class="trend-number">0${index + 1}</span><div class="trend-play" aria-hidden="true">▶</div>
      <div class="trend-copy"><small>Popular pick · ${movie.year}</small><h3>${escapeHtml(movie.title)}</h3></div>
    </article>`;
  }).join('');
}
function openMovie(title) {
  const movie = movies.find(item => item.title === title);
  if (!movie) return;
  const poster = document.querySelector('#dialog-poster');
  poster.style.setProperty('--poster-a', movie.colors[0]);
  poster.style.setProperty('--poster-b', movie.colors[1]);
  poster.querySelector('.poster-fallback-title').textContent = movie.title;
  const oldImage = poster.querySelector('img');
  if (oldImage) oldImage.remove();
  const image = document.createElement('img');
  image.className = 'poster-image';
  image.src = `${posterBase}${movie.poster}`;
  image.alt = `${movie.title} movie poster`;
  image.onerror = () => image.remove();
  poster.append(image);
  document.querySelector('#dialog-title').textContent = movie.title;
  document.querySelector('#dialog-meta').innerHTML = `<span>${movie.year}</span><span>·</span><span>${escapeHtml(movie.genre)}</span><span>·</span><span class="rating">★ ${movie.rating} IMDb</span>`;
  document.querySelector('#dialog-description').textContent = movie.description;
  document.querySelector('#dialog-actions').innerHTML = `<a href="${trailerUrl(movie.title)}" target="_blank" rel="noopener noreferrer">▶ Watch Trailer</a><a class="secondary" href="${watchUrl(movie.title)}" target="_blank" rel="noopener noreferrer">Where to Watch ↗</a>`;
  if (typeof dialog.showModal === 'function') dialog.showModal();
}
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

renderMovies();
renderTrending();
searchInput.addEventListener('input', () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  renderMovies();
});
searchForm.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#movies').scrollIntoView({ behavior: 'smooth' });
  if (!searchInput.value.trim()) showToast('Type a movie name to search.');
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
[...document.querySelectorAll('[data-scroll]')].forEach(button => button.addEventListener('click', () => {
  trendingRow.scrollBy({ left: button.dataset.scroll === 'right' ? 360 : -360, behavior: 'smooth' });
}));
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
