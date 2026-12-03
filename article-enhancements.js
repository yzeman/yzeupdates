(() => {
"use strict";
const css = document.createElement("style");
css.textContent = `
#yze-reading-progress{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,#2563eb,#7c3aed);z-index:10000}
.yze-reading-meta{display:flex;gap:12px;flex-wrap:wrap;color:#64748b;font-size:.875rem;margin:-8px 0 18px}
.yze-article-tools{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 22px}
.yze-article-tools a,.yze-article-tools button{border:1px solid #dbeafe;background:#eff6ff;color:#1d4ed8;border-radius:8px;padding:8px 12px;font:inherit;font-size:.875rem;text-decoration:none;cursor:pointer}
.yze-article-tools a:focus-visible,.yze-article-tools button:focus-visible,.yze-toc a:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}
.yze-toc{border:1px solid #dbeafe;background:#f8fafc;border-radius:12px;padding:16px 20px;margin:0 0 24px}
.yze-toc summary{cursor:pointer;color:#1e40af;font-weight:700}.yze-toc ol{margin:12px 0 0;padding-left:22px}.yze-toc li{margin:7px 0}.yze-toc a{color:#334155;text-decoration:none}
.yze-related{margin:24px 0 32px}.yze-related h2{font-size:1.5rem;font-weight:700;color:#1f2937;margin:0 0 16px}
.yze-related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}
.yze-related-card{display:block;color:inherit;text-decoration:none;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;background:white}
.yze-related-card img{width:100%;height:120px;object-fit:cover;background:#f1f5f9}.yze-related-card span{display:block;padding:12px;font-weight:600;line-height:1.4}
`;
document.head.appendChild(css);
function init(){
 const article=document.querySelector("main article"), content=article&&article.querySelector(".prose"), h1=article&&article.querySelector("h1");
 if(!article||!content||!h1||document.getElementById("yze-reading-progress"))return;
 const bar=document.createElement("div");bar.id="yze-reading-progress";bar.setAttribute("role","progressbar");bar.setAttribute("aria-label","Article reading progress");bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax","100");document.body.appendChild(bar);
 const progress=()=>{const r=article.getBoundingClientRect(), total=Math.max(1,article.offsetHeight-innerHeight), p=Math.round(Math.min(1,Math.max(0,-r.top)/total)*100);bar.style.width=p+"%";bar.setAttribute("aria-valuenow",String(p));};
 addEventListener("scroll",progress,{passive:true});addEventListener("resize",progress);progress();
 const count=(content.innerText||"").trim().split(/\s+/).filter(Boolean).length, meta=document.createElement("div");meta.className="yze-reading-meta";
 const read=document.createElement("span");read.textContent="◷ "+Math.max(1,Math.ceil(count/220))+" min read";
 const words=document.createElement("span");words.textContent=count.toLocaleString()+" words";meta.append(read,words);
 const byline=h1.parentElement&&h1.parentElement.nextElementSibling;if(byline&&byline.tagName==="DIV")byline.after(meta);else h1.after(meta);
 const tools=document.createElement("div");tools.className="yze-article-tools";tools.setAttribute("aria-label","Share article");
 const url=location.href,title=h1.textContent.trim();
 function link(label,href){const a=document.createElement("a");a.textContent=label;a.href=href;a.target="_blank";a.rel="noopener noreferrer";tools.appendChild(a);}
 link("WhatsApp","https://wa.me/?text="+encodeURIComponent(title+" "+url));
 link("Facebook","https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(url));
 link("X","https://twitter.com/intent/tweet?text="+encodeURIComponent(title)+"&url="+encodeURIComponent(url));
 const copy=document.createElement("button");copy.type="button";copy.textContent="Copy link";copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(url);copy.textContent="Link copied!";}catch(e){copy.textContent="Copy unavailable";}});tools.appendChild(copy);
 if(navigator.share){const share=document.createElement("button");share.type="button";share.textContent="Share";share.addEventListener("click",async()=>{try{await navigator.share({title,url});}catch(e){}});tools.appendChild(share);}
 meta.after(tools);
 const hs=Array.from(content.querySelectorAll("h2"));if(hs.length>=2){const toc=document.createElement("details");toc.className="yze-toc";toc.open=true;const sum=document.createElement("summary");sum.textContent="In this article";const ol=document.createElement("ol");hs.forEach((h,i)=>{if(!h.id)h.id="yze-section-"+(i+1);const li=document.createElement("li"),a=document.createElement("a");a.href="#"+h.id;a.textContent=h.textContent.trim();li.appendChild(a);ol.appendChild(li);});toc.append(sum,ol);content.prepend(toc);}
 fetch("/articles.json").then(r=>r.ok?r.json():[]).then(items=>{const current=location.pathname.split("/").pop(), picks=Array.isArray(items)?items.filter(x=>x.url&&x.url!==current).slice(0,3):[];if(!picks.length)return;
 const section=document.createElement("section");section.className="yze-related";section.setAttribute("aria-labelledby","yze-related-title");const h=document.createElement("h2");h.id="yze-related-title";h.textContent="You may also like";const grid=document.createElement("div");grid.className="yze-related-grid";section.append(h,grid);
 picks.forEach(item=>{const a=document.createElement("a");a.className="yze-related-card";a.href=item.url;const img=document.createElement("img");img.src=item.image||"";img.alt="";img.loading="lazy";img.decoding="async";const t=document.createElement("span");t.textContent=item.title||"Read article";a.append(img,t);grid.appendChild(a);});article.after(section);
 }).catch(()=>{});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();