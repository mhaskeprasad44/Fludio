const {
  renderSpecifierResources,
  renderEngineeringCertifications,
  renderServicesHubContent,
  renderAboutHubContent,
  renderProjectsHubContent,
  renderFaqsHubContent,
  renderContactHubContent,
  renderProductsHubContent
} = require('./hub_renderers.cjs');
const fs = require('fs');
const path = require('path');

const products = JSON.parse(fs.readFileSync('extracted_products.json', 'utf8'));
const PRODUCT_MEDIA = JSON.parse(fs.readFileSync(path.join(__dirname, 'product_media_data.json'), 'utf8'));

const reviews = [
  {
    id: "gmb-1",
    author: "Prajakta Bharne",
    role: "Commercial Infrastructure Partner",
    location: "Pune, Maharashtra",
    avatarText: "PB",
    rating: 5,
    date: "9 months ago",
    text: "They handled our lake aerator and fountain system project very efficiently. Site inspection, planning, installation, and commissioning were done professionally. After installation, they also provided good after-sales support. Reliable company for large water projects.",
    projectTag: "Lake Aerator & Fountain System",
    source: "google"
  },
  {
    id: "gmb-2",
    author: "Mule Snehal Dnyaneshwar",
    role: "Architecture & Landscape Consultant",
    location: "Pune, Maharashtra",
    avatarText: "MS",
    rating: 5,
    date: "9 months ago",
    text: "I collaborated with them for a luxury home project including sheetfall fountain and landscape lighting. Their technical knowledge and practical suggestions helped improve the final output. They maintained proper timelines and delivered premium quality work. Client was extremely happy. Strongly recommended.",
    projectTag: "Sheetfall Fountain & Lighting",
    source: "google"
  },
  {
    id: "gmb-3",
    author: "Rohit Patil",
    role: "Private Residence Client",
    location: "Pune, Maharashtra",
    avatarText: "RP",
    rating: 5,
    date: "9 months ago",
    text: "Very good service and quality work. They installed sheetfall water fountain at my home perfectly. Team was supportive till completion. Highly recommended.",
    projectTag: "Sheetfall Water Fountain",
    source: "google"
  },
  {
    id: "gmb-4",
    author: "Yash Chavan",
    role: "Corporate Project Lead",
    location: "Pune, Maharashtra",
    avatarText: "YC",
    rating: 5,
    date: "9 months ago",
    text: "Our company assigned them for a musical fountain installation. From design discussion to final testing, their team supported us at every stage. They used high-quality waterproof LED lights and durable fountain equipment. Project was completed on time without any issues. Very trustworthy and professional service.",
    projectTag: "Musical Fountain Installation",
    source: "google"
  },
  {
    id: "gmb-5",
    author: "Siddhant Dombe",
    role: "Engineering Infrastructure Coordinator",
    location: "Pune / Mumbai, Maharashtra",
    avatarText: "SD",
    rating: 5,
    date: "9 months ago",
    text: "We hired them for complete water feature solutions including musical fountain, LED lighting, and control systems. Their team worked closely with our engineers and contractors. Materials used were high quality and installation was neat. They also provided proper training and maintenance guidance. Overall, excellent experience and long-term partner.",
    projectTag: "Turnkey Water Features",
    source: "google"
  },
  {
    id: "gmb-6",
    author: "Ganesh Kadam",
    role: "Municipal Works Contractor",
    location: "Pune Metropolitan Area",
    avatarText: "GK",
    rating: 5,
    date: "Verified Google Review",
    text: "Procured stainless steel 304L fountain equipment, precision nozzles, and IP68 submersible LED spotlights directly from their Narhe industrial workshop. Exceptional fabrication standards, zero leakage issues, and smooth coordination.",
    projectTag: "Fountain Hardware & IP68 LEDs",
    source: "google"
  },
  {
    id: "gmb-7",
    author: "Vikas Shinde",
    role: "Resort Infrastructure Manager",
    location: "Maharashtra",
    avatarText: "VS",
    rating: 5,
    date: "Verified Google Review",
    text: "Fludio provided turnkey installation of interactive water features and decorative fountain nozzles for our hospitality campus. Clean hydraulic engineering, reliable automation, and prompt support.",
    projectTag: "Resort Interactive Features",
    source: "google"
  },
  {
    id: "gmb-8",
    author: "Mahesh Deshmukh",
    role: "Township Plaza Project Engineer",
    location: "Pune, Maharashtra",
    avatarText: "MD",
    rating: 5,
    date: "Verified Google Review",
    text: "Great experience working with Fludio Water Solutions for our township dry deck plaza fountain. Fast delivery, professional on-site hydraulic testing, and top-tier customer guidance.",
    projectTag: "Dry Deck Plaza Fountain",
    source: "google"
  }
];

const blogs = JSON.parse(fs.readFileSync('extracted_blogs.json', 'utf8'));

const Fh = {
  "underwater-light": "ip68-underwater-led-spotlight",
  "ring-light": "donut-nozzle-submersible-ring-light",
  "nozzles": "architectural-fountain-nozzles",
  "aerators": "floating-lake-aerator-series",
  "multi-nozzles": "multidirectional-dancing-fountain-nozzles",
  "panels": "dmx512-musical-fountain-control-panel",
  "sheetfall": "architectural-waterfall-sheetfall-cascade",
  "laminar-jet": "laminar-flow-jumping-jets",
  "dry-deck-jet": "interactive-dry-deck-solenoid-jet",
  "static-tiered": "classic-tiered-architectural-fountain",
  "digital-water-curtain": "interactive-digital-water-curtain"
};

const PRODUCT_PRICES = {
  "underwater-light": { low: "2800", high: "18500" },
  "ring-light": { low: "4200", high: "22000" },
  "nozzles": { low: "950", high: "45000" },
  "aerators": { low: "45000", high: "280000" },
  "multi-nozzles": { low: "28000", high: "185000" },
  "panels": { low: "65000", high: "550000" },
  "sheetfall": { low: "6500", high: "75000" },
  "laminar-jet": { low: "28000", high: "145000" },
  "dry-deck-jet": { low: "18000", high: "95000" },
  "static-tiered": { low: "55000", high: "480000" },
  "digital-water-curtain": { low: "280000", high: "1850000" },
  "musical-dancing-fountain": { low: "450000", high: "4500000" },
  "water-screen-projection": { low: "650000", high: "3800000" },
  "solar-floating-lake-aerator": { low: "165000", high: "620000" },
  "sequencing-wave-chaser-fountain": { low: "145000", high: "950000" },
  "fiber-frp-decorative-fountain": { low: "18000", high: "185000" },
  "frothy-foam-geyser-fountain": { low: "3200", high: "28000" },
  "mushroom-bell-dome-fountain": { low: "2400", high: "16500" },
  "high-pressure-mist-cooling-fountain": { low: "48000", high: "350000" },
  "comet-single-jet-precision-nozzle": { low: "950", high: "8500" },
  "cascade-frothy-column-nozzle": { low: "3200", high: "24000" },
  "fan-jet-wide-angle-nozzle": { low: "1800", high: "12500" },
  "butterfly-pattern-fountain-nozzle": { low: "2600", high: "14000" },
  "flower-bloom-tiered-nozzle": { low: "2800", high: "18000" },
  "center-shooter-high-thrust-jet": { low: "6500", high: "68000" },
  "high-volume-aerator-nozzle": { low: "3500", high: "32000" },
  "stainless-steel-ring-fountain-manifold": { low: "24000", high: "265000" },
  "decorative-landscape-ambient-led-lighting": { low: "2200", high: "28000" },
  "dmx512-musical-fountain-controller": { low: "45000", high: "380000" },
  "stainless-steel-waterfall-weir-trough": { low: "6800", high: "65000" },
  "ss-water-body-integrated-trough": { low: "32000", high: "240000" },
  "solar-submersible-fountain-pump": { low: "42000", high: "320000" },
  "floating-wetland-plant-islands": { low: "18000", high: "240000" },
  "frp-architectural-fountain-sculptures": { low: "45000", high: "650000" },
  "solid-water-column-fountains": { low: "65000", high: "420000" },
  "diamond-cluster-fountain-nozzle": { low: "4500", high: "24000" },
  "rotating-windmill-fountain-nozzle": { low: "3800", high: "18500" }
};


function getNormalizedCategory(p) {
  const c = (p.category || '').toLowerCase();
  const id = p.id;
  if (id === 'panels' || id.includes('controller') || id.includes('trough') || id.includes('pump') || c === 'accessories') return 'accessories';
  if (c === 'lights' || id.includes('light') || id.includes('spot')) return 'lights';
  if (c === 'nozzles' || id.includes('nozzle') || (id.includes('jet') && !id.includes('laminar') && !id.includes('dry')) || id.includes('manifold')) return 'nozzles';
  return 'fountain';
}

function ensureDirSync(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const COMMON_HEAD_SCRIPTS = `
    <!-- Preconnect to Google Fonts for Core Web Vitals -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-MV4WMJGG');</script>
    <!-- End Google Tag Manager -->

    <!-- Microsoft Clarity -->
    <script type="text/javascript">
        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "ykat9pylsm");
    </script>
    <!-- End Microsoft Clarity -->

    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="author" content="Fludio Water Solutions" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

    <!-- Local SEO & Geo Targeting (Pune, Mumbai, Maharashtra, India) -->
    <meta name="geo.region" content="IN-MH" />
    <meta name="geo.placename" content="Pune, Mumbai, Maharashtra, India" />
    <meta name="geo.position" content="18.4485;73.8242" />
    <meta name="ICBM" content="18.4485, 73.8242" />

    <!-- Favicon & Icons -->
    <link rel="icon" type="image/webp" href="/images/Fludio-Logo-Color.webp" />
    <link rel="apple-touch-icon" href="/images/Fludio-Logo-Color.webp" />

    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-9MLEYXELL7"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-9MLEYXELL7', { send_page_view: true });
    </script>
    <script type="module" crossorigin src="/assets/index-D7xK9mP2.js?v=20261128-seo"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-CCiPlLJO.css">
`;

const SHARED_ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.fludio.in/#organization",
  "name": "Fludio Water Solutions",
  "url": "https://www.fludio.in",
  "logo": "https://www.fludio.in/images/Fludio-Logo-Color.webp",
  "image": "https://www.fludio.in/images/Fludio-Logo-Color.webp",
  "email": "info@fludio.in",
  "telephone": "+918530753091",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Sr.no 38/1, Shed No.6, Khedekar Industrial Estate, Narhe Dhayari Road",
    "addressLocality": "Pune",
    "addressRegion": "Maharashtra",
    "postalCode": "411041",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://www.facebook.com/fludio",
    "https://www.instagram.com/fludio.in",
    "https://www.linkedin.com/company/fludio"
  ]
};

const SHARED_LOCAL_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.fludio.in/#localbusiness",
  "name": "Fludio Water Solutions",
  "url": "https://www.fludio.in",
  "image": "https://www.fludio.in/images/Fludio-Logo-Color.webp",
  "telephone": "+918530753091",
  "email": "info@fludio.in",
  "priceRange": "\u20B9\u20B9\u20B9",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "24",
    "bestRating": "5",
    "worstRating": "1"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Sr.no 38/1, Shed No.6, Khedekar Industrial Estate, Narhe Dhayari Road",
    "addressLocality": "Pune",
    "addressRegion": "Maharashtra",
    "postalCode": "411041",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 18.4485,
    "longitude": 73.8242
  },
  "areaServed": [
    { "@type": "Country", "name": "India" },
    { "@type": "State", "name": "Maharashtra" },
    { "@type": "City", "name": "Pune" },
    { "@type": "City", "name": "Mumbai" },
    { "@type": "City", "name": "Bengaluru" },
    { "@type": "City", "name": "Delhi" }
  ]
};

const ICON_PHONE_LINE = `<svg class="w-4 h-4 text-cyan-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
const ICON_MSG_LINE = `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
const ICON_SHIELD_LINE = `<svg class="w-5 h-5 text-cyan-700 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
const ICON_PIN_LINE = `<svg class="w-5 h-5 text-cyan-700 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;
const ICON_DOC_LINE = `<svg class="w-4 h-4 text-cyan-700 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
const ICON_CHECK_LINE = `<svg class="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;

function renderNav() {
  return `
    <header class="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <div class="flex items-center">
            <a href="/" class="flex items-center gap-3">
              <img src="/images/Fludio-Logo-Color.webp" alt="Fludio Water Solutions" class="h-12 w-auto" width="180" height="48" fetchpriority="high" />
            </a>
          </div>
          <nav class="hidden md:flex space-x-6 text-sm font-medium text-slate-700">
            <a href="/water-fountain-products" class="hover:text-cyan-600 transition-colors">Products</a>
            <a href="/fountain-design-installation-services" class="hover:text-cyan-600 transition-colors">Services</a>
            <a href="/about-water-fountain-engineers" class="hover:text-cyan-600 transition-colors">About Us</a>
            <a href="/water-fountain-projects-portfolio" class="hover:text-cyan-600 transition-colors">Portfolio</a>
            <a href="/fountain-engineering-blog" class="hover:text-cyan-600 transition-colors">Engineering Blog</a>
            <a href="/water-fountain-faqs" class="hover:text-cyan-600 transition-colors">FAQs</a>
            <a href="/contact-water-fountain-experts" class="hover:text-cyan-600 transition-colors">Contact</a>
          </nav>
          <div class="flex items-center gap-4">
            <a href="tel:+918530753091" class="hidden lg:flex items-center gap-2 text-sm font-semibold text-slate-800">
              ${ICON_PHONE_LINE} +91 85307 53091
            </a>
            <a href="https://wa.me/918530753091?text=Hi%20Fludio%20Water%20Solutions,%20I%20would%20like%20to%20request%20a%20technical%20quote." target="_blank" rel="noopener noreferrer" class="bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-md transition-all">
              Request Quote
            </a>
          </div>
        </div>
      </div>
    </header>
  `;
}

