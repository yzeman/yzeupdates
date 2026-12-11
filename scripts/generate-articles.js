const fs = require("node:fs");
const path = require("node:path");
const root = process.cwd();
// Shared footer is applied to every generated article so site navigation stays consistent.
const sharedFooter = "<footer class=\"bg-gray-950 text-white py-12 sm:py-14\" aria-label=\"Site footer\">\n  <div class=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\">\n    <div class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 lg:gap-10\">\n      <div>\n        <a href=\"/\" class=\"inline-block text-xl font-bold tracking-tight font-inter mb-4\" aria-label=\"YzeUpdates home\">\n          <span class=\"text-blue-400\">Yze</span>Updates\n        </a>\n        <p class=\"text-gray-300 leading-7 font-roboto max-w-sm\">Practical technology guides, AI insights, digital tools, online safety advice, and useful resources for navigating the digital world.</p>\n      </div>\n      <nav aria-label=\"Quick links\">\n        <h2 class=\"text-base font-semibold mb-4\">Quick Links</h2>\n        <ul class=\"space-y-3\">\n          <li><a href=\"/\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Home</a></li>\n          <li><a href=\"/articles.html\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Articles</a></li>\n          <li><a href=\"/about.html\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">About</a></li>\n          <li><a href=\"/contact.html\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Contact</a></li>\n          <li><a href=\"/privacy.html\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Privacy Policy</a></li>\n        </ul>\n      </nav>\n      <nav aria-label=\"Article categories\">\n        <h2 class=\"text-base font-semibold mb-4\">Explore Topics</h2>\n        <ul class=\"space-y-3\">\n          <li><a href=\"/articles.html#money-making\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Money Making</a></li>\n          <li><a href=\"/articles.html#ai-technology\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">AI &amp; Technology</a></li>\n          <li><a href=\"/articles.html#technology\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Technology</a></li>\n          <li><a href=\"/articles.html#digital-tools\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Digital Tools</a></li>\n          <li><a href=\"/articles.html#scam-alert\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Online Safety</a></li>\n          <li><a href=\"/articles.html#hacking-tools\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Hacking Tools</a></li>\n          <li><a href=\"/articles.html#scam-alert\" class=\"text-gray-300 hover:text-white focus-visible:text-white transition-colors\">Scam Alert</a></li>\n        </ul>\n      </nav>\n      <div>\n        <h2 class=\"text-base font-semibold mb-4\">Follow YzeUpdates</h2>\n        <p class=\"text-gray-300 leading-6 mb-4\">Follow our channels for new guides and updates.</p>\n        <div class=\"flex items-center gap-4\">\n          <a href=\"https://x.com/oisreal80231?s=21\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"YzeUpdates on X\" class=\"text-gray-300 hover:text-white focus-visible:text-white text-xl transition-colors\"><svg viewBox=\"0 0 24 24\" class=\"w-5 h-5\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.967 6.817H1.681l7.73-8.835L1.254 2.25h6.826l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z\"/></svg></a>\n          <a href=\"https://www.facebook.com/share/1Fc4CNucQ8/?mibextid=wwXIfr\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"YzeUpdates on Facebook\" class=\"text-gray-300 hover:text-white focus-visible:text-white text-xl transition-colors\"><i class=\"fab fa-facebook-f\" aria-hidden=\"true\"></i></a>\n          <a href=\"https://youtube.com/@yzeupdates\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"YzeUpdates on YouTube\" class=\"text-gray-300 hover:text-white focus-visible:text-white text-xl transition-colors\"><i class=\"fab fa-youtube\" aria-hidden=\"true\"></i></a>\n          <a href=\"https://www.instagram.com/yzeupdates\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"YzeUpdates on Instagram\" class=\"text-gray-300 hover:text-white focus-visible:text-white text-xl transition-colors\"><i class=\"fab fa-instagram\" aria-hidden=\"true\"></i></a>\n        </div>\n      </div>\n    </div>\n    <div class=\"border-t border-gray-800 mt-10 pt-6 text-center\">\n      <p class=\"text-gray-300 text-sm font-roboto\">&copy; <span id=\"yze-footer-year\">2026</span> YzeUpdates. All rights reserved.</p>\n    </div>\n  </div>\n  <script>(function(){var year=document.getElementById('yze-footer-year');if(year)year.textContent=new Date().getFullYear();})();</script>\n</footer>";

