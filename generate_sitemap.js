import fs from 'fs';
import path from 'path';

const CITIES = [
  "valence", "montelimar", "romans-sur-isere", "bourg-les-valence", "pierrelatte",
  "portes-les-valence", "livron-sur-drome", "crest", "saint-paul-trois-chateaux",
  "nyons", "loriol-sur-drome", "tain-l-hermitage", "etoile-sur-rhone", "donzere",
  "chabeuil", "saint-vallier", "die", "dieulefit", "privas", "aubenas",
  "guilherand-granges", "tournon-sur-rhone", "le-teil", "ruoms", "vals-les-bains",
  "vallon-pont-d-arc", "bourg-saint-andeol", "viviers", "la-voulte-sur-rhone",
  "annonay", "saint-peray", "charmes-sur-rhone", "cornas", "allex", "grane",
  "mirmande", "saulce-sur-rhone", "la-coucourde", "montboucher-sur-jabron",
  "chateauneuf-du-rhone", "malataverne", "allan", "espeluche", "montjoyer",
  "pont-de-l-isere", "chateauneuf-sur-isere", "saint-marcel-les-valence", "lamastre", "chatuzange-le-goubet", "alixan",
  "tulette", "suze-la-rousse", "joyeuse"
];

const BASE_URL = "https://www.winaud-artisan.fr";

const currentDate = new Date().toISOString().split('T')[0];

let sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n`;
sitemap += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

// Add Homepage
sitemap += `  <url>\n    <loc>${BASE_URL}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n`;

// Add Cities
CITIES.forEach(city => {
  sitemap += `  <url>\n    <loc>${BASE_URL}/villes/${city}</loc>\n    <lastmod>${currentDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
});

// To be updated when the Blog is fully generated
import { blogPosts } from './src/data/blogPosts.js';

blogPosts.forEach(post => {
  sitemap += `  <url>\n    <loc>${BASE_URL}/blog/${post.slug}</loc>\n    <lastmod>${post.date}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
});

sitemap += `</urlset>`;

// Write to public folder before build
fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemap);
console.log(`✅ Sitemap généré avec succès dans public/sitemap.xml - ${CITIES.length + blogPosts.length + 1} URLs créées.`);