function renderFooter() {
  return `
    <!-- Signature Fludio Architectural Footer -->
    <footer class="w-full bg-gradient-to-b from-[#001f2c] via-[#001620] to-[#000e15] border-t border-cyan-500/25 text-slate-200 pt-16 mt-auto relative shadow-2xl">
      <div class="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto px-5 md:px-16">
        <div class="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12 border-b border-white/10 pb-12">
          <div class="max-w-md">
            <a href="/" class="flex items-center mb-6 group text-left" aria-label="Fludio Home">
              <img src="/images/Fludio-Logo-Color.webp" alt="Fludio Water Solutions Logo" class="h-10 w-auto brightness-200 group-hover:scale-105 transition-transform" width="120" height="38" loading="lazy" />
            </a>
            <p class="font-body text-sm text-slate-300 leading-relaxed mb-6">
              Fludio Water Solutions is India's leading fountain solutions company and musical fountain manufacturer. We provide turnkey architectural water features, dynamic DMX 512 choreography, and certified IP68 304L underwater lighting arrays PAN INDIA.
            </p>
            <div class="flex items-center gap-3">
              <button type="button" class="w-10 h-10 rounded-xl bg-white/10 hover:bg-cyan-400 hover:text-slate-950 text-slate-200 border border-white/15 flex items-center justify-center transition-all duration-300 transform active:scale-95 cursor-pointer shadow-xs" title="Share website link" onclick="navigator.clipboard &amp;&amp; navigator.clipboard.writeText(window.location.href); alert('Fludio link copied to clipboard!');">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
              </button>
              <a href="/contact" class="w-10 h-10 rounded-xl bg-white/10 hover:bg-cyan-400 hover:text-slate-950 text-slate-200 border border-white/15 flex items-center justify-center transition-all duration-300 transform active:scale-95 cursor-pointer shadow-xs" title="Contact mail link">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </a>
            </div>
          </div>

          <div class="bg-gradient-to-br from-[#003140] to-[#001c26] p-6 sm:p-7 rounded-2xl border border-cyan-400/25 w-full lg:w-auto min-w-[320px] shadow-2xl flex flex-col justify-between">
            <h3 class="font-headline text-lg font-bold mb-2 text-white flex items-center gap-2">
              <svg class="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              Ready to Start a Project?
            </h3>
            <p class="font-body text-xs text-slate-300 mb-6 leading-relaxed max-w-xs">
              Consult directly with our Pune hydraulic engineering room for custom fountain choreography, nozzles, and plumbing drawings.
            </p>
            <a href="/contact" class="w-full py-3.5 px-5 bg-cyan-400 hover:bg-white text-slate-950 font-body text-sm font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-cyan-400/20 active:scale-95 cursor-pointer group">
              <span>Request a Custom Quote</span>
              <svg class="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          <div>
            <h4 class="font-headline text-xs font-bold uppercase tracking-widest text-cyan-400 mb-6 flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Precision Products
            </h4>
            <ul class="flex flex-col gap-2.5">
              <li><a href="/water-fountain-products/ip68-underwater-led-spotlight" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">IP68 304L LED Spotlight</a></li>
              <li><a href="/water-fountain-products/donut-nozzle-submersible-ring-light" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Donut Nozzle Ring Light</a></li>
              <li><a href="/water-fountain-products/architectural-fountain-nozzles" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">All Types Fountain Nozzles</a></li>
              <li><a href="/water-fountain-products/multidirectional-dancing-fountain-nozzles" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Multidirection Dancing Nozzles</a></li>
              <li><a href="/water-fountain-products/dmx512-musical-fountain-control-panel" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">DMX 512 Control Panels</a></li>
              <li><a href="/water-fountain-products/architectural-waterfall-sheetfall-cascade" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Wall Sheetfall Cascades</a></li>
              <li><a href="/water-fountain-products/interactive-dry-deck-solenoid-jet" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Interactive Dry Deck Jets</a></li>
              <li><a href="/water-fountain-products/laminar-flow-jumping-jets" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Laminar Flow Jumping Jets</a></li>
              <li><a href="/water-fountain-products/floating-lake-aerator-series" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Floating Lake Aerators</a></li>
              <li><a href="/water-fountain-products/interactive-digital-water-curtain" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Digital Water Curtains</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-headline text-xs font-bold uppercase tracking-widest text-cyan-400 mb-6 flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Turnkey Services
            </h4>
            <ul class="flex flex-col gap-3">
              <li><a href="/fountain-design-installation-services" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Turnkey Fountain Projects</a></li>
              <li><a href="/fountain-design-installation-services" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Material Supply &amp; Installation</a></li>
              <li><a href="/fountain-design-installation-services" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Government &amp; Municipal Consultancy</a></li>
              <li><a href="/fountain-design-installation-services" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Dry Deck Fountain Engineering</a></li>
              <li><a href="/fountain-design-installation-services" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">DMX 512 Control Panel Setup</a></li>
              <li><a href="/fountain-design-installation-services" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Lake Aeration &amp; Ecological Care</a></li>
            </ul>
            <div class="mt-6 pt-4 border-t border-white/10">
              <span class="text-[11px] text-cyan-300 font-bold block uppercase tracking-wider mb-1">Technical Compliance</span>
              <p class="text-[11px] text-slate-400 leading-relaxed font-mono">DMX 512 Protocol &bull; IP68 Waterproof &bull; 304L Stainless Steel</p>
            </div>
          </div>

          <div>
            <h4 class="font-headline text-xs font-bold uppercase tracking-widest text-cyan-400 mb-6 flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Company &amp; Insights
            </h4>
            <ul class="flex flex-col gap-3">
              <li><a href="/about-water-fountain-engineers" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">About Fludio</a></li>
              <li><a href="/water-fountain-projects-portfolio" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">PAN India Portfolio</a></li>
              <li><a href="/fountain-engineering-blog" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Blog &amp; Engineering Articles</a></li>
              <li><a href="/client-reviews-testimonials" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Client Testimonials &amp; Reviews</a></li>
              <li><a href="/water-fountain-faqs" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Technical FAQs (24)</a></li>
              <li><a href="/contact-water-fountain-experts" class="text-slate-300 hover:text-cyan-300 text-xs font-medium transition-all hover:translate-x-1 text-left inline-block">Contact Engineering Team</a></li>
            </ul>
          </div>

          <div class="flex flex-col gap-6">
            <div>
              <h4 class="font-headline text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                Pune Headquarters &amp; Factory
              </h4>
              <p class="font-body text-xs text-slate-300 leading-relaxed">
                Sr.no 38/1, Shed No.6, Khedekar Industrial Estate, Narhe Dhayari Road, Pune 411041, Maharashtra, India.
              </p>
            </div>
            <div>
              <h4 class="font-headline text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                Regional Engineering Hubs
              </h4>
              <p class="font-body text-xs text-slate-300 leading-relaxed flex flex-wrap gap-x-2.5 gap-y-1">
                <a href="/fountain-manufacturer-pune" class="text-cyan-300 hover:underline font-semibold">Pune &amp; PCMC</a> &bull;
                <a href="/fountain-manufacturer-mumbai" class="text-cyan-300 hover:underline font-semibold">Mumbai &amp; BKC</a> &bull;
                <a href="/fountain-manufacturer-bengaluru" class="text-cyan-300 hover:underline font-semibold">Bengaluru</a> &bull;
                <a href="/fountain-manufacturer-delhi-ncr" class="text-cyan-300 hover:underline font-semibold">Delhi NCR</a> &bull;
                <a href="/fountain-manufacturer-hyderabad" class="text-cyan-300 hover:underline font-semibold">Hyderabad</a> &bull;
                <a href="/fountain-manufacturer-resorts-hotels" class="text-cyan-300 hover:underline font-semibold">Goa &amp; Resorts</a>
              </p>
            </div>
            <div class="space-y-2.5">
              <h4 class="font-headline text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                Technical Contact
              </h4>
              <a href="tel:+918530753091" class="flex items-center gap-2.5 text-sm text-cyan-300 font-bold hover:text-white transition-all group py-1" aria-label="Call Fludio technical engineering">
                <span class="w-7 h-7 rounded-lg bg-cyan-950/70 border border-cyan-500/30 flex items-center justify-center shrink-0 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors">
                  <svg class="w-3.5 h-3.5 text-cyan-400 group-hover:text-slate-950" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </span>
                <span class="tracking-wide font-mono">+91 85307 53091</span>
              </a>
              <a href="mailto:info@fludio.in" class="flex items-center gap-2.5 text-sm text-cyan-300 font-bold hover:text-white transition-all group py-1" aria-label="Email Fludio technical team">
                <span class="w-7 h-7 rounded-lg bg-cyan-950/70 border border-cyan-500/30 flex items-center justify-center shrink-0 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors">
                  <svg class="w-3.5 h-3.5 text-cyan-400 group-hover:text-slate-950" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </span>
                <span class="underline decoration-cyan-400/50 underline-offset-4 tracking-wide font-mono">info@fludio.in</span>
              </a>
              <div class="pt-2 flex flex-wrap items-center gap-2">
                <a href="https://maps.app.goo.gl/9R6h6yq483B19fM47" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-white transition-all group cursor-pointer" title="Read verified Google reviews">
                  <svg class="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor"><path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.761H12.545z"/></svg>
                  <div class="flex items-center gap-0.5">
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  </div>
                  <span class="font-bold text-white text-[11px]">5.0 / 5.0</span>
                  <svg class="w-2.5 h-2.5 text-slate-400 group-hover:text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>
                <a href="https://www.justdial.com/Pune/Fludio-Water-Solutions-Pvt-Ltd-Beside-Gagangiri-Hospital-Narhe/020PXX20-XX20-240209170243-J8T1_BZDET" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-white transition-all group cursor-pointer" title="Read verified Justdial ratings">
                  <span class="font-extrabold text-[#e45b10] text-sm tracking-tight leading-none">JD</span>
                  <div class="flex items-center gap-0.5">
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg class="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  </div>
                  <span class="font-bold text-white text-[11px]">5.0 / 5.0</span>
                  <span class="text-emerald-400 font-bold text-[9px] bg-emerald-950/60 px-1 py-0.2 rounded border border-emerald-500/40">JD Verified</span>
                  <svg class="w-2.5 h-2.5 text-slate-400 group-hover:text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>
              </div>
              <div class="pt-2 flex flex-col gap-2 text-xs text-slate-300">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span>ISO 9001:2015 Certified</span>
                </div>
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  <span>Water Conscious Circulation</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 text-xs border-t border-white/10">
          <p class="font-body font-medium text-slate-400 text-center sm:text-left">
            &copy; 2026 Fludio Water Solutions. Precision Engineering for Liquid Motion. All Rights Reserved.
          </p>
          <p class="font-body text-slate-400 text-center sm:text-right">
            Designed and developed by <a href="https://inranktech.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:text-white font-semibold underline underline-offset-4 decoration-cyan-400/40 hover:decoration-white transition-all cursor-pointer inline-flex items-center gap-1" title="Inrank Tech - Professional Web Development &amp; Digital Solutions"><span>Inrank Tech</span><svg class="w-3 h-3 text-cyan-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></a>
          </p>
        </div>
      </div>
      <div class="liquid-border h-[3px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
    </footer>
  `;
}

