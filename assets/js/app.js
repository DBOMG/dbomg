(() => {
  const postsRoot = document.getElementById("posts");
  const searchInput = document.getElementById("post-search");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  let posts = [];
  let activeFilter = "all";

  const categoryNames = {
    development: "Development",
    "patch-notes": "Patch Notes",
    showcases: "Showcases",
    "technical-reports": "Technical Reports",
    roadmap: "Roadmap"
  };

  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }

  function render() {
    const query = (searchInput.value || "").trim().toLowerCase();
    const visible = posts.filter(post => {
      const matchesCategory = activeFilter === "all" || post.category_slug === activeFilter;
      const haystack = `${post.title || ""} ${post.excerpt || ""} ${post.category_name || ""}`.toLowerCase();
      return matchesCategory && haystack.includes(query);
    });

    if (!visible.length) {
      postsRoot.innerHTML = `<div class="empty-state"><div class="empty-symbol">▤</div><h3>${posts.length ? "No matching updates" : "No updates published yet"}</h3><p>${posts.length ? "Try another search or category." : "Published development notes and patch notes will appear here."}</p></div>`;
      return;
    }

    postsRoot.innerHTML = visible.map(post => `
      <a class="post-card" href="./post.html?slug=${encodeURIComponent(post.slug)}">
        <div class="post-meta">
          <span class="post-category">${escapeHTML(post.category_name || categoryNames[post.category_slug] || "Update")}</span>
          <span>·</span>
          <time>${escapeHTML(post.published_at || "")}</time>
        </div>
        <h3 class="post-title">${escapeHTML(post.title)}</h3>
        <p class="post-excerpt">${escapeHTML(post.excerpt || "")}</p>
      </a>`).join("");
  }

  filterButtons.forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("selected", item === button));
    render();
  }));
  searchInput.addEventListener("input", render);

  async function loadPosts() {
    const apiBase = window.DBO_CONFIG?.apiBaseUrl;
    if (!apiBase) return;
    try {
      const response = await fetch(`${apiBase.replace(/\/$/, "")}/posts.php`, {
        headers: { "Accept": "application/json" }
      });
      if (!response.ok) throw new Error(`API returned ${response.status}`);
      const payload = await response.json();
      posts = Array.isArray(payload.data) ? payload.data : [];
    } catch (error) {
      console.warn("DBO DevNotes API is not connected yet:", error);
    }
    render();
  }

  loadPosts();
})();