const files = fs.readdirSync(root).filter((name) => /^article-.*\.html$/i.test(name));

// Use each article file's last meaningful Git change as a tie-breaker when several posts share the same calendar date.
const { execFileSync } = require("node:child_process");
const articleUpdatedAt = new Map(files.map((file) => {
  try {
    const timestamp = Number(execFileSync("git", ["log", "-1", "--format=%ct", "--", file], { encoding: "utf8" }).trim());
    return [file, timestamp || 0];
  } catch {
    return [file, 0];
  }
}));

function decodeHtml(value = "") {
  return value.replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">").replace(/&nbsp;/gi, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function cleanText(value = "") {
  return decodeHtml(value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")).trim();
}
function meta(html, key) {
  const patterns = [
    new RegExp('<meta\\s+[^>]*(?:property|name)="' + key + '"[^>]*content="([^"]*)"[^>]*>', "i"),
    new RegExp('<meta\\s+[^>]*content="([^"]*)"[^>]*(?:property|name)="' + key + '"[^>]*>', "i")
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match) return decodeHtml(match[1]).trim();
  }
  return "";
}
function firstMatch(html, pattern) {
  const match = html.match(pattern);
  return match ? cleanText(match[1]) : "";
}
function shortenAtWord(value, maxLength) {
  const text = cleanText(value);
  if (text.length <= maxLength) return text;
  let shortened = text.slice(0, maxLength + 1);
  const lastSpace = shortened.lastIndexOf(" ");
  if (lastSpace > Math.floor(maxLength * 0.6)) shortened = shortened.slice(0, lastSpace);
  else shortened = shortened.slice(0, maxLength);
  return shortened.replace(/[\s,;:–—-]+$/, "");
}
function makeSeoTitle(value) {
  const suffix = " | YzeUpdates";
  const core = cleanText(value).replace(/\s*[-|]\s*YzeUpdates\s*$/i, "").trim();
  return shortenAtWord(core, 60 - suffix.length) + suffix;
}
function setMetaContent(html, key, value) {
  const safeValue = String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return html.replace(/<meta\b[^>]*>/gi, (tag) => {
    const identity = tag.match(/\b(?:name|property)\s*=\s*(["'])(.*?)\1/i);
    if (!identity || identity[2].toLowerCase() !== key.toLowerCase()) return tag;
    return tag.replace(/\bcontent\s*=\s*(["']).*?\1/i, 'content="' + safeValue + '"');
  });
}
function makeSeoDescription(value) {
  const text = cleanText(value);
  if (text.length <= 160) return text;
  let shortened = shortenAtWord(text, 159);
  if (!/[.!?]$/.test(shortened)) shortened += ".";
  return shortened;
}
function normalizeHeadingLevels(html) {
  let previousLevel = 0;
  return html.replace(/<(h[1-6])(\b[^>]*)>([\s\S]*?)<\/\1>/gi, (full, tag, attributes, content) => {
    let level = Number(tag.slice(1));
    if (previousLevel && level > previousLevel + 1) level = previousLevel + 1;
    previousLevel = level;
    return "<h" + level + attributes + ">" + content + "</h" + level + ">";
  });
}
const categoryStyles = {
  "ai & technology": "bg-gradient-to-r from-purple-500 to-indigo-500",
  "ai and technology": "bg-gradient-to-r from-purple-500 to-indigo-500",
  "hacking tools": "bg-gradient-to-r from-red-600 to-orange-500",
  "digital tools": "bg-gradient-to-r from-blue-500 to-cyan-500",
  "technology": "bg-gradient-to-r from-blue-600 to-green-600",
  "money making": "bg-gradient-to-r from-green-500 to-teal-500",
  "scam alert": "bg-gradient-to-r from-red-600 to-rose-600"
};
const articles = files.map((file) => {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  const h1 = firstMatch(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const pageTitle = meta(html, "og:title") || firstMatch(html, /<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = (h1 || pageTitle || file.replace(/^article-/, "").replace(/\.html$/i, "").replace(/-/g, " "))
    .replace(/\s*[-|]\s*YzeUpdates\s*$/i, "").trim();
  // Read category metadata from the article itself, never from footer topic links.
  const articleContent = html.split(/<footer\b/i)[0];
  const categoryLink = articleContent.match(/<a\b[^>]*href=["\'](?:\.\/|\/)?articles\.html#([^"\']+)["\'][^>]*>([\s\S]*?)<\/a>/i);
  let category = (categoryLink ? cleanText(categoryLink[2]) : firstMatch(articleContent, /<div\b[^>]*class=["\'][^"\']*(?:category|text-sm bg-gradient)[^"\']*["\'][^>]*>([\s\S]*?)<\/div>/i)) || "Technology";
  if (/^ai\s*(?:&|and)?\s*technology$/i.test(category.replace(/\s+/g, " "))) category = "AI & Technology";
  const description = meta(html, "og:description") || meta(html, "description");
  const keywords = meta(html, "keywords");
  const image = meta(html, "og:image") ||
    ((html.match(/<article\b[\s\S]{0,6000}?<img\b[^>]*src=["']([^"']+)["']/i) || [])[1]) ||
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800";
  const date = firstMatch(html, /fa-calendar(?:-alt)?[^>]*>[\s\S]*?<\/i>\s*([^<]{4,30})/i);
  const ratingMatch = html.match(/"ratingValue"\s*:\s*"?([1-5](?:\.\d+)?)"?/i) || html.match(/class=["'][^"']*rating[^"']*["'][^>]*>\s*([1-5](?:\.\d+)?)/i);
  const rating = ratingMatch ? Number(ratingMatch[1]) : null;
  return {
    title, excerpt: description || "Read the latest update: " + title + ".",
    category, categoryClass: categoryStyles[category.toLowerCase()] || "bg-gradient-to-r from-blue-500 to-cyan-500",
    keywords, date, rating, image, priority: Number(meta(html, "article-priority")) || 0, url: file
  };
});
articles.sort((a, b) => {
  const parseDate = (value) => {
    const match = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return match ? new Date(+match[3], +match[2] - 1, +match[1]).getTime() : 0;
  };
  return parseDate(b.date) - parseDate(a.date) || (articleUpdatedAt.get(b.url) || 0) - (articleUpdatedAt.get(a.url) || 0) || (b.priority || 0) - (a.priority || 0) || a.title.localeCompare(b.title);
});
fs.writeFileSync(path.join(root, "articles.json"), JSON.stringify(articles, null, 2) + "\n");
console.log("Generated articles.json with " + articles.length + " article pages.");

// Keep the article directory crawlable without JavaScript by writing the same
// article cards into the initial HTML. The client-side search still hydrates
// and filters this grid after articles.json loads successfully.
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}
function renderStaticArticleCard(article) {
  const title = escapeHtml(article.title);
  const image = escapeHtml(article.image);
  const category = escapeHtml(article.category);
  const categoryClass = escapeHtml(article.categoryClass);
  const excerpt = escapeHtml(article.excerpt);
  const date = escapeHtml(article.date || "");
  const url = escapeHtml(article.url);
  const rating = '<span class="text-gray-500 text-sm" data-yze-rating="1" data-article-slug="' + escapeHtml(article.url.replace(/\\.html$/i, "")) + '">No rating yet</span>';
  return [
    '<article class="article-card">',
    '  <div class="h-48 overflow-hidden"><img src="' + image + '" alt="' + title + '" width="480" height="192" loading="lazy" decoding="async" class="w-full h-full object-cover"></div>',
    '  <div class="p-6">',
    '    <div class="category-badge text-white ' + categoryClass + ' inline-block mb-3">' + category + '</div>',
    '    <h3 class="text-xl font-bold mb-3 text-gray-800 font-inter">' + title + '</h3>',
    '    <p class="text-gray-600 mb-4 font-roboto">' + excerpt + '</p>',
    '    <div class="flex justify-between items-center text-sm text-gray-500 mb-4"><span>YzeUpdates</span><span>' + date + '</span></div>',
    '    <div class="flex justify-between items-center"><div class="flex items-center">' + rating + '</div>',
    '      <a href="' + url + '" class="article-read-link">Read <span class="sr-only">' + title + '</span> <i class="fas fa-arrow-right ml-1" aria-hidden="true"></i></a>',
    '    </div>',
    '  </div>',
    '</article>'
  ].join("\n");
}
const articlesPagePath = path.join(root, "articles.html");
if (fs.existsSync(articlesPagePath)) {
  let articlesPage = fs.readFileSync(articlesPagePath, "utf8");
  const marker = "<!-- YZEUPDATES_STATIC_ARTICLE_CARDS -->";
  if (articlesPage.includes(marker)) {
    const endMarker = "<!-- /YZEUPDATES_STATIC_ARTICLE_CARDS -->";
    const staticCards = articles.map(renderStaticArticleCard).join("\n");
    const startIndex = articlesPage.indexOf(marker) + marker.length;
    let endIndex = articlesPage.indexOf(endMarker, startIndex);

    // Older generator versions appended cards on every run. If no end marker
    // exists yet, find the article-grid closing tag before the no-results panel
    // and replace the entire legacy generated section in one pass.
    if (endIndex === -1) {
      const noResultsIndex = articlesPage.indexOf('<div id="no-results"', startIndex);
      endIndex = noResultsIndex === -1 ? -1 : articlesPage.lastIndexOf("</div>", noResultsIndex);
    }

    if (endIndex !== -1) {
      articlesPage = articlesPage.slice(0, startIndex) + "\n" +
        staticCards + "\n" + endMarker + "\n" +
        articlesPage.slice(endIndex);
      fs.writeFileSync(articlesPagePath, articlesPage);
      console.log("Replaced generated article cards with " + articles.length + " current cards.");
    } else {
      console.warn("Could not locate the end of the generated article-card section; articles.html was not modified.");
    }
  } else {
    console.warn("Static article-card marker missing; articles.html was not modified.");
  }
}

 
// Keep search-engine discovery files in sync with the actual published pages.
const siteUrl = "https://yzeupdates.onrender.com";
const publicPages = ["/", "/articles.html", "/about.html", ...files.map((file) => "/" + file)];
const uniquePages = [...new Set(publicPages)];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniquePages.map((page) => "  <url><loc>" + siteUrl + page + "</loc></url>"),
  '</urlset>'
].join("\n") + "\n";
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(root, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + siteUrl + "/sitemap.xml\n");
console.log("Generated sitemap.xml with " + uniquePages.length + " public URLs and robots.txt.");


// Add static BlogPosting structured data to each article and align its canonical
// URL with the currently active Render preview domain.
for (const file of files) {
  const filePath = path.join(root, file);
  let html = fs.readFileSync(filePath, "utf8");
  html = /<footer\b[\s\S]*?<\/footer>/i.test(html)
    ? html.replace(/<footer\b[\s\S]*?<\/footer>/i, sharedFooter)
    : html.replace(/<\/body>/i, sharedFooter + "\n</body>");
  // Keep the Monetag zone installed on every article page, including newly generated articles.
  if (!html.includes('<script src="https://quge5.com/88/tag.min.js" data-zone="319989" async data-cfasync="false"></script>')) {
    html = html.replace(/<\/head>/i, '<script src="https://quge5.com/88/tag.min.js" data-zone="319989" async data-cfasync="false"></script>\n</head>');
  }
  const canonicalUrl = siteUrl + "/" + file;
  const sourceTitle = firstMatch(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || meta(html, "og:title") || firstMatch(html, /<title\b[^>]*>([\s\S]*?)<\/title>/i) || file;
  const title = makeSeoTitle(sourceTitle);
  const description = makeSeoDescription(meta(html, "description") || meta(html, "og:description"));
  html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, "<title>" + title.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</title>");
  html = setMetaContent(html, "og:title", title);
  if (description) {
    html = setMetaContent(html, "description", description);
    html = setMetaContent(html, "og:description", description);
  }
  html = normalizeHeadingLevels(html);
  const image = meta(html, "og:image");
  const articleDate = firstMatch(html, /fa-calendar(?:-alt)?[^>]*>[\s\S]*?<\/i>\s*([^<]{4,30})/i);
  const dateMatch = articleDate.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": { "@type": "WebPage", "@id": canonicalUrl },
    "headline": title.replace(/\s*[-|]\s*YzeUpdates\s*$/i, "").trim(),
    "description": description || undefined,
    "image": image || undefined,
    "author": { "@type": "Organization", "name": "YzeUpdates" },
    "publisher": { "@type": "Organization", "name": "YzeUpdates" }
  };
  if (dateMatch) {
    schema.datePublished = new Date(+dateMatch[3], +dateMatch[2] - 1, +dateMatch[1]).toISOString().slice(0, 10);
  }
  for (const key of Object.keys(schema)) if (schema[key] === undefined) delete schema[key];
  const block = '<!-- YZEUPDATES_ARTICLE_SCHEMA -->\n<script type="application/ld+json">\n' +
    JSON.stringify(schema, null, 2) + '\n</script>';
  if (/<link\s+rel=["']canonical["']/i.test(html)) {
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, '<link rel="canonical" href="' + canonicalUrl + '">');
  } else {
    html = html.replace(/<head[^>]*>/i, (head) => head + '\n<link rel="canonical" href="' + canonicalUrl + '">');
  }
  if (/<meta\s+property=["']og:url["']/i.test(html)) {
    html = html.replace(/<meta\s+property=["']og:url["'][^>]*>/i, '<meta property="og:url" content="' + canonicalUrl + '">');
  } else {
    html = html.replace(/<head[^>]*>/i, (head) => head + '\n<meta property="og:url" content="' + canonicalUrl + '">');
  }
  if (/<!-- YZEUPDATES_ARTICLE_SCHEMA -->[\s\S]*?<\/script>/i.test(html)) {
    html = html.replace(/<!-- YZEUPDATES_ARTICLE_SCHEMA -->[\s\S]*?<\/script>/i, block);
  } else {
    html = html.replace(/<\/head>/i, block + '\n</head>');
  }
  html = html.replace(/https:\/\/yzeupdates\.lat/gi, siteUrl);
  // Load shared reading-experience enhancements without changing article-specific scripts.
  const enhancementScript = '<script src="/article-enhancements.js" defer></script>';
  if (!html.includes('/article-enhancements.js')) {
    html = html.replace(/<\/body>/i, enhancementScript + '\n</body>');
  }
  const ratingsScript = '<script src="/article-ratings.js" defer></script>';
  if (!html.includes('/article-ratings.js')) {
    html = html.replace(/<\/body>/i, ratingsScript + '\n</body>');
  }
  fs.writeFileSync(filePath, html);
}
console.log("Added BlogPosting structured data and preview-domain canonical URLs to " + files.length + " articles.");

// Retry catalogue generation after shared footer rollout.
// Reader ratings are loaded by article-ratings.js on every article and the catalogue.