function renderComparisonTable(productTitle) {
  return `
    <section class="mt-14 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div class="px-6 py-5 bg-gradient-to-r from-slate-900 to-cyan-950 text-white">
        <span class="text-cyan-400 text-xs font-bold uppercase tracking-wider">Engineering Comparison Matrix</span>
        <h2 class="text-xl sm:text-2xl font-bold mt-1">Fludio vs. Competitors &amp; Imported Systems</h2>
        <p class="text-slate-300 text-sm mt-1">Why commercial architects, municipal corporations, and luxury developers select Fludio ${escapeHtml(productTitle)}.</p>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm text-slate-700">
          <thead class="bg-slate-100 text-slate-800 font-bold uppercase text-xs">
            <tr>
              <th class="px-6 py-4">Engineering Feature</th>
              <th class="px-6 py-4 bg-cyan-50 text-cyan-900 border-x border-cyan-200">Fludio Water Solutions</th>
              <th class="px-6 py-4">Cheap Chinese / Unbranded Imports</th>
              <th class="px-6 py-4">European Imports (e.g. Spain/Germany)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <tr class="hover:bg-slate-50">
              <td class="px-6 py-4 font-semibold text-slate-900">Material &amp; Metallurgy</td>
              <td class="px-6 py-4 bg-cyan-50/50 font-semibold text-cyan-950 border-x border-cyan-100">
                Precision CNC 304L / Marine 316L Stainless Steel. Zero rust in chlorinated or salt water.
              </td>
              <td class="px-6 py-4 text-slate-600">Die-cast aluminum or recycled 201/202 steel. Pitting &amp; corrosion within 6-12 months.</td>
              <td class="px-6 py-4 text-slate-600">High-grade stainless steel. Excellent quality.</td>
            </tr>
            <tr class="hover:bg-slate-50">
              <td class="px-6 py-4 font-semibold text-slate-900">Ingress Protection (IP Rating)</td>
              <td class="px-6 py-4 bg-cyan-50/50 font-semibold text-cyan-950 border-x border-cyan-100">
                Certified IP68 Submersible (Hermetic dual O-ring seal tested up to 10m continuous immersion).
              </td>
              <td class="px-6 py-4 text-slate-600">Nominal IP65/IP67. Internal lens condensation and driver burnout common.</td>
              <td class="px-6 py-4 text-slate-600">Certified IP68 immersion standards.</td>
            </tr>
            <tr class="hover:bg-slate-50">
              <td class="px-6 py-4 font-semibold text-slate-900">Automation &amp; Controls</td>
              <td class="px-6 py-4 bg-cyan-50/50 font-semibold text-cyan-950 border-x border-cyan-100">
                Standard DMX 512 / RDM with Siemens &amp; Schneider PLCs. Millisecond music synchronization.
              </td>
              <td class="px-6 py-4 text-slate-600">Basic analog relays or cheap unshielded DMX decoders prone to signal lag.</td>
              <td class="px-6 py-4 text-slate-600">Proprietary closed-source controllers requiring expensive recurring licenses.</td>
            </tr>
            <tr class="hover:bg-slate-50">
              <td class="px-6 py-4 font-semibold text-slate-900">Cost &amp; Tariffs</td>
              <td class="px-6 py-4 bg-cyan-50/50 font-semibold text-cyan-950 border-x border-cyan-100">
                Direct Indian Factory Pricing in INR with full GST input credit. Zero import customs.
              </td>
              <td class="px-6 py-4 text-slate-600">Low initial unit cost, but 3x higher lifecycle replacement and maintenance cost.</td>
              <td class="px-6 py-4 text-slate-600">40%+ Indian import customs duties, expensive international freight, and Euro currency markups.</td>
            </tr>
            <tr class="hover:bg-slate-50">
              <td class="px-6 py-4 font-semibold text-slate-900">Support &amp; Spares SLA</td>
              <td class="px-6 py-4 bg-cyan-50/50 font-semibold text-cyan-950 border-x border-cyan-100">
                24–48 hr on-site engineer dispatch across India. Direct spares stock in Pune factory.
              </td>
              <td class="px-6 py-4 text-slate-600">No local engineering support, replacement parts, or technical documentation.</td>
              <td class="px-6 py-4 text-slate-600">Overseas remote support only; 4–8 weeks wait for replacement components.</td>
            </tr>
            <tr class="hover:bg-slate-50">
              <td class="px-6 py-4 font-semibold text-slate-900">Design Customization &amp; CAD</td>
              <td class="px-6 py-4 bg-cyan-50/50 font-semibold text-cyan-950 border-x border-cyan-100">
                Full 3D fluid simulation, civil-hydraulic schematics, and custom manifold fabrication included.
              </td>
              <td class="px-6 py-4 text-slate-600">Fixed catalog models only; no engineering adaptation for site conditions.</td>
              <td class="px-6 py-4 text-slate-600">Customization available at premium European consulting rates.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `;
}

// --------------------------------------------------------------------------

