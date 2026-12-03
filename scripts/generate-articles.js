const fs = require("node:fs");
const path = require("node:path");
const root = process.cwd();
const files = fs.readdirSync(root).filter((name) => /^article-.*\.html$/i.test(name));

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
  const categoryLink = html.match(/<a\b[^>]*href=["']articles\.html#([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
  let category = (categoryLink ? cleanText(categoryLink[2]) : firstMatch(html, /<div\b[^>]*class=["'][^"']*(?:category|text-sm bg-gradient)[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)) || "Technology";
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
    keywords, date, rating, image, url: file
  };
});
articles.sort((a, b) => {
  const parseDate = (value) => {
    const match = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return match ? new Date(+match[3], +match[2] - 1, +match[1]).getTime() : 0;
  };
  return parseDate(b.date) - parseDate(a.date) || a.title.localeCompare(b.title);
});
fs.writeFileSync(path.join(root, "articles.json"), JSON.stringify(articles, null, 2) + "\n");
console.log("Generated articles.json with " + articles.length + " article pages.");
\n\n// Keep search-engine discovery files in sync with the actual published pages.\nconst siteUrl = "https://yzeupdates.lat";\nconst publicPages = ["/", "/articles.html", "/about.html", ...files.map((file) => "/" + file)];\nconst uniquePages = [...new Set(publicPages)];\nconst sitemap = [\n  '<?xml version="1.0" encoding="UTF-8"?>',\n  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',\n  ...uniquePages.map((page) => "  <url><loc>" + siteUrl + page + "</loc></url>"),\n  '</urlset>'\n].join("\\n") + "\\n";\nfs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);\nfs.writeFileSync(path.join(root, "robots.txt"), "User-agent: *\\nAllow: /\\n\\nSitemap: " + siteUrl + "/sitemap.xml\\n");\nconsole.log("Generated sitemap.xml with " + uniquePages.length + " public URLs and robots.txt.");\n