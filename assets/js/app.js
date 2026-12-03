(() => {
  const root = document.getElementById("posts");
  const search = document.getElementById("post-search");
  const buttons = [...document.querySelectorAll("[data-filter]")];
  const count = document.getElementById("entry-count");
  let posts = [], filter = "all";

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  })[c]);
  const labels = {"development":"Development","patch-notes":"Patch Notes","showcases":"Showcases","technical-reports":"Technical","roadmap":"Roadmap"};

  function render() {
    const q = (search.value || "").trim().toLowerCase();
    const shown = posts.filter(p => (filter === "all" || p.category_slug === filter) &&
      `${p.title || ""} ${p.excerpt || ""} ${p.category_name || ""}`.toLowerCase().includes(q));
    count.textContent = `${shown.length} ${shown.length === 1 ? "ENTRY" : "ENTRIES"}`;
    if (!shown.length) {
      root.innerHTML = `<div class="no-entries"><span class="no-entries-rule"></span><b>${posts.length ? "No matching entries" : "No entries published yet"}</b><p>${posts.length ? "Try a different search or category." : "New development notes will be listed here."}</p></div>`;
      return;
    }
    root.innerHTML = shown.map(p => `<a class="entry" href="./post.html?slug=${encodeURIComponent(p.slug)}">
      <time class="entry-date">${esc(p.published_at || "")}</time>
      <div><div class="entry-category">${esc(p.category_name || labels[p.category_slug] || "Update")}</div>
      <h3 class="entry-title">${esc(p.title)}</h3><p class="entry-excerpt">${esc(p.excerpt || "")}</p></div>
    </a>`).join("");
  }

  buttons.forEach(b => b.addEventListener("click", () => {
    filter = b.dataset.filter;
    buttons.forEach(x => x.classList.toggle("active", x === b));
    render();
  }));
  search.addEventListener("input", render);

  async function init() {
    try {
      const base = window.DBO_CONFIG?.apiBaseUrl;
      if (!base) return;
      const res = await fetch(`${base.replace(/\\/$/, "")}/posts.php`, {headers:{"Accept":"application/json"}});
      if (!res.ok) throw new Error(`API ${res.status}`);
      const json = await res.json();
      posts = Array.isArray(json.data) ? json.data : [];
    } catch (e) { console.info("DBO DevNotes API is not connected yet.", e); }
    render();
  }
  init();
})();