function renderProductMediaGallery(p) {
  const mediaList = PRODUCT_MEDIA[p.id] || [{ type: 'image', src: p.imageUrl, title: p.title }];
  const firstMedia = mediaList[0];
  const photoCount = mediaList.filter(m => m.type === 'image').length;
  const videoCount = mediaList.filter(m => m.type === 'video').length;
  const safeId = p.id.replace(/[^a-zA-Z0-9_-]/g, '-');

  return `
    <div class="space-y-4">
      <!-- Main Product Media Slider -->
      <div id="product-slider-${safeId}" class="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-950 aspect-4/3 sm:aspect-16/10 flex items-center justify-center group select-none">
        <!-- Media Stage -->
        <div class="w-full h-full flex items-center justify-center relative bg-black/40">
          <img id="active-gallery-img-${safeId}" src="${firstMedia.src}" alt="${escapeHtml(p.title)} - Factory Production &amp; Installation Media" class="w-full h-full object-cover transition-opacity duration-300" width="600" height="400" fetchpriority="high" />
          <video id="active-gallery-video-${safeId}" src="" controls playsinline preload="metadata" class="hidden w-full h-full object-contain bg-black"></video>
        </div>

        <!-- Top Floating Badges -->
        <div class="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none z-10">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="bg-slate-900/85 backdrop-blur-md text-cyan-300 border border-cyan-500/30 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5 text-cyan-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Factory Verified Media
            </span>
            <span id="active-media-type-${safeId}" class="bg-cyan-700/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
              ${firstMedia.type === 'video' ? 'HD Video' : 'Photo'}
            </span>
          </div>
          <span id="active-media-counter-${safeId}" class="bg-slate-900/85 backdrop-blur-md text-white text-xs font-mono font-bold px-2.5 py-1 rounded-full border border-white/10 shadow-sm">
            1 / ${mediaList.length}
          </span>
        </div>

        <!-- Left / Right Slider Navigation Controls -->
        ${mediaList.length > 1 ? `
        <button id="slider-prev-btn-${safeId}" type="button" aria-label="Previous Media" class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md border border-slate-200/80 flex items-center justify-center transition-all opacity-85 group-hover:opacity-100 hover:scale-105 active:scale-95 focus:outline-none z-20 cursor-pointer">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button id="slider-next-btn-${safeId}" type="button" aria-label="Next Media" class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md border border-slate-200/80 flex items-center justify-center transition-all opacity-85 group-hover:opacity-100 hover:scale-105 active:scale-95 focus:outline-none z-20 cursor-pointer">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
        ` : ''}

        <!-- Bottom Caption Bar -->
        <div class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-3 pt-8 pointer-events-none z-10 flex items-end justify-between text-xs text-white">
          <span id="active-media-title-${safeId}" class="truncate font-medium text-slate-200">${escapeHtml(firstMedia.title || p.title)}</span>
          <span class="text-[11px] text-cyan-300 font-mono shrink-0 ml-2">Fludio Pune Works</span>
        </div>
      </div>

      <!-- Thumbnails Gallery Below the Main Slider -->
      <div class="bg-white rounded-xl border border-slate-200 p-3 shadow-xs">
        <div class="flex items-center justify-between mb-2.5 px-0.5">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5 text-cyan-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
              Real Available Media
            </span>
            <span class="text-[11px] bg-cyan-50 text-cyan-800 border border-cyan-200 px-2 py-0.5 rounded-full font-semibold">
              ${mediaList.length} Items &bull; ${photoCount} Photos, ${videoCount} Videos
            </span>
          </div>
          <span class="text-[11px] text-slate-400 hidden sm:inline">Click thumbnail to inspect</span>
        </div>

        <!-- Horizontally Scrollable Thumbnails Strip -->
        <div id="gallery-thumbs-strip-${safeId}" class="flex gap-2 overflow-x-auto pb-1.5 pt-1 scroll-smooth focus:outline-none" style="scrollbar-width: thin;">
          ${mediaList.map((m, idx) => `
            <button type="button" data-idx="${idx}" class="thumb-btn-${safeId} relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${idx === 0 ? 'border-cyan-600 ring-2 ring-cyan-500/30 opacity-100 scale-102 shadow-xs' : 'border-slate-200 hover:border-slate-400 opacity-75 hover:opacity-100'}" aria-label="View media item ${idx + 1}">
              ${m.type === 'video' ? `
                <video src="${m.src}#t=0.5" preload="metadata" muted playsinline class="w-full h-full object-cover pointer-events-none bg-slate-900"></video>
                <span class="absolute inset-0 bg-slate-950/40 flex items-center justify-center pointer-events-none">
                  <span class="w-6 h-6 rounded-full bg-cyan-600 text-white flex items-center justify-center shadow-xs">
                    <svg class="w-3.5 h-3.5 fill-current ml-0.5" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                  </span>
                </span>
                <span class="absolute bottom-1 right-1 bg-slate-900/90 text-white text-[9px] font-mono px-1 rounded pointer-events-none">VIDEO</span>
              ` : `
                <img src="${m.src}" alt="${escapeHtml(m.title || p.title)}" loading="lazy" class="w-full h-full object-cover pointer-events-none" width="80" height="80" />
              `}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Self-Contained Slider Controller Script -->
      <script>
      (function() {
        var media = ${JSON.stringify(mediaList.map(m => ({ type: m.type, src: m.src, title: m.title || p.title })))};
        var curIdx = 0;
        var imgEl = document.getElementById('active-gallery-img-${safeId}');
        var vidEl = document.getElementById('active-gallery-video-${safeId}');
        var badgeEl = document.getElementById('active-media-type-${safeId}');
        var counterEl = document.getElementById('active-media-counter-${safeId}');
        var titleEl = document.getElementById('active-media-title-${safeId}');
        var thumbs = document.querySelectorAll('.thumb-btn-${safeId}');
        var prevBtn = document.getElementById('slider-prev-btn-${safeId}');
        var nextBtn = document.getElementById('slider-next-btn-${safeId}');

        function showMedia(idx) {
          if (idx < 0) idx = media.length - 1;
          if (idx >= media.length) idx = 0;
          curIdx = idx;

          var item = media[curIdx];
          if (item.type === 'video') {
            if (imgEl) imgEl.classList.add('hidden');
            if (vidEl) {
              vidEl.classList.remove('hidden');
              if (!vidEl.src.endsWith(item.src)) {
                vidEl.src = item.src;
              }
              vidEl.play().catch(function() {});
            }
            if (badgeEl) badgeEl.textContent = 'HD Video';
          } else {
            if (vidEl) {
              vidEl.pause();
              vidEl.classList.add('hidden');
            }
            if (imgEl) {
              imgEl.classList.remove('hidden');
              imgEl.src = item.src;
              imgEl.alt = item.title;
            }
            if (badgeEl) badgeEl.textContent = 'Photo';
          }

          if (counterEl) counterEl.textContent = (curIdx + 1) + ' / ' + media.length;
          if (titleEl) titleEl.textContent = item.title;

          thumbs.forEach(function(btn, i) {
            if (i === curIdx) {
              btn.classList.add('border-cyan-600', 'ring-2', 'ring-cyan-500/30', 'opacity-100', 'scale-102', 'shadow-xs');
              btn.classList.remove('border-slate-200', 'opacity-75');
              btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            } else {
              btn.classList.remove('border-cyan-600', 'ring-2', 'ring-cyan-500/30', 'opacity-100', 'scale-102', 'shadow-xs');
              btn.classList.add('border-slate-200', 'opacity-75');
            }
          });
        }

        thumbs.forEach(function(btn) {
          btn.addEventListener('click', function() {
            var i = parseInt(btn.getAttribute('data-idx'), 10);
            if (!isNaN(i)) showMedia(i);
          });
        });

        if (prevBtn) {
          prevBtn.addEventListener('click', function() { showMedia(curIdx - 1); });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', function() { showMedia(curIdx + 1); });
        }

        document.addEventListener('keydown', function(e) {
          if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
          if (e.key === 'ArrowLeft') showMedia(curIdx - 1);
          if (e.key === 'ArrowRight') showMedia(curIdx + 1);
        });
      })();
      </script>
    </div>
  `;
}

// 1. GENERATE PRODUCT PAGES WITH COMPETITOR COMPARISON
// --------------------------------------------------------------------------
const LEGACY_PRODUCT_ALIASES = {
  'precision-comet-fountain-nozzles': 'comet-single-jet-precision-nozzle',
  'frothy-foam-geyser-fountain-jets': 'frothy-foam-geyser-fountain',
  'stainless-steel-ring-fountain-manifolds': 'stainless-steel-ring-fountain-manifold',
  'mushroom-bell-dome-water-fountain': 'mushroom-bell-dome-fountain',
  'center-shooter-high-thrust-fountain-jet': 'center-shooter-high-thrust-jet',
  'fan-jet-wide-angle-fountain-nozzle': 'fan-jet-wide-angle-nozzle',
  'cascade-frothy-column-fountain-nozzle': 'cascade-frothy-column-nozzle',
  'butterfly-pattern-architectural-nozzle': 'butterfly-pattern-fountain-nozzle',
  'flower-blossom-multi-tier-fountain-nozzle': 'flower-bloom-tiered-nozzle',
  'high-pressure-cooling-mist-fog-fountain': 'high-pressure-mist-cooling-fountain',
  'high-pressure-arc-water-screen-system': 'water-screen-projection',
  'water-screen-multimedia-video-projection': 'water-screen-projection',
  'solar-powered-floating-lake-aerator': 'solar-floating-lake-aerator',
  'fiber-frp-decorative-tiered-fountain': 'fiber-frp-decorative-fountain',
  'decorative-landscape-ambient-lighting': 'decorative-landscape-ambient-led-lighting',
  'sequencing-wave-chaser-fountain-system': 'sequencing-wave-chaser-fountain'
};

function writeProductPageHtml(p, outputSlug, canonicalSlug) {
  const slug = canonicalSlug;
  const targetDir = path.join(__dirname, 'water-fountain-products', outputSlug);
  ensureDirSync(targetDir);

  const canonicalUrl = `https://www.fludio.in/water-fountain-products/${slug}`;
  const pageTitle = p.metaTitle || `${p.title} | Fludio India`;
  const metaDesc = p.metaDescription || `${p.title} in SS304L by Fludio Pune. IP68 certified, DMX 512 compatible, turnkey supply & PAN-India installation.`;

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.fludio.in/" },
      { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.fludio.in/water-fountain-products" },
      { "@type": "ListItem", "position": 3, "name": p.title, "item": canonicalUrl }
    ]
  };

  const prices = PRODUCT_PRICES[p.id] || { low: "5000", high: "100000" };
  const priceRangeDisplay = `\u20B9${Number(prices.low).toLocaleString('en-IN')} \u2013 \u20B9${Number(prices.high).toLocaleString('en-IN')}`;
  const productMedia = PRODUCT_MEDIA[p.id] || [];
  const productVideos = productMedia.filter(m => m.type === 'video' && m.src);
  const productThumbImg = `https://www.fludio.in${p.imageUrl}`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonicalUrl}#product`,
    "name": p.title,
    "image": productThumbImg,
    "description": p.description,
    "sku": `FLU-${p.id.toUpperCase()}`,
    "mpn": `FLUDIO-${p.id.toUpperCase()}-2026`,
    "material": "SS304L / 316L Stainless Steel",
    "brand": { "@type": "Brand", "name": "Fludio" },
    "manufacturer": { "@id": "https://www.fludio.in/#organization" },
    "offers": {
      "@type": "AggregateOffer",
      "url": canonicalUrl,
      "priceCurrency": "INR",
      "lowPrice": prices.low,
      "highPrice": prices.high,
      "offerCount": p.subproducts ? String(p.subproducts.length) : "1",
      "availability": "https://schema.org/InStock",
      "seller": { "@id": "https://www.fludio.in/#organization" }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "24",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const videoSchemas = productVideos.slice(0, 3).map((vid, vIdx) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${canonicalUrl}#video-${vIdx + 1}`,
    "name": vid.title || `${p.title} Live Site & Factory Demo`,
    "description": `${p.title} demonstration by Fludio Water Solutions: ${(p.description || '').slice(0, 160)}`,
    "thumbnailUrl": [productThumbImg],
    "uploadDate": "2026-11-11T09:00:00+05:30",
    "contentUrl": `https://www.fludio.in${vid.src}`,
    "embedUrl": canonicalUrl,
    "publisher": { "@id": "https://www.fludio.in/#organization" }
  }));

  const faqSchema = p.faqs && p.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": p.faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  } : null;

  const schemas = [SHARED_ORG_SCHEMA, SHARED_LOCAL_SCHEMA, breadcrumbsSchema, productSchema, ...videoSchemas];
  if (faqSchema) schemas.push(faqSchema);

  const matchingBlogs = blogs.filter(b => {
    const tUrl = (b.targetCommercialUrl || '').toLowerCase();
    return tUrl.includes(`/${slug.toLowerCase()}`) || tUrl.includes(`/${p.id.toLowerCase()}`) ||
      (b.targetCommercialAnchor || '').toLowerCase().includes(p.title.toLowerCase().slice(0, 14));
  }).slice(0, 3);
  const relatedBlogsHtml = matchingBlogs.length > 0 ? `
    <section class="mt-14 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span class="text-cyan-700 text-xs font-bold uppercase tracking-wider block mb-1">Technical Knowledge &amp; Sizing Guides</span>
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900">Engineering Guides for ${escapeHtml(p.title)}</h2>
        </div>
        <a href="/fountain-engineering-blog" class="text-xs font-bold text-cyan-700 hover:underline whitespace-nowrap">Browse All ${blogs.length} Articles &rarr;</a>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        ${matchingBlogs.map(rb => `
          <a href="/fountain-engineering-blog/${rb.id}" class="group block bg-slate-50 hover:bg-cyan-50/60 border border-slate-200 hover:border-cyan-400 rounded-xl p-5 transition-all">
            <span class="text-[10px] font-bold uppercase tracking-wider text-cyan-700 block mb-2">${escapeHtml(rb.category)} &bull; ${escapeHtml(rb.readTime || '8 min read')}</span>
            <h3 class="text-sm font-bold text-slate-900 group-hover:text-cyan-800 leading-snug mb-2">${escapeHtml(rb.title)}</h3>
            <p class="text-xs text-slate-600 line-clamp-2 mb-3">${escapeHtml(rb.description)}</p>
            <span class="text-xs font-bold text-cyan-700">Read Engineering Guide &rarr;</span>
          </a>
        `).join('')}
      </div>
    </section>
  ` : '';

  let subproductsHtml = '';
  if (p.subproducts && p.subproducts.length > 0) {
    subproductsHtml = `
      <section class="mt-12 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div class="px-6 py-5 bg-slate-50 border-b border-slate-200">
          <h2 class="text-xl font-bold text-slate-900">Standard Models &amp; Configurations</h2>
          <p class="text-sm text-slate-600">Manufactured with precision 304L/316L stainless steel at our Pune works.</p>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-slate-700">
            <thead class="bg-slate-100 text-slate-800 font-semibold uppercase text-xs">
              <tr>
                <th class="px-6 py-3">Model Code</th>
                <th class="px-6 py-3">Variant Name</th>
                <th class="px-6 py-3">Rating / Power</th>
                <th class="px-6 py-3">Key Technical Specs</th>
                <th class="px-6 py-3">Material Grade</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              ${p.subproducts.map(sp => `
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="px-6 py-4 font-mono font-bold text-cyan-700">${escapeHtml(sp.model)}</td>
                  <td class="px-6 py-4 font-semibold text-slate-900">${escapeHtml(sp.name)}</td>
                  <td class="px-6 py-4">${escapeHtml(sp.powerOrSize)}</td>
                  <td class="px-6 py-4 text-xs text-slate-600">${escapeHtml(sp.specs)}</td>
                  <td class="px-6 py-4 font-medium text-slate-800">${escapeHtml(sp.material)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  let specsHtml = '';
  if (p.specifications && Object.keys(p.specifications).length > 0) {
    specsHtml = `
      <section class="mt-12">
        <h2 class="text-2xl font-bold text-slate-900 mb-6">Technical Engineering Specifications</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${Object.entries(p.specifications).map(([k, v]) => `
            <div class="p-4 bg-slate-50 border border-slate-200 rounded-lg flex justify-between items-start gap-4">
              <span class="font-semibold text-slate-800 text-sm">${escapeHtml(k)}:</span>
              <span class="text-slate-600 text-sm text-right font-medium">${escapeHtml(v)}</span>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  const advantagesHtml = p.advantages ? `
    <div class="mt-10 p-6 bg-cyan-50 border border-cyan-200 rounded-xl">
      <h3 class="text-lg font-bold text-cyan-950 mb-4 flex items-center gap-2">
        ${ICON_SHIELD_LINE} Fludio Engineering Superiority
      </h3>
      <ul class="space-y-2.5 text-sm text-cyan-900">
        ${p.advantages.map(adv => `<li class="flex items-start gap-2">${ICON_CHECK_LINE}<span>${escapeHtml(adv)}</span></li>`).join('')}
      </ul>
    </div>
  ` : '';

  const applicationsHtml = p.applications ? `
    <div class="mt-8 p-6 bg-white border border-slate-200 rounded-xl shadow-sm">
      <h3 class="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
        ${ICON_PIN_LINE} Recommended Architectural Applications
      </h3>
      <ul class="space-y-2 text-sm text-slate-700">
        ${p.applications.map(app => `<li class="flex items-start gap-2"><span class="text-cyan-600 font-bold">&bull;</span><span>${escapeHtml(app)}</span></li>`).join('')}
      </ul>
    </div>
  ` : '';

  const faqsHtml = p.faqs && p.faqs.length > 0 ? `
    <section class="mt-14">
      <h2 class="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Engineering Questions</h2>
      <div class="space-y-4">
        ${p.faqs.map(f => `
          <div class="p-5 bg-white border border-slate-200 rounded-xl shadow-sm">
            <h3 class="text-base font-bold text-slate-900 mb-2">${escapeHtml(f.question)}</h3>
            <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(f.answer)}</p>
          </div>
        `).join('')}
      </div>
    </section>
  ` : '';

  const fullHtml = `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(metaDesc)}" />
    <link rel="canonical" href="${canonicalUrl}" />

    <meta property="og:type" content="product" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Fludio Water Solutions" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(metaDesc)}" />
    <meta property="og:image" content="https://www.fludio.in${p.imageUrl}" />
    <meta property="og:locale" content="en_IN" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(metaDesc)}" />
    <meta name="twitter:image" content="https://www.fludio.in${p.imageUrl}" />

    ${COMMON_HEAD_SCRIPTS}

    <script type="application/ld+json">
${JSON.stringify(schemas, null, 2)}
    </script>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MV4WMJGG"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->

    <div id="root">
      ${renderNav()}

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-6 flex items-center gap-2">
          <a href="/" class="hover:text-cyan-600">Home</a>
          <span>/</span>
          <a href="/water-fountain-products" class="hover:text-cyan-600">Water Fountain Products</a>
          <span>/</span>
          <span class="text-slate-800 font-semibold">${escapeHtml(p.title)}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div class="space-y-6">
            <div class="inline-block bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              ${escapeHtml(p.category)} &bull; Turnkey Manufacturing
            </div>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              ${escapeHtml(p.title)}
            </h1>
            <div class="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span class="text-amber-500 font-bold">★★★★★</span>
              <span class="font-semibold text-slate-800">5.0 / 5.0 (24 Verified Reviews)</span>
              <span class="text-slate-400">&bull;</span>
              <span>300+ Commercial Projects PAN India</span>
            </div>
            <div class="inline-flex flex-wrap items-center gap-2 bg-white border border-cyan-200 rounded-xl px-4 py-2.5 shadow-2xs">
              <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-800">Indicative Ex-Works Range:</span>
              <span class="text-sm font-mono font-extrabold text-slate-900">${priceRangeDisplay}</span>
              <span class="text-[11px] text-slate-500">(GST Extra &bull; Custom BOQ in 24 hrs)</span>
            </div>
            <p class="text-base text-slate-700 leading-relaxed">
              ${escapeHtml(p.description)}
            </p>
            ${p.aeoDefinition ? `
              <div class="p-4 bg-slate-100 border-l-4 border-cyan-600 rounded-r-lg text-sm text-slate-800 italic">
                <strong>Engineering Definition:</strong> ${escapeHtml(p.aeoDefinition)}
              </div>
            ` : ''}

            <div class="pt-4 flex flex-wrap gap-4">
              <a href="https://wa.me/918530753091?text=Hi%20Fludio,%20I%20am%20inquiring%20about%20${encodeURIComponent(p.title)}" target="_blank" rel="noopener noreferrer" class="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all flex items-center gap-2">
                ${ICON_MSG_LINE} Inquire via WhatsApp
              </a>
              <a href="tel:+918530753091" class="border border-slate-300 hover:border-cyan-600 hover:text-cyan-600 text-slate-700 font-semibold px-6 py-3 rounded-lg transition-all flex items-center gap-2">
                ${ICON_PHONE_LINE} +91 85307 53091
              </a>
              ${p.datasheetUrl ? `<a href="${p.datasheetUrl}" target="_blank" rel="noopener noreferrer" class="border border-cyan-600 text-cyan-800 hover:bg-cyan-50 font-semibold px-6 py-3 rounded-lg transition-all flex items-center gap-2">${ICON_DOC_LINE} Technical Datasheet (PDF)</a>` : ''}
            </div>
          </div>

          <div>
            ${renderProductMediaGallery(p)}
            ${advantagesHtml}
            ${applicationsHtml}
          </div>
        </div>

        ${subproductsHtml}
        ${specsHtml}
        ${renderComparisonTable(p.title)}
        ${renderSpecifierResources(p)}
        ${renderEngineeringCertifications()}
        ${faqsHtml}
        ${relatedBlogsHtml}

        <!-- RFQ CTA Banner -->
        <section class="mt-16 bg-gradient-to-r from-cyan-900 to-slate-900 rounded-2xl p-8 sm:p-12 text-white shadow-xl">
          <div class="max-w-3xl">
            <h2 class="text-2xl sm:text-3xl font-extrabold mb-4">Request Complete CAD Drawings &amp; Quotation</h2>
            <p class="text-slate-300 mb-8 leading-relaxed">
              Speak directly with our chief hydraulic and automation engineers at the Narhe Dhayari manufacturing works. We provide custom CAD/civil schematics, hydraulic calculations, and Turnkey RFP proposals within 24 hours.
            </p>
            <div class="flex flex-wrap gap-4">
              <a href="https://wa.me/918530753091?text=Hi%20Fludio,%20I%20need%20CAD%20drawings%20and%20pricing%20for%20${encodeURIComponent(p.title)}" target="_blank" rel="noopener noreferrer" class="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-lg shadow transition-all">
                Get Instant Quote on WhatsApp
              </a>
              <a href="mailto:info@fludio.in?subject=RFQ:%20${encodeURIComponent(p.title)}" class="border border-slate-600 hover:border-slate-400 text-white font-semibold px-6 py-3 rounded-lg transition-all">
                Email Engineering RFQ
              </a>
            </div>
          </div>
        </section>
      </main>

      ${renderFooter()}
    </div>
  </body>
</html>`;

  fs.writeFileSync(path.join(targetDir, 'index.html'), fullHtml, 'utf8');
}

products.forEach(p => {
  const slug = Fh[p.id] || p.id;
  writeProductPageHtml(p, slug, slug);
});

Object.entries(LEGACY_PRODUCT_ALIASES).forEach(([legacySlug, targetId]) => {
  const p = products.find(item => item.id === targetId || (Fh[item.id] || item.id) === targetId);
  if (p) {
    const canonicalSlug = Fh[p.id] || p.id;
    writeProductPageHtml(p, legacySlug, canonicalSlug);
  }
});

// --------------------------------------------------------------------------
// 2. GENERATE BLOG PAGES
// --------------------------------------------------------------------------
blogs.forEach(b => {
  const targetDir = path.join(__dirname, 'fountain-engineering-blog', b.id);
  ensureDirSync(targetDir);

  const canonicalUrl = `https://www.fludio.in/fountain-engineering-blog/${b.id}`;
  const pageTitle = b.seoTitle || `${b.title} | Fludio Blog`;
  const rawDesc = b.metaDescription || `${b.description.slice(0, 152)}`;
  const metaDesc = rawDesc.length > 160 ? rawDesc.slice(0, 157).trimEnd() + '...' : rawDesc;

  const rawComm = b.targetCommercialUrl || '';
  const commTail = rawComm.split('/').filter(Boolean).pop() || '';
  const resolvedCommSlug = Fh[commTail] || commTail;
  const normalizedCommUrl = rawComm
    ? (rawComm.includes('/water-fountain-products/') || rawComm.includes('/products/')
      ? `/water-fountain-products/${resolvedCommSlug}`
      : rawComm)
    : '';

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.fludio.in/" },
      { "@type": "ListItem", "position": 2, "name": "Engineering Blog", "item": "https://www.fludio.in/fountain-engineering-blog" },
      { "@type": "ListItem", "position": 3, "name": b.title, "item": canonicalUrl }
    ]
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${canonicalUrl}#article`,
    "headline": b.title,
    "description": b.description,
    "image": `https://www.fludio.in${b.imageUrl}`,
    "author": { "@id": "https://www.fludio.in/#organization" },
    "publisher": { "@id": "https://www.fludio.in/#organization" },
    "datePublished": "2026-09-17",
    "dateModified": "2026-11-11",
    "mainEntityOfPage": canonicalUrl
  };

  if (normalizedCommUrl) {
    articleSchema.about = {
      "@type": "Product",
      "name": b.targetCommercialAnchor || b.title,
      "url": `https://www.fludio.in${normalizedCommUrl}`
    };
    articleSchema.mentions = [
      {
        "@type": "Thing",
        "name": b.targetCommercialAnchor || b.title,
        "url": `https://www.fludio.in${normalizedCommUrl}`
      }
    ];
  }

  const faqSchema = b.faqs && b.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": b.faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer }
    }))
  } : null;

  const schemas = [SHARED_ORG_SCHEMA, SHARED_LOCAL_SCHEMA, breadcrumbsSchema, articleSchema];
  if (faqSchema) schemas.push(faqSchema);

  const introHtml = b.intro ? `
    <div class="p-5 my-6 bg-slate-100 border-l-4 border-cyan-600 rounded-r-lg text-slate-800 text-sm leading-relaxed">
      <strong class="text-slate-900 block mb-1">Engineering Definition &amp; Core Takeaway:</strong>
      ${escapeHtml(b.intro)}
    </div>
  ` : '';

  const tocHtml = b.sections && b.sections.length > 0 ? `
    <nav class="my-6 p-5 bg-slate-100/90 border border-slate-200 rounded-xl" aria-label="Table of Contents">
      <span class="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-3">Table of Contents</span>
      <ul class="space-y-2 text-sm">
        ${b.sections.map((s, idx) => {
          const headingText = s.heading || s.title || `Section ${idx + 1}`;
          const anchorId = `section-${idx + 1}`;
          return `<li><a href="#${anchorId}" class="text-cyan-700 hover:text-cyan-900 hover:underline flex items-center gap-2"><span class="text-cyan-600 font-mono text-xs font-semibold">${idx + 1}.</span> ${escapeHtml(headingText)}</a></li>`;
        }).join('')}
        ${b.tableData ? `<li><a href="#spec-matrix" class="text-cyan-700 hover:text-cyan-900 hover:underline flex items-center gap-2"><span class="text-cyan-600 font-mono text-xs font-semibold">&bull;</span> ${escapeHtml(b.tableData.title || b.tableData.caption || 'Engineering Specification Matrix')}</a></li>` : ''}
        ${b.faqs && b.faqs.length > 0 ? `<li><a href="#technical-faqs" class="text-cyan-700 hover:text-cyan-900 hover:underline flex items-center gap-2"><span class="text-cyan-600 font-mono text-xs font-semibold">&bull;</span> Technical FAQs</a></li>` : ''}
      </ul>
    </nav>
  ` : '';

  const sectionsHtml = b.sections ? b.sections.map((s, idx) => `
    <section id="section-${idx + 1}" class="mt-8 scroll-mt-20">
      <h2 class="text-2xl font-bold text-slate-900 mb-3">${escapeHtml(s.heading || s.title || '')}</h2>
      <p class="text-base text-slate-700 leading-relaxed mb-4">${escapeHtml(s.content)}</p>
      ${s.takeaway ? `
        <div class="p-4 bg-cyan-50 border-l-4 border-cyan-600 rounded-r-lg text-sm text-cyan-950 font-medium">
          <strong>Key Engineering Takeaway:</strong> ${escapeHtml(s.takeaway)}
        </div>
      ` : ''}
    </section>
  `).join('') : '';

  const tableHtml = b.tableData ? `
    <section id="spec-matrix" class="mt-10 mb-8 overflow-x-auto scroll-mt-20">
      <h3 class="text-xl font-bold text-slate-900 mb-4">${escapeHtml(b.tableData.title || b.tableData.caption || 'Engineering Specification Matrix')}</h3>
      <table class="w-full text-left text-sm border-collapse border border-slate-200 bg-white rounded-lg shadow-sm">
        <thead class="bg-slate-100 text-slate-900 border-b border-slate-200">
          <tr>
            ${b.tableData.headers.map(h => `<th class="p-3.5 font-semibold border-r border-slate-200 last:border-0">${escapeHtml(h)}</th>`).join('')}
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${b.tableData.rows.map(row => `
            <tr class="hover:bg-slate-50 transition-colors">
              ${row.map(cell => `<td class="p-3.5 border-r border-slate-200 last:border-0 text-slate-700">${escapeHtml(cell)}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </section>
  ` : '';

  const commercialHtml = normalizedCommUrl ? `
    <div class="mt-8 p-5 bg-cyan-50 border border-cyan-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        <span class="text-xs font-bold text-cyan-800 uppercase tracking-wider block">Commercial Engineering Reference</span>
        <a href="${normalizedCommUrl}" class="text-base font-bold text-cyan-950 hover:underline">
          ${escapeHtml(b.targetCommercialAnchor || b.title)} &rarr;
        </a>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <a href="${normalizedCommUrl}" class="bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all whitespace-nowrap">
          Explore Hardware
        </a>
        <a href="https://wa.me/918530753091?text=Hi%20Fludio,%20I%20need%20pricing%20%26%20CAD%20for%20${encodeURIComponent(b.targetCommercialAnchor || b.title)}" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-primary border border-secondary text-primary hover:text-white text-xs font-bold px-4 py-2 rounded-lg transition-all whitespace-nowrap inline-flex items-center gap-1.5">
          ${ICON_MSG_LINE.replace('w-4 h-4', 'w-3.5 h-3.5 text-secondary')} WhatsApp BOQ
        </a>
      </div>
    </div>
  ` : '';

  const faqsHtml = b.faqs && b.faqs.length > 0 ? `
    <section id="technical-faqs" class="mt-12 pt-8 border-t border-slate-200 scroll-mt-20">
      <h2 class="text-2xl font-bold text-slate-900 mb-6">Technical FAQs</h2>
      <div class="space-y-4">
        ${b.faqs.map(f => `
          <div class="p-5 bg-white border border-slate-200 rounded-xl shadow-sm">
            <h3 class="text-base font-bold text-slate-900 mb-2">${escapeHtml(f.question)}</h3>
            <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(f.answer)}</p>
          </div>
        `).join('')}
      </div>
    </section>
  ` : '';

  const fullHtml = `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(metaDesc)}" />
    <link rel="canonical" href="${canonicalUrl}" />

    <meta property="og:type" content="article" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Fludio Water Solutions" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(metaDesc)}" />
    <meta property="og:image" content="https://www.fludio.in${b.imageUrl}" />
    <meta property="og:locale" content="en_IN" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(metaDesc)}" />
    <meta name="twitter:image" content="https://www.fludio.in${b.imageUrl}" />

    ${COMMON_HEAD_SCRIPTS}

    <script type="application/ld+json">
${JSON.stringify(schemas, null, 2)}
    </script>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MV4WMJGG"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->

    <div id="root">
      ${renderNav()}

      <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-6 flex items-center gap-2">
          <a href="/" class="hover:text-cyan-600">Home</a>
          <span>/</span>
          <a href="/fountain-engineering-blog" class="hover:text-cyan-600">Engineering Blog</a>
          <span>/</span>
          <span class="text-slate-800 font-semibold">${escapeHtml(b.title)}</span>
        </nav>

        <header class="mb-8">
          <span class="bg-cyan-100 text-cyan-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            ${escapeHtml(b.category)} &bull; ${escapeHtml(b.readTime)}
          </span>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">
            ${escapeHtml(b.title)}
          </h1>
          <p class="text-lg text-slate-700 mt-4 leading-relaxed">
            ${escapeHtml(b.description)}
          </p>
        </header>

        <div class="rounded-2xl overflow-hidden border border-slate-200 shadow-md mb-8">
          <img src="${b.imageUrl}" alt="${escapeHtml(b.title)}" class="w-full h-auto object-cover max-h-[480px]" width="768" height="400" fetchpriority="high" />
        </div>

        <div class="prose prose-slate max-w-none">
          ${introHtml}
          ${tocHtml}
          ${sectionsHtml}
          ${tableHtml}
          ${commercialHtml}
          ${faqsHtml}
        </div>

        <div class="mt-16 p-8 bg-slate-900 rounded-2xl text-white">
          <h3 class="text-xl font-bold mb-2">Have a Fountain Project Requiring Expert Engineering?</h3>
          <p class="text-slate-400 text-sm mb-6">
            Consult with Fludio's hydraulic engineers for complete DMX 512 choreography, pump sizing, and certified 304L stainless steel hardware.
          </p>
          <a href="https://wa.me/918530753091?text=Hi%20Fludio,%20I%20read%20your%20article%20on%20${encodeURIComponent(b.title)}" target="_blank" rel="noopener noreferrer" class="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-lg inline-block shadow">
            Consult Our Engineering Team
          </a>
        </div>
      </article>

      ${renderFooter()}
    </div>
  </body>
</html>`;

  fs.writeFileSync(path.join(targetDir, 'index.html'), fullHtml, 'utf8');
});

