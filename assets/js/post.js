(() => {
 const root=document.getElementById("article"),slug=new URLSearchParams(location.search).get("slug");
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
 async function load(){
  if(!slug){root.innerHTML="<h2>Article not found</h2>";return;}
  try{
   const base=window.DBO_CONFIG.apiBaseUrl.replace(/\\/$/,"");
   const res=await fetch(`${base}/post.php?slug=${encodeURIComponent(slug)}`,{headers:{"Accept":"application/json"}});
   if(!res.ok)throw new Error("Not found");
   const json=await res.json(),p=json.data;if(!p)throw new Error("Not found");
   document.title=`${p.title} | DBO Developer Notes`;
   root.innerHTML=`<div class="entry-category">${esc(p.category_name||"DEVELOPMENT UPDATE")}</div><h1>${esc(p.title)}</h1><p class="article-summary">${esc(p.excerpt||"")}</p><div class="article-date">${esc(p.published_at||"")}</div><div class="article-body">${p.content_html||""}</div>`;
  }catch{root.innerHTML='<div class="no-entries"><b>Article unavailable</b><p>This entry is not published or the API is not connected.</p><a href="./">Return to entries</a></div>';}
 }
 load();
})();
