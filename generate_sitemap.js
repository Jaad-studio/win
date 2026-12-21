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
  "tulette", "suze-la-rousse", "joyeuse", "beaumont-les-valence", "rochemaure", "cruas",
  "saint-donat-sur-l-herbasse", "boffres", "saint-jean-de-muzols", "bourg-de-peage", "le-pouzin", "saint-rambert-d-albon", "saint-agreve", "les-vans", "le-cheylard",
  "la-begude-de-mazenc", "chomerac", "rochegude", "davezieux", "grignan", "peaugres",
  "mercurol-veaunes", "saint-jean-en-royans", "mours-saint-eusebe",
  "la-roche-de-glun", "buis-les-baronnies", "vernoux-en-vivarais",
  "montmeyran", "vogue", "clerieux", "soyons", "saillans", "largentiere",
  "chateauneuf-de-galaure", "vassieux-en-vercors", "les-oillieres",
  "marsanne", "baix", "coux",
  "montelier", "upie", "saint-marcel-d-ardeche",
  "albon", "boucieu-le-roi", "satillieu",
  "cliousclat", "la-laupie", "condillac",
  "anneyron", "mirabel-aux-baronnies", "saint-etienne-de-fontbellon",
  "merindol-les-oliviers", "saint-marcel-les-sauzet", "chateauneuf-de-bordette",
  "valgorge", "saint-romain-de-lerps", "taulignan",
  "valaurie", "mirabel-et-blacons", "saint-sauveur-de-montagut",
  "crozes-hermitage", "saint-barthelemy-le-plane", "saint-jean-de-galaure",
  "charmes-sur-l-herbasse", "alboussiere",
  "aouste-sur-sye", "beauchastel",
  "eurre", "toulaud",
  "beauvallon", "saint-georges-les-bains",
  "malissard", "mauves",
  "montvendre", "saint-laurent-du-pape",
  "charpey", "flaviac",
  "peyrins", "meysse"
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
