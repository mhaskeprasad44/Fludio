import productsRaw from '@/data/products.json';
import blogsRaw from '@/data/blogs.json';
import projectsRaw from '@/data/projects.json';
import faqsRaw from '@/data/faqs.json';
import reviewsRaw from '@/data/reviews.json';
import servicesRaw from '@/data/services.json';
import productMediaRaw from '@/data/productMedia.json';
import slugMapRaw from '@/data/slugMap.json';
import productPricesRaw from '@/data/productPrices.json';
import legacyAliasesRaw from '@/data/legacyAliases.json';
import regionalHubsRaw from '@/data/regionalHubs.json';

export interface ProductSubitem {
  name: string;
  spec?: string;
  description?: string;
  imageUrl?: string;
}

export interface ProductSpec {
  label?: string;
  key?: string;
  parameter?: string;
  value: string;
}

export interface ProductFaq {
  id?: string | number;
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  description: string;
  features?: string[];
  subproducts?: ProductSubitem[];
  specifications?: ProductSpec[] | Record<string, string>;
  aeoDefinition?: string;
  applications?: string[];
  advantages?: string[];
  faqs?: ProductFaq[];
  metaTitle?: string;
  metaDescription?: string;
  datasheetUrl?: string;
}

export interface ProductMediaItem {
  type?: 'image' | 'video';
  src: string;
  title?: string;
  poster?: string;
}

export interface BlogSection {
  heading?: string;
  title?: string;
  content?: string;
  paragraphs?: string[];
  bullets?: string[];
  list?: string[];
}

export interface BlogTableData {
  headers?: string[];
  columns?: string[];
  rows?: string[][];
}

export interface Blog {
  id: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  imageUrl: string;
  seoTitle?: string;
  publishedDate?: string;
  metaDescription?: string;
  h1?: string;
  targetKeyword?: string;
  secondaryKeywords?: string[];
  searchIntent?: string;
  targetCommercialUrl?: string;
  targetCommercialAnchor?: string;
  intro?: string;
  sections?: BlogSection[];
  tableData?: BlogTableData;
  faqs?: ProductFaq[];
  conclusion?: string;
  author?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  description: string;
  impact_title: string;
  impact_value: string;
  imageUrl: string;
  categories: string[];
  gallery?: string[];
}

export interface FaqItem {
  id: number | string;
  category: string;
  question: string;
  answer: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  location: string;
  avatarText: string;
  rating: number;
  date: string;
  text: string;
  quote?: string;
  project?: string;
  projectTag?: string;
  source?: string;
}

export interface ServiceItem {
  id?: string;
  title: string;
  description: string;
  imageUrl: string;
  badge?: string;
  features?: string[];
}

export interface RegionalHub {
  path: string;
  city: string;
  title: string;
  desc: string;
  h1: string;
  sub: string;
  highlights: string[];
  faqs: { question: string; answer: string }[];
}

export type NormalizedCategory = 'fountain' | 'nozzles' | 'lights' | 'accessories';

export const PRODUCTS = productsRaw as unknown as Product[];
export const BLOGS = blogsRaw as unknown as Blog[];
export const PROJECTS = projectsRaw as unknown as PortfolioProject[];
export const FAQS = faqsRaw as unknown as FaqItem[];
export const REVIEWS = reviewsRaw as unknown as ReviewItem[];
export const SERVICES = servicesRaw as unknown as ServiceItem[];
export const PRODUCT_MEDIA = productMediaRaw as unknown as Record<string, ProductMediaItem[]>;
export const SLUG_MAP = slugMapRaw as Record<string, string>;
export const PRODUCT_PRICES = productPricesRaw as Record<string, { low: string; high: string }>;
export const LEGACY_ALIASES = legacyAliasesRaw as Record<string, string>;
export const REGIONAL_HUBS = regionalHubsRaw as RegionalHub[];

export function getProductSlug(product: Pick<Product, 'id'>): string {
  return SLUG_MAP[product.id] || product.id;
}

