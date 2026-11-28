document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });

  const card = item => `<article class="resource-card"><div class="resource-art"><span>${item.name.slice(0,2).toUpperCase()}</span></div><div class="resource-content"><span class="tag">${item.category}</span><h3>${item.name}</h3><p>${item.description}</p><div class="resource-bottom"><small>${item.platform}</small><a href="${item.url}" target="_blank" rel="noopener noreferrer">Web oficial ↗</a></div></div></article>`;

  const featured = document.getElementById("featured-resources");
  if (featured && window.resources) featured.innerHTML = resources.filter(x => x.featured).map(card).join("");

  const list = document.getElementById("software-list");
  const filter = document.getElementById("catalog-filter");
  const count = document.getElementById("catalog-count");
  function renderCatalog(query = "") {
    if (!list || !window.resources) return;
    const matches = resources.filter(x => (x.name+" "+x.category+" "+x.description+" "+x.platform).toLowerCase().includes(query.toLowerCase()));
    list.innerHTML = matches.length ? matches.map(card).join("") : `<div class="empty-state">No se han encontrado recursos con esa búsqueda.</div>`;
    if (count) count.textContent = `${matches.length} recurso${matches.length === 1 ? "" : "s"}`;
  }
  if (list) {
    renderCatalog();
    if (filter) filter.addEventListener("input", e => renderCatalog(e.target.value));
  }

  const searchForm = document.getElementById("global-search");
  const searchInput = document.getElementById("search-input");
  const results = document.getElementById("search-results");
  if (searchForm && searchInput && results) searchForm.addEventListener("submit", e => {
    e.preventDefault();
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { results.innerHTML = `<p class="search-message">Escribe algo para comenzar la búsqueda.</p>`; return; }
    const matches = (window.resources || []).filter(x => (x.name+" "+x.category+" "+x.description+" "+x.platform).toLowerCase().includes(q));
    results.innerHTML = matches.length ? `<strong>Resultados encontrados</strong><div class="search-result-list">${matches.map(x=>`<a href="${x.url}" target="_blank" rel="noopener noreferrer"><b>${x.name}</b><span>${x.category} · Web oficial ↗</span></a>`).join("")}</div>` : `<p class="search-message">No hay resultados para “${searchInput.value.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}”. Prueba con otro término.</p>`;
  });
});