// --------------------------------------------------------------------------
// 3. GENERATE 6 REGIONAL ENGINEERING HUBS (BEATING SYMPHONY IN INDIA)
// --------------------------------------------------------------------------
const regionalHubs = [
  {
    path: 'fountain-manufacturer-pune',
    city: 'Pune & PCMC',
    title: 'Musical Fountain Manufacturer in Pune | Fludio Works',
    desc: 'Pune musical fountain manufacturer at Narhe Dhayari. Turnkey DMX 512 dancing fountains, IP68 lights, dry decks & nozzles with 24-hour site support.',
    h1: 'Premier Musical Fountain Manufacturer & Contractor in Pune',
    sub: 'Direct engineering works at Khedekar Industrial Estate, Narhe Dhayari Road, Pune. Factory visits, live hydraulic testing, and 24-hour on-site engineer dispatch across Pune, PCMC, Baner, Hinjawadi, and Kothrud.',
    highlights: [
      'Pune Factory Direct: Visit our live demo test tank and manufacturing facility at Narhe Dhayari.',
      'Fast Field Support: 2-hour technician dispatch across Hinjawadi, Kharadi, Baner, and Chakan industrial corridors.',
      'Certified SS304L Fabrication: Built to withstand treated industrial and municipal water without corrosion.',
      'Turnkey Delivery: Hydraulic civil schematics, filtration, DMX512 programming, and lifetime AMC support.'
    ],
    faqs: [
      { question: 'Where is Fludio manufacturing factory located in Pune?', answer: 'Our registered manufacturing facility is located at Sr.no 38/1, Shed No.6, Khedekar Industrial Estate, Narhe Dhayari Road, Pune 411041. Clients and architects are welcome to schedule factory tours and inspect live water nozzle and light demonstrations.' },
      { question: 'Do you execute residential bungalow and commercial IT park fountains in Pune?', answer: 'Yes. Fludio engineers fountains for private bungalows in Kothrud, Koregaon Park, and Prabhat Road, as well as large-scale musical fountains for IT parks in Hinjawadi and Kharadi.' }
    ]
  },
  {
    path: 'fountain-manufacturer-mumbai',
    city: 'Mumbai, Thane & Navi Mumbai',
    title: 'Musical Fountain Manufacturer in Mumbai & Thane | Fludio',
    desc: 'Commercial musical fountain contractor in Mumbai, BKC, Thane & Navi Mumbai. Marine 316L IP68 underwater lights, sheetfalls & digital water curtains.',
    h1: 'Turnkey Musical Fountain Engineering in Mumbai, BKC & Thane',
    sub: 'Delivering coastal-resilient architectural water features for BKC corporate headquarters, luxury residential high-rises in South Mumbai, and municipal lake revitalizations in Thane and Navi Mumbai.',
    highlights: [
      'Marine-Grade 316L Stainless Steel: Engineered specifically for high-salinity coastal Mumbai humidity to eliminate pitting and staining.',
      'Expressway Dispatch: Seamless 3-hour mobilization from our Pune manufacturing facility to any Mumbai site via the Mumbai-Pune Expressway.',
      'Wind-Deflection Baffles: Specialized hydraulic nozzle configurations for high-altitude rooftop terraces and coastal seaside breezes.',
      'DMX 512 Indoor Water Walls: Silent, zero-splash indoor sheetfalls and digital water curtains for corporate lobbies in BKC and Lower Parel.'
    ],
    faqs: [
      { question: 'How do you prevent salt-air corrosion in Mumbai coastal fountains?', answer: 'For installations in Mumbai, Navi Mumbai, and Thane, Fludio utilizes marine-grade 316L stainless steel (containing 2-3% molybdenum) and specialized passivation treatments that guarantee lifetime protection against coastal atmospheric salinity.' },
      { question: 'Can Fludio handle high-rise rooftop water fountain installations in Mumbai?', answer: 'Yes. We engineer ultra-low weight stainless steel water manifolds, vibration-dampened submersible pumps, and acoustic baffles designed specifically for penthouses and luxury rooftop amenity decks.' }
    ]
  },
  {
    path: 'fountain-manufacturer-bengaluru',
    city: 'Bengaluru',
    title: 'Water Fountain Manufacturer in Bengaluru | Fludio India',
    desc: 'Turnkey commercial fountain engineering in Bengaluru. Interactive dry deck plazas, IT park reflection pools & DMX musical water shows across Whitefield.',
    h1: 'Commercial Water Fountain Engineering in Bengaluru',
    sub: 'Partnering with leading tech parks, corporate campuses, and luxury developers across Electronic City, Whitefield, Outer Ring Road, and North Bengaluru.',
    highlights: [
      'Water Conservation & Zero Waste: Advanced multi-stage sand, carbon, and cartridge filtration with 98%+ closed-loop water recirculation.',
      'Interactive Dry Deck Plazas: Flush-to-ground pedestrian interactive fountains with heel-safe SS304L grates for software tech parks.',
      'Smart Automation: Cloud-connected IoT fountain control panels compatible with Building Management Systems (BMS).',
      'LEED Green Building Compliance: Low-wattage 24V LED lighting and high-efficiency IE4 pumps to maximize building sustainability credits.'
    ],
    faqs: [
      { question: 'Do Fludio fountains integrate with Building Management Systems (BMS) in Bengaluru tech parks?', answer: 'Yes. Our DMX 512 and PLC control panels support Modbus, BACnet, and dry contact relays for seamless two-way integration with centralized corporate Building Management Systems.' },
      { question: 'What is the lead time for equipment delivery to Bengaluru?', answer: 'Standard catalog items like IP68 lights, nozzles, and dry deck solenoids are dispatched within 24 to 48 hours from our Pune works directly to Bengaluru sites.' }
    ]
  },
  {
    path: 'fountain-manufacturer-delhi-ncr',
    city: 'Delhi NCR, Gurgaon & Noida',
    title: 'Fountain Manufacturer in Delhi NCR & Noida | Fludio',
    desc: 'Turnkey musical fountain manufacturer serving Delhi NCR, Gurugram & Noida. CPWD-compliant municipal fountains, dry decks & floating lake aerators.',
    h1: 'Turnkey Musical Fountain Engineering in Delhi NCR',
    sub: 'Executing monumental municipal fountains, public square dry decks, and luxury farmhouse water features across New Delhi, Gurugram, Noida, and Greater Noida.',
    highlights: [
      'Hard Water Scale Resistance: Anti-scaling electromagnetic descalers and easy-access nozzle cleaning unions tailored for Northern Indian groundwater.',
      'Thermal Freeze Protection: Automated freeze-prevention cycles and low-temperature neoprene submersible cables rated to -10°C.',
      'Municipal & CPWD Standards: Complete compliance with Central Public Works Department electrical and hydraulic safety codes.',
      'Mega Show Choreography: Capable of synchronizing 100+ water jets with multi-color laser projections and spatial audio systems.'
    ],
    faqs: [
      { question: 'Do Fludio water fountains comply with CPWD and smart city tender standards?', answer: 'Yes. All Fludio hydraulic manifolds, IP68 underwater luminaires, and DMX control panels meet and exceed CPWD specifications, featuring certified 304L steel, SELV extra-low voltage, and 30mA RCD protection.' },
      { question: 'How do Fludio fountains handle high mineral content / hard water in Delhi NCR?', answer: 'We incorporate automated anti-scaling filtration and provide specialized ultrasonic descaling systems that prevent calcium carbonate buildup on precision nozzle orifices and LED glass lenses.' }
    ]
  },
  {
    path: 'fountain-manufacturer-hyderabad',
    city: 'Hyderabad & Telangana',
    title: 'Musical Fountain Manufacturer in Hyderabad | Fludio',
    desc: 'Leading musical fountain contractor in Hyderabad. Gated community cascades, HITEC City dry deck plazas & high-SOTR floating lake aerators.',
    h1: 'Turnkey Architectural Fountain Solutions in Hyderabad',
    sub: 'Designing iconic water features for premium gated villa communities, HITEC City commercial towers, Financial District plazas, and public lake aerations in Hyderabad.',
    highlights: [
      'Gated Community Specialists: Tranquil cascading sheetfalls and low-maintenance entry fountains for residential township projects.',
      '2D Robotic Dancing Nozzles: 360-degree motorized jets dancing in sub-millisecond precision with classical and contemporary music.',
      'Ecological Lake Aeration: High-volume 5 HP to 15 HP floating fountains to maintain dissolved oxygen levels and eliminate lake algae.',
      'Complete On-Site Commissioning: Dedicated Fludio field engineers handle installation, piping pressure tests, and sound programming on-site.'
    ],
    faqs: [
      { question: 'Can Fludio assist with lake restoration and aeration in Hyderabad townships?', answer: 'Yes. Our floating lake aerators circulate up to 3,000,000 liters of water per day, increasing dissolved oxygen to 6+ ppm, suppressing anaerobic odor, and clarifying residential township lakes.' },
      { question: 'Do you offer Annual Maintenance Contracts (AMC) in Hyderabad?', answer: 'Yes, Fludio provides full-year comprehensive AMCs including quarterly preventive pump inspections, lighting photometric tests, water chemistry checks, and DMX show reprogramming.' }
    ]
  },
  {
    path: 'fountain-manufacturer-resorts-hotels',
    city: 'Goa & Luxury Resorts',
    title: 'Luxury Hotel & Resort Fountain Design India | Fludio',
    desc: 'Turnkey resort & hospitality fountain engineering for Goa, Udaipur, Jaipur & Kerala. Acoustic sheetfalls, infinity lagoons & nocturnal LED features.',
    h1: 'Turnkey Water Feature Engineering for Luxury Hotels & Resorts',
    sub: 'Crafting unforgettable guest arrival experiences, acoustic waterfall walls, and nocturnal illuminated water features for 5-star hotels and heritage palaces across Goa, Rajasthan, and Kerala.',
    highlights: [
      'Acoustic Decibel Tuning: Precision-engineered weir edges deliver soothing, low-decibel ambient water sounds that enhance guest relaxation.',
      'Zero-Splash Spillover Technology: Safe for high-traffic hotel lobbies, poolside decks, and fine dining alfresco patios.',
      'Heritage & Palace Aesthetics: Seamless integration of classic stone craftsmanship with concealed cutting-edge DMX 512 automation.',
      'Low-Maintenance Operation: Automated water-level sensing and multi-cyclone sediment filtration minimize daily hotel engineering upkeep.'
    ],
    faqs: [
      { question: 'How do you ensure quiet fountain operation near luxury resort guest suites?', answer: 'We calculate water impact velocity and use custom curved sheetfall weir geometries with submerged acoustic absorption baffles, keeping sound levels below 45 dB for tranquil nocturnal guest comfort.' },
      { question: 'Do you execute projects in remote resort locations in Rajasthan or Goa?', answer: 'Yes. Fludio delivers turnkey pre-fabricated skid-mounted pump and control modules that simplify on-site civil connections and reduce remote installation timelines by over 50%.' }
    ]
  }
];

