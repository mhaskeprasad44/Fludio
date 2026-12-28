import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'out');
const SITE_URL = 'https://www.fludio.in';
const TODAY = new Date().toISOString().slice(0, 10);
const PUB_DATE_ISO = `${TODAY}T00:00:00+05:30`;

function xmlEscape(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function assetExists(relUrl) {
  if (!relUrl || !relUrl.startsWith('/')) return false;
  return fs.existsSync(path.join(ROOT, 'public', decodeURIComponent(relUrl.slice(1))));
}

function absUrl(relUrl) {
  return `${SITE_URL}${encodeURI(relUrl)}`;
}

function loadHomepageVideos() {
  const hvRaw = fs.readFileSync(path.join(ROOT, 'src/data/homepageVideos.ts'), 'utf8');
  const list = [];
  const blockRegex =
    /\{\s*id:\s*'([^']+)',\s*vid:\s*'([^']+)',\s*poster:\s*'([^']+)',\s*badge:\s*'([^']+)',\s*category:\s*'([^']+)',\s*title:\s*'([^']+)',\s*loc:\s*'([^']+)',\s*spec:\s*'([^']+)',\s*desc:\s*'([^']+)',?\s*\}/g;
  for (const m of hvRaw.matchAll(blockRegex)) {
    list.push({
      id: m[1],
      vid: m[2],
      poster: m[3],
      badge: m[4],
      category: m[5],
      title: m[6],
      loc: m[7],
      spec: m[8],
      desc: m[9],
    });
  }
  return list;
}

function buildHtaccess() {
  const legacyAliases = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/legacyAliases.json'), 'utf8'));
  const aliasRedirects = Object.entries(legacyAliases)
    .map(
      ([oldSlug, canonicalSlug]) =>
        `  RewriteRule ^water-fountain-products/${oldSlug.replace(/\./g, '\\.')}/?$ https://www.fludio.in/water-fountain-products/${canonicalSlug}/ [L,R=301,NC]`
    )
    .join('\n');

  return `# Apache / LiteSpeed configuration for Hostinger Static Export (https://www.fludio.in)
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # 1. Force HTTPS and canonical www host (fludio.in -> www.fludio.in)
  RewriteCond %{HTTPS} !=on [OR]
  RewriteCond %{HTTP_HOST} ^fludio\\.in$ [NC]
  RewriteRule ^ https://www.fludio.in%{REQUEST_URI} [L,R=301]

  # 2. Block direct access to any raw non-public source folders if present
  RewriteRule ^Fountain\\ photo\\ and\\ videos(/.*)?$ - [F,L,NC]
  RewriteRule ^New\\ sites(/.*)?$ - [F,L,NC]

  # 3. 301 redirect legacy product aliases directly to canonical URLs (prevents GSC duplicate/alternate warnings)
${aliasRedirects}

  # 4. Enforce canonical trailing slash on all static page directories (matches Next.js trailingSlash: true + canonical + sitemap)
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteCond %{REQUEST_FILENAME}/index.html -f
  RewriteRule ^(.*[^/])$ https://www.fludio.in/$1/ [L,R=301]

  # 5. Serve existing files directly
  RewriteCond %{REQUEST_FILENAME} -f
  RewriteRule ^ - [L]
</IfModule>

# Enable Brotli & Gzip Compression for Fast Core Web Vitals
<IfModule mod_brotli.c>
  AddOutputFilterByType BROTLI_COMPRESS text/html text/plain text/xml text/css text/javascript application/javascript application/json application/xml image/svg+xml
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json application/xml image/svg+xml
</IfModule>

# Aggressive Immutable Caching for Hashed Next.js Assets & Media
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresDefault "access plus 1 month"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/avif "access plus 1 year"
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType video/mp4 "access plus 1 year"
  ExpiresByType video/webm "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
</IfModule>

<IfModule mod_headers.c>
  # Security Headers
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"

  # Immutable cache for hashed Next.js static bundles & fonts
  <FilesMatch "\\.(js|css|woff2|webp|avif|png|jpg|jpeg|svg|mp4|webm)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>

  # Always revalidate HTML pages so updates appear immediately
  <FilesMatch "\\.(html|htm)$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>
`;
}

