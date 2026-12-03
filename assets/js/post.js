(() => {
  const root = document.getElementById("article");
  const slug = new URLSearchParams(location.search).get("slug");
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  })[c]);

  async function load() {
    if (!slug) { root.innerHTML = "<h2>Article not found</h2><p>No article was specified.</p>"; return; }
    try {
      const base = window.DBO_CONFIG.apiBaseUrl.replace(/\/$/, "");
      const response = await fetch(`${base}/post.php?slug=${encodeURIComponent(slug)}`, {
        headers: { "Accept": "application/json" }
      });
      if (!response.ok) throw new Error("Article unavailable");
      const payload = await response.json();
      const post = payload.data;
      if (!post) throw new Error("Article unavailable");
      document.title = `${post.title} | DBO DevNotes`;
      root.innerHTML = `
        <div class="eyebrow">${escapeHTML(post.category_name || "DEVELOPMENT UPDATE")}</div>
        <h1>${escapeHTML(post.title)}</h1>
        <p class="intro">${escapeHTML(post.excerpt || "")}</p>
        <div class="article-date">${escapeHTML(post.published_at || "")}</div>
        <div class="article-body">${post.content_html || ""}</div>`;
    } catch {
      root.innerHTML = '<div class="empty-state"><h3>Article unavailable</h3><p>This update may not be published yet, or the content service is not connected.</p><p><a href="./">Return to updates</a></p></div>';
    }
  }
  load();
})();