regionalHubs.forEach(hub => {
  const targetDir = path.join(__dirname, hub.path);
  ensureDirSync(targetDir);

  const canonicalUrl = `https://www.fludio.in/${hub.path}`;
  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.fludio.in/" },
      { "@type": "ListItem", "position": 2, "name": "Regional Engineering Hubs", "item": "https://www.fludio.in/fountain-design-installation-services" },
      { "@type": "ListItem", "position": 3, "name": hub.h1, "item": canonicalUrl }
    ]
  };

  const localHubSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    "name": hub.h1,
    "serviceType": "Musical Fountain Manufacturing & Installation",
    "provider": { "@id": "https://www.fludio.in/#organization" },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": hub.city
    },
    "description": hub.desc,
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": hub.faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer }
    }))
  };

  const schemas = [SHARED_ORG_SCHEMA, SHARED_LOCAL_SCHEMA, breadcrumbsSchema, localHubSchema, faqSchema];

  const fullHtml = `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <title>${escapeHtml(hub.title)}</title>
    <meta name="description" content="${escapeHtml(hub.desc)}" />
    <link rel="canonical" href="${canonicalUrl}" />

    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Fludio Water Solutions" />
    <meta property="og:title" content="${escapeHtml(hub.title)}" />
    <meta property="og:description" content="${escapeHtml(hub.desc)}" />
    <meta property="og:image" content="https://www.fludio.in/images/Fludio-Logo-Color.webp" />
    <meta property="og:locale" content="en_IN" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(hub.title)}" />
    <meta name="twitter:description" content="${escapeHtml(hub.desc)}" />
    <meta name="twitter:image" content="https://www.fludio.in/images/Fludio-Logo-Color.webp" />

    ${COMMON_HEAD_SCRIPTS}

    <script type="application/ld+json">
${JSON.stringify(schemas, null, 2)}
    </script>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MV4WMJGG"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->

    <div id="root">
      ${renderNav()}

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-6 flex items-center gap-2">
          <a href="/" class="hover:text-cyan-600">Home</a>
          <span>/</span>
          <a href="/fountain-design-installation-services" class="hover:text-cyan-600">Services</a>
          <span>/</span>
          <span class="text-slate-800 font-semibold">${escapeHtml(hub.city)} Hub</span>
        </nav>

        <header class="max-w-3xl mb-12">
          <span class="bg-cyan-100 text-cyan-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Regional Engineering Hub &bull; ${escapeHtml(hub.city)}
          </span>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">
            ${escapeHtml(hub.h1)}
          </h1>
          <p class="text-base sm:text-lg text-slate-700 mt-4 leading-relaxed">
            ${escapeHtml(hub.sub)}
          </p>
          <div class="mt-6 flex flex-wrap gap-4">
            <a href="https://wa.me/918530753091?text=Hi%20Fludio,%20I%20am%20inquiring%20about%20fountain%20engineering%20in%20${encodeURIComponent(hub.city)}" target="_blank" rel="noopener noreferrer" class="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition-all flex items-center gap-2">
              ${ICON_MSG_LINE} WhatsApp Engineering Team
            </a>
            <a href="tel:+918530753091" class="border border-slate-300 hover:border-cyan-600 hover:text-cyan-600 text-slate-700 font-semibold px-6 py-3 rounded-lg transition-all flex items-center gap-2">
              ${ICON_PHONE_LINE} +91 85307 53091
            </a>
          </div>
        </header>

        <!-- Regional Highlights Grid -->
        <section class="mt-8 mb-14">
          <h2 class="text-2xl font-bold text-slate-900 mb-6">Regional Engineering &amp; Contracting Advantages</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${hub.highlights.map(hl => `
              <div class="p-6 bg-white border border-slate-200 rounded-xl shadow-sm flex items-start gap-4">
                <svg class="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                <p class="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">${escapeHtml(hl)}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Product Solutions Grid -->
        <section class="mt-12 mb-16">
          <h2 class="text-2xl font-bold text-slate-900 mb-3">Certified Hardware &amp; Fountain Systems Available</h2>
          <p class="text-sm text-slate-600 mb-8">Manufactured at our Pune works with direct logistics to ${escapeHtml(hub.city)} sites.</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${products.slice(0, 6).map(p => {
              const s = Fh[p.id] || p.id;
              return `
                <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <img src="${p.imageUrl}" alt="${escapeHtml(p.title)}" class="w-full h-44 object-cover" width="400" height="176" loading="lazy" />
                  <div class="p-5">
                    <span class="text-xs font-bold text-cyan-600 uppercase">${escapeHtml(p.category)}</span>
                    <h3 class="text-base font-bold text-slate-900 mt-1 mb-2">
                      <a href="/water-fountain-products/${s}" class="hover:text-cyan-600">${escapeHtml(p.title)}</a>
                    </h3>
                    <p class="text-xs text-slate-600 line-clamp-2 mb-3">${escapeHtml(p.description)}</p>
                    <a href="/water-fountain-products/${s}" class="text-xs font-semibold text-cyan-600 hover:text-cyan-700">View Technical Specs &rarr;</a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        ${renderComparisonTable(hub.city + ' Commercial Fountains')}

        <!-- Regional FAQs -->
        <section class="mt-14 mb-16">
          <h2 class="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions: ${escapeHtml(hub.city)} Projects</h2>
          <div class="space-y-4">
            ${hub.faqs.map(f => `
              <div class="p-5 bg-white border border-slate-200 rounded-xl shadow-sm">
                <h3 class="text-base font-bold text-slate-900 mb-2">${escapeHtml(f.question)}</h3>
                <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(f.answer)}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- CTA Box -->
        <section class="bg-slate-900 text-white rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-xl">
          <h2 class="text-2xl sm:text-3xl font-extrabold mb-3">Schedule an Engineering Consultation for ${escapeHtml(hub.city)}</h2>
          <p class="text-slate-400 text-sm max-w-xl mx-auto mb-6">
            We provide free initial hydraulic feasibility reviews, preliminary civil drawings, and budget BOQs for architects and developers.
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <a href="tel:+918530753091" class="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-lg shadow">
              Direct Phone: +91 85307 53091
            </a>
            <a href="mailto:info@fludio.in?subject=Project%20Inquiry%20-%20${encodeURIComponent(hub.city)}" class="border border-slate-700 hover:border-slate-500 text-white font-semibold px-6 py-3 rounded-lg">
              Email Tender Documents
            </a>
          </div>
        </section>
      </main>

      ${renderFooter()}
    </div>
  </body>
</html>`;

  fs.writeFileSync(path.join(targetDir, 'index.html'), fullHtml, 'utf8');
  console.log(`Generated Regional Hub: /${hub.path}/index.html`);
});

// --------------------------------------------------------------------------
// 4. GENERATE CORE HUB PAGES
// --------------------------------------------------------------------------
const coreHubs = [
  {
    path: 'water-fountain-products',
    title: 'Water Fountain Products & Equipment Catalog | Fludio India',
    desc: '37 commercial fountain systems & parts in SS304L: IP68 lights, dancing nozzles, DMX512 panels, dry deck jets & lake aerators. Factory pricing & BOQ.',
    h1: 'Commercial Water Fountain Equipment & Hydraulic Hardware',
    sub: 'Certified IP68 submersible lighting, CNC machined 304L stainless steel nozzles, and millisecond DMX 512 PLC automation manufactured in Pune for PAN-India deployment.'
  },
  {
    path: 'fountain-design-installation-services',
    title: 'Turnkey Fountain Design & Installation India | Fludio',
    desc: 'Turnkey musical fountain design, CAD/BIM engineering, 3D fluid simulation, PLC automation & nationwide commissioning across India.',
    h1: 'Turnkey Fountain Engineering & Installation Services',
    sub: 'From preliminary architectural concept and hydraulic schematics to on-site commissioning and lifetime AMC maintenance across India.'
  },
  {
    path: 'about-water-fountain-engineers',
    title: 'About Fludio Water Solutions | Fountain Engineers India',
    desc: 'Meet Fludio Water Solutions in Pune — ISO-aligned musical fountain manufacturer & hydraulic engineering team with 300+ installations PAN India.',
    h1: 'Engineering Water into Synchronized Living Art',
    sub: 'Headquartered at Narhe Dhayari Industrial Estate, Pune, Fludio combines precision 304L metallurgy, industrial automation, and acoustic choreography.'
  },
  {
    path: 'water-fountain-projects-portfolio',
    title: 'Fountain Projects & Installations Portfolio | Fludio',
    desc: 'See completed musical dancing fountains, dry deck plazas, digital water curtains & hotel water features delivered by Fludio across India.',
    h1: 'Featured Commercial & Municipal Installations',
    sub: 'Delivering turnkey architectural and musical fountain landmarks for smart cities, commercial tech parks, luxury resorts, and civic plazas.'
  },
  {
    path: 'fountain-engineering-blog',
    title: 'Fountain Engineering Blog & Design Guides | Fludio India',
    desc: '82 technical guides on musical fountain cost, DMX512 choreography, dry deck hydraulics, IP68 LED lighting, nozzle sizing & lake aeration.',
    h1: 'Fountain Engineering Technical Publications',
    sub: 'In-depth engineering whitepapers, hydraulic design guides, and automation standards authored by Fludio engineering specialists.'
  },
  {
    path: 'water-fountain-faqs',
    title: 'Water Fountain FAQs, Pricing & Tech Specs | Fludio',
    desc: 'Answers on commercial musical fountain cost in India, maintenance, DMX512 control, filtration, AMC & civil basin requirements.',
    h1: 'Frequently Asked Questions & Technical Advisory',
    sub: 'Clear, transparent answers to design, cost, power, and maintenance questions for architects, municipal bodies, and developers.'
  },
  {
    path: 'client-reviews-testimonials',
    title: 'Verified Client Reviews & Testimonials | Fludio India',
    desc: 'Rated 5.0/5 across 24 verified Google reviews and 300+ fountain installations from commercial developers, architects & municipal bodies across India.',
    h1: 'Client Endorsements & Proven Track Record',
    sub: 'Rated 5.0 out of 5 across 24 verified Google reviews and 300+ commercial and public fountain installations nationwide.'
  },
  {
    path: 'contact-water-fountain-experts',
    title: 'Contact Fludio Fountain Engineers & Get Quote | Pune',
    desc: 'Call +91 85307 53091 or email info@fludio.in for custom fountain BOQ, AutoCAD schematics & PAN-India site visits from Fludio Pune.',
    h1: 'Connect with Our Fountain Engineering Team',
    sub: 'Submit architectural drawings, request turnkey tenders, or schedule an on-site consultation anywhere in India.'
  }
];

coreHubs.forEach(hub => {
  const targetDir = path.join(__dirname, hub.path);
  ensureDirSync(targetDir);

  const canonicalUrl = `https://www.fludio.in/${hub.path}`;
  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.fludio.in/" },
      { "@type": "ListItem", "position": 2, "name": hub.h1, "item": canonicalUrl }
    ]
  };

  const schemas = [SHARED_ORG_SCHEMA, SHARED_LOCAL_SCHEMA, breadcrumbsSchema];

  if (hub.path === 'water-fountain-faqs') {
    const faqsData = require('./extracted_faqs.json');
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqsData.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    });
  } else if (hub.path === 'fountain-design-installation-services') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      "name": "Turnkey Fountain Engineering & Installation Services",
      "provider": { "@id": "https://www.fludio.in/#organization" },
      "areaServed": "India",
      "serviceType": "Turnkey Aquatic Engineering & Musical Fountain Construction",
      "description": hub.desc
    });
  } else if (hub.path === 'about-water-fountain-engineers') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": `${canonicalUrl}#about`,
      "name": hub.h1,
      "description": hub.desc,
      "mainEntity": { "@id": "https://www.fludio.in/#organization" }
    });
  } else if (hub.path === 'contact-water-fountain-experts') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": `${canonicalUrl}#contact`,
      "name": hub.h1,
      "description": hub.desc
    });
  }

  const fullHtml = `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <title>${escapeHtml(hub.title)}</title>
    <meta name="description" content="${escapeHtml(hub.desc)}" />
    <link rel="canonical" href="${canonicalUrl}" />

    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:site_name" content="Fludio Water Solutions" />
    <meta property="og:title" content="${escapeHtml(hub.title)}" />
    <meta property="og:description" content="${escapeHtml(hub.desc)}" />
    <meta property="og:image" content="https://www.fludio.in/images/Fludio-Logo-Color.webp" />
    <meta property="og:locale" content="en_IN" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(hub.title)}" />
    <meta name="twitter:description" content="${escapeHtml(hub.desc)}" />
    <meta name="twitter:image" content="https://www.fludio.in/images/Fludio-Logo-Color.webp" />

    ${COMMON_HEAD_SCRIPTS}

    <script type="application/ld+json">
${JSON.stringify(schemas, null, 2)}
    </script>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MV4WMJGG"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->

    <div id="root">
      ${renderNav()}

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header class="text-center max-w-3xl mx-auto mb-16">
          <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">${escapeHtml(hub.h1)}</h1>
          <p class="text-base sm:text-lg text-slate-600 leading-relaxed">${escapeHtml(hub.sub)}</p>
        </header>

        ${hub.path === 'fountain-engineering-blog' ? `
        <div class="flex items-center justify-center flex-wrap gap-2 mb-12">
          <span class="px-4.5 py-2 rounded-full font-headline text-xs font-bold bg-slate-900 text-white shadow-sm">All (${blogs.length})</span>
          <span class="px-4.5 py-2 rounded-full font-headline text-xs font-bold bg-white border border-slate-200 text-slate-600">Hydraulic Engineering (${blogs.filter(b=>b.category==='Hydraulic Engineering').length})</span>
          <span class="px-4.5 py-2 rounded-full font-headline text-xs font-bold bg-white border border-slate-200 text-slate-600">Public Plazas & Commercial (${blogs.filter(b=>b.category==='Public Plazas & Commercial').length})</span>
          <span class="px-4.5 py-2 rounded-full font-headline text-xs font-bold bg-white border border-slate-200 text-slate-600">Automation & Controls (${blogs.filter(b=>b.category==='Automation & Controls').length})</span>
          <span class="px-4.5 py-2 rounded-full font-headline text-xs font-bold bg-white border border-slate-200 text-slate-600">Sustainable Water Systems (${blogs.filter(b=>b.category==='Sustainable Water Systems').length})</span>
          <span class="px-4.5 py-2 rounded-full font-headline text-xs font-bold bg-white border border-slate-200 text-slate-600">Architectural Design (${blogs.filter(b=>b.category==='Architectural Design').length})</span>
          <span class="px-4.5 py-2 rounded-full font-headline text-xs font-bold bg-white border border-slate-200 text-slate-600">Municipal Infrastructure (${blogs.filter(b=>b.category==='Municipal Infrastructure').length})</span>
          <span class="px-4.5 py-2 rounded-full font-headline text-xs font-bold bg-white border border-slate-200 text-slate-600">Luxury Hospitality (${blogs.filter(b=>b.category==='Luxury Hospitality').length})</span>
          <span class="px-4.5 py-2 rounded-full font-headline text-xs font-bold bg-white border border-slate-200 text-slate-600">Lighting & Electrical Guides (${blogs.filter(b=>b.category==='Lighting & Electrical Guides').length})</span>
        </div>
        ` : ''}

        ${hub.path === 'client-reviews-testimonials' ? `
        <!-- Google Reviews Official Header Badge & Interactive Carousel Section -->
        <div class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
              <svg class="w-8 h-8" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
            </div>
            <div>
              <h2 class="font-headline text-lg font-bold text-slate-900">Fludio Water Solutions, Pune</h2>
              <p class="text-xs text-slate-500">Official Google My Business Profile &bull; Narhe Dhayari Industrial Estate, Pune</p>
            </div>
          </div>
          <div class="flex flex-col items-center md:items-end gap-1.5">
            <div class="flex items-center gap-1.5">
              <span class="text-amber-400 text-lg">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <span class="font-headline text-xl font-extrabold text-slate-900">5.0 / 5.0</span>
            </div>
            <p class="text-xs text-slate-500 font-medium">Verified by 24 client reviews on Google</p>
          </div>
          <div class="flex items-center gap-3">
            <a href="https://share.google/dA2tME9tn7KujiqkO" target="_blank" rel="noopener noreferrer" class="bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-sm transition-all flex items-center gap-2">
              <span>View on Google Maps</span> &rarr;
            </a>
            <a href="https://share.google/dA2tME9tn7KujiqkO" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-xs px-4 py-3 rounded-xl shadow-xs transition-all flex items-center gap-1.5">
              <span>Write a Review</span>
            </a>
          </div>
        </div>

        <!-- Interactive Scrolling Carousel Section -->
        <div class="mb-14 bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span class="text-xs font-bold uppercase tracking-wider text-cyan-800">Live Client Feedback</span>
              </div>
              <h3 class="text-xl font-extrabold text-slate-900">Google Reviews Scrolling Showcase</h3>
              <p class="text-xs text-slate-500 mt-1">Hover over any card to pause auto-scrolling and read full review.</p>
            </div>
            <div class="flex items-center gap-2.5">
              <button id="hub-carousel-prev" aria-label="Previous review" class="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-all shadow-xs cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button id="hub-carousel-next" aria-label="Next review" class="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-all shadow-xs cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>

          <div id="hub-carousel-container" class="overflow-hidden">
            <div id="hub-carousel-track" class="flex gap-5 transition-transform duration-500 ease-out">
              ${reviews.map(r => `
                <div class="hub-carousel-slide shrink-0 w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.833rem)] bg-white border border-slate-200 rounded-xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                      <div class="flex items-center gap-1">
                        <span class="text-amber-400 text-sm">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                        <span class="text-xs font-bold text-slate-800">5.0</span>
                      </div>
                      <span class="text-[11px] text-slate-400 font-mono">${escapeHtml(r.date)}</span>
                    </div>
                    <div class="mb-3">
                      <span class="inline-flex items-center text-[10px] font-bold uppercase tracking-wider text-cyan-800 bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded">
                        ${escapeHtml(r.projectTag)}
                      </span>
                    </div>
                    <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                      &ldquo;${escapeHtml(r.text)}&rdquo;
                    </p>
                  </div>
                  <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div class="flex items-center gap-2.5">
                      <div class="w-9 h-9 rounded-full bg-cyan-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                        ${escapeHtml(r.avatarText)}
                      </div>
                      <div>
                        <h4 class="font-bold text-slate-900 text-xs flex items-center gap-1">
                          ${escapeHtml(r.author)}
                          <span class="text-emerald-500 font-bold" title="Verified Google Review">&#10003;</span>
                        </h4>
                        <p class="text-[10px] text-slate-500">${escapeHtml(r.role)}</p>
                      </div>
                    </div>
                    <a href="https://share.google/dA2tME9tn7KujiqkO" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 text-xs font-bold flex items-center gap-1" title="View on Google Maps">
                      Google &rarr;
                    </a>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          <div id="hub-carousel-dots" class="flex justify-center items-center gap-2 mt-6"></div>
        </div>

        <script>
        (function() {
          const track = document.getElementById('hub-carousel-track');
          const prevBtn = document.getElementById('hub-carousel-prev');
          const nextBtn = document.getElementById('hub-carousel-next');
          const dotsContainer = document.getElementById('hub-carousel-dots');
          const container = document.getElementById('hub-carousel-container');
          if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

          const slides = track.querySelectorAll('.hub-carousel-slide');
          const totalSlides = slides.length;
          let currentIndex = 0;
          let isHovered = false;
          let autoSlideTimer = null;

          function getVisibleCount() {
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 640) return 2;
            return 1;
          }

          function getMaxIndex() {
            return Math.max(0, totalSlides - getVisibleCount());
          }

          function updateCarousel() {
            const maxIdx = getMaxIndex();
            if (currentIndex > maxIdx) currentIndex = maxIdx;
            const slideWidthPercent = 100 / getVisibleCount();
            track.style.transform = 'translateX(-' + (currentIndex * slideWidthPercent) + '%)';

            dotsContainer.innerHTML = '';
            for (let i = 0; i <= maxIdx; i++) {
              const dot = document.createElement('button');
              dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
              dot.className = 'w-2.5 h-2.5 rounded-full transition-all cursor-pointer ' + 
                (i === currentIndex ? 'bg-cyan-600 w-6' : 'bg-slate-300 hover:bg-slate-400');
              dot.addEventListener('click', function() {
                currentIndex = i;
                updateCarousel();
                resetTimer();
              });
              dotsContainer.appendChild(dot);
            }
          }

          function nextSlide() {
            const maxIdx = getMaxIndex();
            currentIndex = currentIndex >= maxIdx ? 0 : currentIndex + 1;
            updateCarousel();
          }

          function prevSlide() {
            const maxIdx = getMaxIndex();
            currentIndex = currentIndex <= 0 ? maxIdx : currentIndex - 1;
            updateCarousel();
          }

          function startTimer() {
            if (autoSlideTimer) clearInterval(autoSlideTimer);
            autoSlideTimer = setInterval(function() {
              if (!isHovered) nextSlide();
            }, 4500);
          }

          function resetTimer() {
            startTimer();
          }

          prevBtn.addEventListener('click', function() { prevSlide(); resetTimer(); });
          nextBtn.addEventListener('click', function() { nextSlide(); resetTimer(); });

          if (container) {
            container.addEventListener('mouseenter', function() { isHovered = true; });
            container.addEventListener('mouseleave', function() { isHovered = false; });
          }

          window.addEventListener('resize', updateCarousel);
          updateCarousel();
          startTimer();
        })();
        </script>
        ` : ''}

        ${hub.path === 'fountain-engineering-blog' ? `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          ${blogs.map(b => `
            <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <img src="${b.imageUrl}" alt="${escapeHtml(b.title)}" class="w-full h-48 object-cover" width="400" height="192" loading="lazy" />
                <div class="p-6">
                  <div class="flex items-center justify-between text-xs font-bold text-cyan-600 uppercase tracking-wider mb-2">
                    <span>${escapeHtml(b.category)}</span>
                    <span class="text-slate-400 font-normal">${escapeHtml(b.readTime)}</span>
                  </div>
                  <h3 class="text-lg font-bold text-slate-900 mb-2">
                    <a href="/fountain-engineering-blog/${b.id}" class="hover:text-cyan-600 transition-colors">${escapeHtml(b.title)}</a>
                  </h3>
                  <p class="text-sm text-slate-600 line-clamp-3 mb-4">${escapeHtml(b.description)}</p>
                </div>
              </div>
              <div class="px-6 pb-6 pt-0">
                <a href="/fountain-engineering-blog/${b.id}" class="text-sm font-semibold text-cyan-600 hover:text-cyan-700 flex items-center gap-1">
                  Read Technical Guide &rarr;
                </a>
              </div>
            </div>
          `).join('')}
        </div>
        ` : ''}

        ${hub.path === 'client-reviews-testimonials' ? `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          ${reviews.map(r => `
            <div class="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between gap-3 mb-4">
                  <div class="flex items-center gap-2">
                    <span class="text-amber-400 text-sm">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                    <span class="text-xs font-bold text-slate-800">5.0</span>
                  </div>
                  <span class="text-[11px] text-slate-400 font-mono font-medium">${escapeHtml(r.date)}</span>
                </div>
                <div class="mb-3.5">
                  <span class="inline-flex items-center text-[10px] font-bold uppercase tracking-wider text-cyan-800 bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded-md">
                    ${escapeHtml(r.projectTag)}
                  </span>
                </div>
                <p class="text-slate-600 text-sm leading-relaxed mb-4">
                  &ldquo;${escapeHtml(r.text)}&rdquo;
                </p>
              </div>
              <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-cyan-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    ${escapeHtml(r.avatarText)}
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-900 text-xs flex items-center gap-1">
                      ${escapeHtml(r.author)}
                      <span class="text-emerald-500 font-bold" title="Verified Google Review">&#10003;</span>
                    </h4>
                    <p class="text-[11px] text-slate-500">${escapeHtml(r.role)}</p>
                  </div>
                </div>
                <a href="https://share.google/dA2tME9tn7KujiqkO" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 text-xs font-bold flex items-center gap-1">
                  Google &rarr;
                </a>
              </div>
            </div>
          `).join('')}
        </div>
        ` : ''}

        ${hub.path === 'water-fountain-products' ? renderProductsHubContent(products, Fh, getNormalizedCategory) : ''}
        ${hub.path === 'fountain-design-installation-services' ? renderServicesHubContent() : ''}
        ${hub.path === 'about-water-fountain-engineers' ? renderAboutHubContent() : ''}
        ${hub.path === 'water-fountain-projects-portfolio' ? renderProjectsHubContent() : ''}
        ${hub.path === 'water-fountain-faqs' ? renderFaqsHubContent() : ''}
        ${hub.path === 'contact-water-fountain-experts' ? renderContactHubContent() : ''}

        <div class="mt-16 bg-slate-900 text-white rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-xl">
          <h2 class="text-2xl sm:text-3xl font-extrabold mb-3">Consult Fludio Technical Engineering Works</h2>
          <p class="text-slate-400 text-sm max-w-xl mx-auto mb-6">
            Direct dispatch from Narhe Dhayari Industrial Estate, Pune with complete on-site civil and electrical installation support across India.
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <a href="tel:+918530753091" class="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-lg shadow">
              Call +91 85307 53091
            </a>
            <a href="https://wa.me/918530753091?text=Hi%20Fludio,%20I%20would%20like%20to%20consult%20on%20a%20fountain%20project." target="_blank" rel="noopener noreferrer" class="border border-slate-700 hover:border-slate-500 text-white font-semibold px-6 py-3 rounded-lg">
              WhatsApp Engineering Team
            </a>
          </div>
        </div>
      </main>

      ${renderFooter()}
    </div>
  </body>
</html>`;

  fs.writeFileSync(path.join(targetDir, 'index.html'), fullHtml, 'utf8');
});

// --------------------------------------------------------------------------
// 5. OVERHAUL XML SITEMAP INCLUDING REGIONAL HUBS & IMAGES
// --------------------------------------------------------------------------
const today = '2026-11-28';
const HERO_DEMO_VIDEOS = [
  { thumb: '/images/musical_fountain_hero.jpg', content: '/videos/fludio-musical-dancing-fountain-choreography-show-01.mp4', title: 'Amenora Grand Musical Dancing Fountain Show', desc: 'Variable frequency pumps synchronized with DMX 512 RGBW lighting in Pune.' },
  { thumb: '/images/realtime-projects/fludio-architectural-sheetfall-waterfall-wall-cascade-01.jpeg', content: '/videos/fludio-architectural-sheetfall-waterfall-cascade-video-01.mp4', title: 'SS304L Architectural Sheetfall Waterfall Weir', desc: 'Glass-like laminar cascade blade engineered for luxury hotel atriums and resorts.' },
  { thumb: '/images/realtime-projects/fludio-completed-commercial-residential-fountain-installation-01.jpeg', content: '/videos/fludio-interactive-dry-deck-plaza-fountain-video-01.mp4', title: 'Interactive Dry Deck Plaza Fountain', desc: 'Sub-millisecond 24V submersible solenoid valves with pedestrian grates.' },
  { thumb: '/images/realtime-projects/fludio-digital-water-curtain-programmable-display-01.jpeg', content: '/videos/fludio-digital-water-curtain-interactive-rainfall-video-01.mp4', title: 'Interactive Digital Water Curtain Display', desc: 'High-density graphical falling water printer displaying logos and patterns.' },
  { thumb: '/images/realtime-projects/fludio-solar-floating-lake-aerator-system-01.jpeg', content: '/videos/fludio-solar-floating-lake-aerator-water-quality-video-01.mp4', title: 'Solar Floating Lake Aerator System', desc: 'Zero-grid high-SOTR floating aerator restoring dissolved oxygen in township lakes.' },
  { thumb: '/images/realtime-projects/fludio-architectural-static-pool-fountain-installation-01.jpeg', content: '/videos/fludio-water-screen-multimedia-video-projection-show-01.mp4', title: '3D Water Screen Laser & Video Projection', desc: 'Wide semi-circular hydro-shield fan screen for evening civic multimedia shows.' }
];

let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  
  <!-- Primary Landing Page -->
  <url>
    <loc>https://www.fludio.in/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.00</priority>
    <image:image>
      <image:loc>https://www.fludio.in/images/Fludio-Logo-Color.webp</image:loc>
      <image:title>Fludio Water Solutions Logo</image:title>
      <image:caption>Premier Musical Fountain Manufacturer and Fountain Solutions PAN India</image:caption>
    </image:image>
    <image:image>
      <image:loc>https://www.fludio.in/images/musical_fountain_hero.jpg</image:loc>
      <image:title>Turnkey Musical Fountain Engineering</image:title>
      <image:caption>Automated Musical Fountain Show with DMX 512 Lighting and Audio Sync</image:caption>
    </image:image>${HERO_DEMO_VIDEOS.map(v => `
    <video:video>
      <video:thumbnail_loc>https://www.fludio.in${v.thumb}</video:thumbnail_loc>
      <video:title>${escapeHtml(v.title)}</video:title>
      <video:description>${escapeHtml(v.desc)}</video:description>
      <video:content_loc>https://www.fludio.in${v.content}</video:content_loc>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`).join('')}
  </url>

  <!-- Core Hub Pages -->
  <url>
    <loc>https://www.fludio.in/water-fountain-products</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>https://www.fludio.in/images/fountain_nozzle.jpg</image:loc>
      <image:title>Fludio 37 Fountain Hardware Systems Catalog</image:title>
      <image:caption>SS304L fountain nozzles, IP68 LED underwater spotlights, and DMX512 control panels</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://www.fludio.in/fountain-design-installation-services</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.90</priority>
    <image:image>
      <image:loc>https://www.fludio.in/images/musical_fountain_hero.jpg</image:loc>
      <image:title>Turnkey Musical Fountain Design &amp; Installation India</image:title>
      <image:caption>CAD schematics, hydraulic sizing, Pune factory fabrication, and PAN-India commissioning</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://www.fludio.in/about-water-fountain-engineers</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>https://www.fludio.in/images/business_deal_handshake.jpg</image:loc>
      <image:title>Fludio Water Solutions Engineering Works Pune</image:title>
      <image:caption>Precision 304L stainless steel fountain engineering works in Narhe Dhayari, Pune</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://www.fludio.in/water-fountain-projects-portfolio</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.90</priority>
    <image:image>
      <image:loc>https://www.fludio.in/images/realtime-projects/fludio-musical-dancing-fountain-installation-pune-01.jpeg</image:loc>
      <image:title>Fludio Real-Time Commercial Fountain Portfolio</image:title>
      <image:caption>Completed musical fountains, sheetfalls, and dry deck plazas across India</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://www.fludio.in/fountain-engineering-blog</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>https://www.fludio.in/images/musical_fountain_hero.jpg</image:loc>
      <image:title>Fludio Fountain Engineering Knowledge Base</image:title>
      <image:caption>82 technical engineering articles on fountain nozzles, DMX512 automation, and hydraulics</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://www.fludio.in/water-fountain-faqs</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.80</priority>
  </url>
  <url>
    <loc>https://www.fludio.in/client-reviews-testimonials</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.80</priority>
  </url>
  <url>
    <loc>https://www.fludio.in/contact-water-fountain-experts</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
`;

// Regional Hubs
regionalHubs.forEach(hub => {
  sitemapXml += `
  <url>
    <loc>https://www.fludio.in/${hub.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.92</priority>
    <image:image>
      <image:loc>https://www.fludio.in/images/Fludio-Logo-Color.webp</image:loc>
      <image:title>${escapeHtml(hub.h1)}</image:title>
      <image:caption>${escapeHtml(hub.desc)}</image:caption>
    </image:image>
  </url>`;
});

// Products with gallery images AND product demonstration videos
products.forEach(p => {
  const slug = Fh[p.id] || p.id;
  const allMedia = PRODUCT_MEDIA[p.id] || [];
  const mediaImgs = allMedia.filter(m => !m.type || m.type === 'image');
  const mediaVids = allMedia.filter(m => m.type === 'video' && m.src);
  const imgs = [];
  if (p.imageUrl) imgs.push({ src: p.imageUrl, title: p.title });
  for (const m of mediaImgs) {
    if (m.src && !imgs.some(x => x.src === m.src) && imgs.length < 8) {
      imgs.push({ src: m.src, title: m.title || p.title });
    }
  }
  const thumbSrc = imgs[0] ? imgs[0].src : '/images/musical_fountain_hero.jpg';
  sitemapXml += `
  <url>
    <loc>https://www.fludio.in/water-fountain-products/${slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.90</priority>${imgs.map(im => `
    <image:image>
      <image:loc>https://www.fludio.in${im.src}</image:loc>
      <image:title>${escapeHtml(im.title || p.title)}</image:title>
      <image:caption>${escapeHtml(p.description.slice(0, 150))}</image:caption>
    </image:image>`).join('')}${mediaVids.slice(0, 4).map(vid => `
    <video:video>
      <video:thumbnail_loc>https://www.fludio.in${thumbSrc}</video:thumbnail_loc>
      <video:title>${escapeHtml(vid.title || p.title)}</video:title>
      <video:description>${escapeHtml(p.description.slice(0, 150))}</video:description>
      <video:content_loc>https://www.fludio.in${vid.src}</video:content_loc>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`).join('')}
  </url>`;
});

// Blogs with images
blogs.forEach(b => {
  sitemapXml += `
  <url>
    <loc>https://www.fludio.in/fountain-engineering-blog/${b.id}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>https://www.fludio.in${b.imageUrl}</image:loc>
      <image:title>${escapeHtml(b.title)}</image:title>
      <image:caption>${escapeHtml(b.description.slice(0, 150))}</image:caption>
    </image:image>
  </url>`;
});

sitemapXml += `\n</urlset>\n`;

fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemapXml, 'utf8');
console.log('=== All static pages, regional hubs, comparison tables, and sitemaps generated successfully! ===');