function buildSitemap() {
  const products = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/products.json'), 'utf8'));
  const blogs = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/blogs.json'), 'utf8'));
  const slugMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/slugMap.json'), 'utf8'));
  const productMedia = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/productMedia.json'), 'utf8'));
  const regionalHubs = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/regionalHubs.json'), 'utf8'));
  const projects = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/projects.json'), 'utf8'));
  const services = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/services.json'), 'utf8'));
  const homepageVideos = loadHomepageVideos();

  const urlBlocks = [];
  let imageCount = 0;
  let videoCount = 0;

  const addUrl = ({ loc, changefreq = 'monthly', priority = '0.8', images = [], videos = [] }) => {
    const normalizedLoc = loc.endsWith('/') ? loc : `${loc}/`;
    const seenImgs = new Set();
    const seenVids = new Set();
    const lines = [
      '  <url>',
      `    <loc>${xmlEscape(normalizedLoc)}</loc>`,
      `    <lastmod>${TODAY}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
    ];
    for (const img of images) {
      if (!img || !img.loc || !assetExists(img.loc) || seenImgs.has(img.loc)) continue;
      seenImgs.add(img.loc);
      imageCount++;
      lines.push('    <image:image>');
      lines.push(`      <image:loc>${xmlEscape(absUrl(img.loc))}</image:loc>`);
      if (img.title) lines.push(`      <image:title>${xmlEscape(img.title)}</image:title>`);
      lines.push('    </image:image>');
    }
    for (const vid of videos) {
      if (!vid || !vid.contentLoc || !assetExists(vid.contentLoc) || seenVids.has(vid.contentLoc)) continue;
      const thumb = assetExists(vid.thumbnailLoc) ? vid.thumbnailLoc : '/images/hero-fountain-brand.webp';
      seenVids.add(vid.contentLoc);
      videoCount++;
      lines.push('    <video:video>');
      lines.push(`      <video:thumbnail_loc>${xmlEscape(absUrl(thumb))}</video:thumbnail_loc>`);
      lines.push(`      <video:title>${xmlEscape(vid.title)}</video:title>`);
      lines.push(`      <video:description>${xmlEscape(vid.description)}</video:description>`);
      lines.push(`      <video:content_loc>${xmlEscape(absUrl(vid.contentLoc))}</video:content_loc>`);
      lines.push(`      <video:publication_date>${PUB_DATE_ISO}</video:publication_date>`);
      lines.push('      <video:family_friendly>yes</video:family_friendly>');
      lines.push('    </video:video>');
    }
    lines.push('  </url>');
    urlBlocks.push(lines.join('\n'));
  };

  // Homepage
  addUrl({
    loc: `${SITE_URL}/`,
    changefreq: 'weekly',
    priority: '1.0',
    images: [
      { loc: '/images/hero-fountain-brand.webp', title: 'Fludio Musical Dancing Fountain India' },
      { loc: '/images/Fludio-Logo-Color.webp', title: 'Fludio Water Solutions Logo' },
      { loc: '/images/process/step-1-site-survey-planning.webp', title: 'Fountain Site Survey and Water Planning' },
      { loc: '/images/process/step-2-design-3d-preview.webp', title: 'Fountain Design Drawings and 3D Preview' },
      { loc: '/images/process/step-3-pune-factory-manufacturing.webp', title: 'Fludio Pune SS304L Fountain Factory Manufacturing' },
      { loc: '/images/process/step-4-installation-handover.webp', title: 'All-India Water Fountain Installation and Handover' },
      { loc: '/images/process/step-5-maintenance-spare-parts.webp', title: 'Musical Fountain Control Panel Maintenance and Spare Parts' },
      { loc: '/images/video-posters/interactive-sub-surface-jets.webp', title: 'Interactive Dry Deck Plaza Fountain with Waterproof IP68 Stainless Steel Underwater LED Lights' },
      { loc: '/images/realtime-products/fludio-high-volume-aerator-fountain-nozzle-03.jpeg', title: 'Fludio Floating Lake Aeration System in India' },
    ],
    videos: homepageVideos.map((v) => ({
      thumbnailLoc: v.poster,
      title: `${v.title} — ${v.loc}`,
      description: v.desc,
      contentLoc: v.vid,
    })),
  });

  // Core hubs
  addUrl({ loc: `${SITE_URL}/water-fountain-products`, changefreq: 'weekly', priority: '0.9' });
  addUrl({
    loc: `${SITE_URL}/fountain-design-installation-services`,
    changefreq: 'weekly',
    priority: '0.9',
    images: services.map((s) => ({ loc: s.imageUrl, title: s.title })),
  });
  addUrl({ loc: `${SITE_URL}/about-water-fountain-engineers`, changefreq: 'monthly', priority: '0.8' });
  addUrl({
    loc: `${SITE_URL}/water-fountain-projects-portfolio`,
    changefreq: 'weekly',
    priority: '0.9',
    images: projects.flatMap((p) =>
      (p.gallery && p.gallery.length ? p.gallery.slice(0, 4) : [p.imageUrl]).map((img) => ({
        loc: img,
        title: `${p.title} (${p.location})`,
      }))
    ),
    videos: homepageVideos.map((v) => ({
      thumbnailLoc: v.poster,
      title: `${v.title} — ${v.loc}`,
      description: v.desc,
      contentLoc: v.vid,
    })),
  });
  addUrl({ loc: `${SITE_URL}/fountain-engineering-blog`, changefreq: 'weekly', priority: '0.9' });
  addUrl({ loc: `${SITE_URL}/water-fountain-faqs`, changefreq: 'monthly', priority: '0.8' });
  addUrl({ loc: `${SITE_URL}/client-reviews-testimonials`, changefreq: 'monthly', priority: '0.8' });
  addUrl({ loc: `${SITE_URL}/contact-water-fountain-experts`, changefreq: 'monthly', priority: '0.8' });

  // Regional hubs
  for (const hub of regionalHubs) {
    addUrl({
      loc: `${SITE_URL}/${hub.path}`,
      changefreq: 'monthly',
      priority: '0.85',
      images: [{ loc: '/images/hero-fountain-brand.webp', title: hub.h1 }],
    });
  }

  // Canonical 37 products
  for (const p of products) {
    const slug = slugMap[p.id] || p.id;
    const media = productMedia[p.id] || [];
    const imgs = [{ loc: p.imageUrl, title: p.title }];
    const vids = [];
    for (const m of media) {
      if (m.type === 'video' && m.src) {
        vids.push({
          thumbnailLoc: m.poster || p.imageUrl,
          title: m.title || `${p.title} Live Site Demo`,
          description: p.description,
          contentLoc: m.src,
        });
      } else if (m.src) {
        imgs.push({ loc: m.src, title: m.title || p.title });
      }
    }
    addUrl({
      loc: `${SITE_URL}/water-fountain-products/${slug}`,
      changefreq: 'monthly',
      priority: '0.85',
      images: imgs.slice(0, 8),
      videos: vids.slice(0, 4),
    });
  }

  // All 95 blog articles
  for (const b of blogs) {
    addUrl({
      loc: `${SITE_URL}/fountain-engineering-blog/${b.id}`,
      changefreq: 'monthly',
      priority: '0.8',
      images: [{ loc: b.imageUrl, title: b.h1 || b.title }],
    });
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n` +
    urlBlocks.join('\n') +
    `\n</urlset>\n`;

  return { xml, urlCount: urlBlocks.length, imageCount, videoCount };
}

if (!fs.existsSync(OUT_DIR)) {
  console.error('out/ directory not found. Run `next build` first.');
  process.exit(1);
}

const HOSTINGER_HTACCESS = buildHtaccess();
fs.writeFileSync(path.join(OUT_DIR, '.htaccess'), HOSTINGER_HTACCESS, 'utf8');
fs.writeFileSync(path.join(ROOT, '.htaccess'), HOSTINGER_HTACCESS, 'utf8');

const { xml, urlCount, imageCount, videoCount } = buildSitemap();
fs.writeFileSync(path.join(OUT_DIR, 'sitemap.xml'), xml, 'utf8');
fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), xml, 'utf8');

console.log(
  `[postbuild] Wrote out/.htaccess and out/sitemap.xml (${urlCount} URLs, ${imageCount} images, ${videoCount} videos).`
);
