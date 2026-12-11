(() => {
"use strict";
if (window.__yzeArticleEnhancementsLoaded) return;
window.__yzeArticleEnhancementsLoaded = true;

const css = document.createElement("style");
css.textContent = `
:root{scroll-padding-top:5.5rem}
/* Responsive navigation for older article headers that only had inline links. */
.yze-article-nav-row{display:flex!important;width:100%!important;align-items:center!important;justify-content:space-between!important;flex-wrap:wrap!important;gap:10px!important}
.yze-article-nav-toggle{display:none;margin-left:auto!important;flex:0 0 auto!important;align-self:center!important;border:1px solid rgba(255,255,255,.25);background:transparent;color:#fff;border-radius:9px;padding:8px 11px;font-size:1.15rem;line-height:1;cursor:pointer}
.yze-article-nav-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
@media(max-width:767px){
 .yze-article-nav-toggle{display:inline-flex;align-items:center;justify-content:center}
 .yze-article-nav-links{display:none!important;flex-basis:100%;width:100%;flex-direction:column;align-items:stretch;gap:0;padding:8px 0 4px}
 .yze-article-nav-links.yze-nav-open{display:flex!important}
 .yze-article-nav-links a{display:block;padding:10px 4px}
}
#yze-reading-progress{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,#2563eb,#7c3aed);z-index:10000;transition:width .08s linear}
main article{border:1px solid #e8edf5;border-radius:18px!important;box-shadow:0 12px 38px rgba(15,23,42,.07)!important}
main article>img:first-child{display:block;width:100%;height:clamp(220px,42vw,440px);object-fit:cover;background:#eef2f7}
main article>div{padding:clamp(20px,4vw,42px)!important}
main article h1{font-size:clamp(1.8rem,4vw,2.65rem)!important;line-height:1.15!important;letter-spacing:-.035em}
.yze-reading-meta{display:flex;gap:10px 16px;flex-wrap:wrap;color:#64748b;font-size:.84rem;margin:-8px 0 20px}
.yze-reading-meta span{display:inline-flex;align-items:center;gap:5px}
.yze-article-tools{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 24px}
.yze-article-tools a,.yze-article-tools button{border:1px solid #dbe5f3;background:#f8fafc;color:#1d4ed8;border-radius:999px;padding:8px 13px;font:inherit;font-size:.84rem;font-weight:600;text-decoration:none;cursor:pointer;transition:background .2s,border-color .2s}
.yze-article-tools a:hover,.yze-article-tools button:hover{background:#eff6ff;border-color:#93c5fd}
.yze-article-tools a:focus-visible,.yze-article-tools button:focus-visible,.yze-toc a:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}
main article .prose{max-width:74ch;margin-inline:auto;font-size:1.04rem;line-height:1.85}
main article .prose p{line-height:1.85;margin:0 0 1.25rem}
main article .prose h2{font-size:clamp(1.45rem,3vw,1.9rem);line-height:1.25;letter-spacing:-.02em;margin:2.4rem 0 1rem;scroll-margin-top:6rem}
main article .prose h3{font-size:clamp(1.18rem,2.5vw,1.45rem);line-height:1.35;margin:1.8rem 0 .75rem;scroll-margin-top:6rem}
main article .prose ul,main article .prose ol{padding-left:1.5rem;margin:0 0 1.35rem}
main article .prose li{padding-left:.2rem;margin:.45rem 0;line-height:1.75}
main article .prose a{color:#2563eb;text-decoration:none;overflow-wrap:anywhere}main article .prose a:hover{text-decoration:underline;text-underline-offset:3px}
main article .prose img{max-width:100%;height:auto;border-radius:12px}
main article .prose iframe{max-width:100%;border-radius:12px}
main article .prose blockquote{border-left:4px solid #60a5fa;background:#f8fafc;padding:1rem 1.2rem;border-radius:0 10px 10px 0;margin:1.5rem 0;color:#475569}
main article .prose pre{max-width:100%;overflow:auto;border-radius:10px;padding:1rem;background:#0f172a;color:#e2e8f0}
main article .prose table{display:block;max-width:100%;overflow-x:auto;border-collapse:collapse}
main article .prose th,main article .prose td{border:1px solid #e2e8f0;padding:.65rem .8rem;text-align:left}
.yze-toc{border:1px solid #dbeafe;background:linear-gradient(135deg,#f8fbff,#f5f3ff);border-radius:14px;padding:15px 18px;margin:0 0 26px}
.yze-toc summary{cursor:pointer;color:#1e40af;font-weight:700}.yze-toc ol{margin:12px 0 0;padding-left:22px}.yze-toc li{margin:7px 0}.yze-toc a{color:#334155;text-decoration:none}.yze-toc a:hover{text-decoration:underline}
.yze-related,.yze-post-nav{max-width:900px;margin:26px auto 34px;padding:0 16px}
.yze-related h2,.yze-post-nav h2{font-size:1.35rem;font-weight:750;color:#1f2937;margin:0 0 15px}
.yze-related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:14px}
.yze-related-card,.yze-post-link{display:block;color:inherit;text-decoration:none;border:1px solid #e5eaf1;border-radius:14px;overflow:hidden;background:white;transition:transform .2s,box-shadow .2s,border-color .2s}
.yze-related-card:hover,.yze-post-link:hover{transform:translateY(-3px);border-color:#bfdbfe;box-shadow:0 10px 24px rgba(15,23,42,.08)}
.yze-related-card img{width:100%;height:132px;object-fit:cover;background:#f1f5f9}
.yze-related-card span,.yze-post-link span{display:block;padding:13px;font-weight:650;line-height:1.45}
.yze-post-nav-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.yze-post-link small{display:block;padding:12px 13px 0;color:#64748b;font-size:.75rem}
.yze-post-link span{padding-top:5px}
@media(max-width:640px){main article{border-radius:12px!important}main article>div{padding:20px 17px!important}main article .prose{font-size:1rem}.yze-post-nav-grid{grid-template-columns:1fr}}

/* Accessible contrast for dark call-to-action buttons found in older articles. */
main article button[class*="bg-gray-7"],main article button[class*="bg-gray-8"],main article button[class*="bg-gray-9"],
main article a[class*="bg-gray-7"],main article a[class*="bg-gray-8"],main article a[class*="bg-gray-9"],
main article button[class*="bg-slate-7"],main article button[class*="bg-slate-8"],main article button[class*="bg-slate-9"],
main article a[class*="bg-slate-7"],main article a[class*="bg-slate-8"],main article a[class*="bg-slate-9"],
main article button[class*="bg-blue-"],main article button[class*="bg-indigo-"],main article button[class*="bg-purple-"],
main article button[class*="bg-red-"],main article button[class*="bg-green-"],main article button[class*="bg-emerald-"],
main article button[class*="bg-teal-"],main article button[class*="bg-cyan-"],main article button[class*="bg-orange-"],
main article a[class*="bg-blue-"],main article a[class*="bg-indigo-"],main article a[class*="bg-purple-"],
main article a[class*="bg-red-"],main article a[class*="bg-green-"],main article a[class*="bg-emerald-"],
main article a[class*="bg-teal-"],main article a[class*="bg-cyan-"],main article a[class*="bg-orange-"]{
 color:#fff!important;
}
main article button[class*="bg-"] *,main article a[class*="bg-"] *{color:inherit!important}
`;
document.head.appendChild(css);

function initGuideShare(){
 const section=document.getElementById("yze-share-guide");
 if(!section||section.dataset.yzeShareReady==="true")return;
 section.dataset.yzeShareReady="true";
 const heading=section.querySelector("h3");
 const title=(document.querySelector("main article h1")||heading)?.textContent?.trim()||document.title;
 const url=location.href;
 const status=section.querySelector("[data-yze-share-status]");
 const encodedUrl=encodeURIComponent(url),encodedText=encodeURIComponent(title+" "+url);
 const links={
  whatsapp:"https://wa.me/?text="+encodedText,
  facebook:"https://www.facebook.com/sharer/sharer.php?u="+encodedUrl,
  x:"https://twitter.com/intent/tweet?text="+encodeURIComponent(title)+"&url="+encodedUrl
 };
 section.querySelectorAll("[data-yze-share]").forEach(control=>{
  const type=control.getAttribute("data-yze-share");
  if(links[type]){control.href=links[type];return;}
  if(type==="copy")control.addEventListener("click",async()=>{
   try{
    if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(url);
    else {const field=document.createElement("textarea");field.value=url;field.style.position="fixed";field.style.opacity="0";document.body.appendChild(field);field.select();const copied=document.execCommand("copy");field.remove();if(!copied)throw new Error("Copy unavailable");}
    control.innerHTML='<i class="fas fa-check mr-2" aria-hidden="true"></i>Copied!';
    if(status)status.textContent="Article link copied. You can now paste and share it.";
    setTimeout(()=>{control.innerHTML='<i class="fas fa-link mr-2" aria-hidden="true"></i>Copy link';},2200);
   }catch(error){if(status)status.textContent="Could not copy automatically. Please copy the page address from your browser.";}
  });
  if(type==="native")control.addEventListener("click",async()=>{
   if(navigator.share){try{await navigator.share({title,text:"Read this guide:",url});}catch(error){if(error.name!=="AbortError"&&status)status.textContent="Sharing was unavailable. Try WhatsApp, Facebook or X instead.";}}
   else if(status)status.textContent="Your browser does not support the share menu. Use one of the other share buttons.";
  });
 });
}
function initArticleMobileNav(){
 const nav=document.querySelector("nav.sticky.top-0");
 if(!nav||nav.querySelector("#mobile-menu-toggle,[aria-controls='mobile-menu']"))return;
 const row=nav.firstElementChild;
 if(!row)return;
 const brand=Array.from(row.children).find(el=>el.tagName==="A"&&el.querySelector("span,svg")||el.tagName==="A");
 const links=Array.from(row.children).find(el=>el.tagName==="DIV"&&el.querySelectorAll("a").length>=2);
 if(!brand||!links)return;
 row.classList.add("yze-article-nav-row");
 links.classList.add("yze-article-nav-links");
 const button=document.createElement("button");
 button.type="button";
 button.className="yze-article-nav-toggle";
 button.setAttribute("aria-label","Open navigation menu");
 button.setAttribute("aria-expanded","false");
 button.innerHTML='<i class="fas fa-bars" aria-hidden="true"></i>';
 button.addEventListener("click",()=>{
  const open=links.classList.toggle("yze-nav-open");
  button.setAttribute("aria-expanded",String(open));
  button.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");
  button.innerHTML=open?'<i class="fas fa-xmark" aria-hidden="true"></i>':'<i class="fas fa-bars" aria-hidden="true"></i>';
 });
 brand.after(button);
}
function init(){
 initArticleMobileNav();
 initGuideShare();
 const article=document.querySelector("main article"),content=article&&article.querySelector(".prose,.phish-copy,.cyber-copy,.story-copy,.article-copy,.article-content,.content"),h1=article&&article.querySelector("h1");
 if(!article||!content||!h1)return;

 const bar=document.createElement("div");
 bar.id="yze-reading-progress";bar.setAttribute("role","progressbar");bar.setAttribute("aria-label","Article reading progress");bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax","100");document.body.appendChild(bar);
 const progress=()=>{const rect=article.getBoundingClientRect(),total=Math.max(1,article.offsetHeight-innerHeight),value=Math.round(Math.min(1,Math.max(0,-rect.top)/total)*100);bar.style.width=value+"%";bar.setAttribute("aria-valuenow",String(value));};
 addEventListener("scroll",progress,{passive:true});addEventListener("resize",progress);progress();

 const count=(content.innerText||"").trim().split(/\s+/).filter(Boolean).length;
 const meta=document.createElement("div");meta.className="yze-reading-meta";
 const read=document.createElement("span");read.textContent="◷ "+Math.max(1,Math.ceil(count/220))+" min read";
 const words=document.createElement("span");words.textContent=count.toLocaleString()+" words";
 meta.append(read,words);
 const articleHeader=h1.closest("header");
 const byline=articleHeader||h1.parentElement;
 byline.after(meta);

 const tools=document.createElement("div");tools.className="yze-article-tools";tools.setAttribute("aria-label","Share article");
 const url=location.href,title=h1.textContent.trim();
 function addLink(label,href){const a=document.createElement("a");a.textContent=label;a.href=href;a.target="_blank";a.rel="noopener noreferrer";tools.appendChild(a);}
 addLink("WhatsApp","https://wa.me/?text="+encodeURIComponent(title+" "+url));
 addLink("Facebook","https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(url));
 addLink("X","https://twitter.com/intent/tweet?text="+encodeURIComponent(title)+"&url="+encodeURIComponent(url));
 const copy=document.createElement("button");copy.type="button";copy.textContent="Copy link";
 copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(url);copy.textContent="Link copied!";}catch(error){copy.textContent="Copy unavailable";}});
 tools.appendChild(copy);
 if(navigator.share){const share=document.createElement("button");share.type="button";share.textContent="Share";share.addEventListener("click",async()=>{try{await navigator.share({title,url});}catch(error){}});tools.appendChild(share);}
 meta.after(tools);

 const headings=Array.from(content.querySelectorAll("h2"));
 if(headings.length>=2){
  const toc=document.createElement("details");toc.className="yze-toc";
  const summary=document.createElement("summary");summary.textContent="In this article";
  const list=document.createElement("ol");
  headings.forEach((heading,index)=>{if(!heading.id)heading.id="yze-section-"+(index+1);const item=document.createElement("li"),link=document.createElement("a");link.href="#"+heading.id;link.textContent=heading.textContent.trim();item.appendChild(link);list.appendChild(item);});
  toc.append(summary,list);content.prepend(toc);
 }

 fetch("/articles.json").then(response=>response.ok?response.json():[]).then(items=>{
  if(!Array.isArray(items)||!items.length)return;
  const current=location.pathname.split("/").pop(),index=items.findIndex(item=>item.url===current);
  const currentItem=index>=0?items[index]:null;
  const sameCategory=currentItem?items.filter(item=>item.url!==current&&item.category===currentItem.category):[];
  const remaining=items.filter(item=>item.url!==current&& !sameCategory.some(match=>match.url===item.url));
  const picks=[...sameCategory,...remaining].slice(0,3);
  if(picks.length){
   const section=document.createElement("section");section.className="yze-related";section.setAttribute("aria-labelledby","yze-related-title");
   const heading=document.createElement("h2");heading.id="yze-related-title";heading.textContent="You may also like";
   const grid=document.createElement("div");grid.className="yze-related-grid";section.append(heading,grid);
   picks.forEach(item=>{const link=document.createElement("a");link.className="yze-related-card";link.href=item.url;const img=document.createElement("img");if(item.image)img.src=item.image;img.alt="";img.loading="lazy";img.decoding="async";const label=document.createElement("span");label.textContent=item.title||"Read article";link.append(img,label);grid.appendChild(link);});
   article.after(section);
  }
  if(index>=0){
   const previous=items[index+1],next=items[index-1];
   if(previous||next){
    const nav=document.createElement("nav");nav.className="yze-post-nav";nav.setAttribute("aria-label","Browse articles");
    const heading=document.createElement("h2");heading.textContent="Continue reading";
    const grid=document.createElement("div");grid.className="yze-post-nav-grid";
    [[previous,"← Previous article"],[next,"Next article →"]].forEach(([item,label])=>{if(!item)return;const link=document.createElement("a");link.className="yze-post-link";link.href=item.url;const small=document.createElement("small");small.textContent=label;const title=document.createElement("span");title.textContent=item.title||"Read article";link.append(small,title);grid.appendChild(link);});
    nav.append(heading,grid);const related=article.nextElementSibling;if(related&&related.classList.contains("yze-related"))related.after(nav);else article.after(nav);
   }
  }
 }).catch(()=>{});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