export function getNormalizedCategory(p: Pick<Product, 'id' | 'category'>): NormalizedCategory {
  const c = (p.category || '').toLowerCase();
  const id = p.id;
  if (c === 'lights' || id.includes('light') || id.includes('led')) return 'lights';
  if (c === 'nozzles' || id.includes('nozzle') || id.includes('jet') || id.includes('shooter')) return 'nozzles';
  if (c === 'accessories' || id.includes('pump') || id.includes('panel') || id.includes('controller') || id.includes('manifold') || id.includes('trough') || id.includes('solenoid-valve')) return 'accessories';
  return 'fountain';
}

export function getCategoryLabel(cat: NormalizedCategory): string {
  switch (cat) {
    case 'fountain':
      return 'Water Fountain';
    case 'nozzles':
      return 'Nozzle & Jet';
    case 'lights':
      return 'IP68 Lighting';
    case 'accessories':
      return 'Hardware & Controls';
  }
}

export function getProductBySlugOrAlias(slug: string): {
  product: Product;
  canonicalSlug: string;
  isAlias: boolean;
} | null {
  // Check canonical slugs first
  for (const p of PRODUCTS) {
    const canonical = getProductSlug(p);
    if (canonical === slug || p.id === slug) {
      return { product: p, canonicalSlug: canonical, isAlias: slug !== canonical };
    }
  }
  // Check legacy aliases
  const targetId = LEGACY_ALIASES[slug];
  if (targetId) {
    const p = PRODUCTS.find((item) => item.id === targetId || getProductSlug(item) === targetId);
    if (p) {
      return { product: p, canonicalSlug: getProductSlug(p), isAlias: true };
    }
  }
  return null;
}

export function getAllProductStaticSlugs(): string[] {
  const set = new Set<string>();
  for (const p of PRODUCTS) {
    set.add(getProductSlug(p));
  }
  for (const alias of Object.keys(LEGACY_ALIASES)) {
    set.add(alias);
  }
  return Array.from(set);
}

export function getProductMedia(productId: string, fallbackImage: string, title: string): ProductMediaItem[] {
  const list = PRODUCT_MEDIA[productId];
  if (list && list.length > 0) return list;
  return [{ type: 'image', src: fallbackImage, title }];
}

export function getProductCardImages(p: Product): { images: string[]; videoCount: number } {
  const media = PRODUCT_MEDIA[p.id] || [];
  const imgs: string[] = [];
  if (p.imageUrl) imgs.push(p.imageUrl);
  for (const m of media) {
    if ((!m.type || m.type === 'image') && m.src && !imgs.includes(m.src)) {
      imgs.push(m.src);
    }
  }
  const videoCount = media.filter((m) => m.type === 'video').length;
  return { images: imgs, videoCount };
}

export function getProductPriceDisplay(productId: string): {
  low: string;
  high: string;
  formatted: string;
} {
  const prices = PRODUCT_PRICES[productId] || { low: '5000', high: '100000' };
  const formatted = `₹${Number(prices.low).toLocaleString('en-IN')} – ₹${Number(prices.high).toLocaleString('en-IN')}`;
  return { ...prices, formatted };
}

export function resolveCommercialUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const tail = rawUrl.split('/').filter(Boolean).pop() || '';
  const resolvedSlug = SLUG_MAP[tail] || tail;
  if (rawUrl.startsWith('/water-fountain-products/')) {
    return `/water-fountain-products/${resolvedSlug}`;
  }
  return rawUrl;
}

export function getBlogBySlug(slug: string): Blog | undefined {
  return BLOGS.find((b) => b.id === slug);
}

export function getRegionalHubByPath(hubPath: string): RegionalHub {
  const hub = REGIONAL_HUBS.find((h) => h.path === hubPath);
  if (!hub) throw new Error(`Regional hub not found: ${hubPath}`);
  return hub;
}
