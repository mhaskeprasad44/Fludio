export type VideoReelCategory = 'musical' | 'architectural' | 'lakes-screens';

export interface HomepageVideoItem {
  id: string;
  vid: string;
  poster: string;
  badge: string;
  category: VideoReelCategory;
  title: string;
  loc: string;
  spec: string;
  desc: string;
}

/**
 * Turnkey Water Features in Motion — Homepage Showcase Reels.
 * All videos compressed to web-optimized H.264 (+faststart) with lightweight WebP posters
 * (0 KB video payload loaded until user clicks play).
 */
export const HOMEPAGE_VIDEOS: HomepageVideoItem[] = [
  {
    id: 'sawantwadi-musical-fountain',
    vid: '/videos/fludio-sawantwadi-musical-fountain-show.mp4',
    poster: '/images/video-posters/sawantwadi-musical-fountain.webp',
    badge: 'Musical Fountain',
    category: 'musical',
    title: 'Sawantwadi Musical Fountain',
    loc: 'Sawantwadi, Maharashtra',
    spec: 'Music-Synced Lake Fountain Show',
    desc: 'Complete lakefront musical dancing fountain at Sawantwadi with high water jets and colorful underwater LED lights.',
  },
  {
    id: 'ss304l-concentric-ring-display',
    vid: '/videos/fludio-ss304l-concentric-ring-satara-tank-fountain.mp4',
    poster: '/images/video-posters/ss304l-concentric-ring-display.webp',
    badge: 'Ring Fountain',
    category: 'architectural',
    title: 'SS304L Concentric Ring Display',
    loc: 'Satara Tank Fountain, Maharashtra',
    spec: 'Stainless Steel Ring & Waterproof Blue LEDs',
    desc: 'Rust-proof stainless steel ring fountain with evenly balanced water jets and waterproof underwater LED lights installed at Satara.',
  },
  {
    id: 'andhra-pradesh-waterfront-musical-fountain',
    vid: '/videos/fludio-andhra-pradesh-musical-waterfront-fountain.mp4',
    poster: '/images/video-posters/andhra-pradesh-musical-fountain.webp',
    badge: 'Waterfront Musical',
    category: 'musical',
    title: 'Andhra Pradesh Waterfront Musical Fountain',
    loc: 'Andhra Pradesh',
    spec: 'Multi-Jet Dancing Fountain & Color LEDs',
    desc: 'Tall waterfront musical dancing fountain installed in Andhra Pradesh with smooth music-synced water and light shows.',
  },
  {
    id: 'gujarat-floating-lake-musical-fountain',
    vid: '/videos/fludio-gujarat-floating-lake-musical-fountain.mp4',
    poster: '/images/video-posters/gujarat-floating-lake-musical-fountain.webp',
    badge: 'Floating Musical',
    category: 'musical',
    title: 'Gujarat Floating Lake Musical Fountain',
    loc: 'Gujarat',
    spec: 'Floating Lake Setup & Wide Fan Sprays',
    desc: 'Large floating lake musical fountain in Gujarat built with rust-proof floats, wide fan sprays, and bright underwater LED lighting.',
  },
  {
    id: 'nandur-shingote-twin-lake-musical-fountain',
    vid: '/videos/fludio-nandur-shingote-twin-lake-musical-fountain.mp4',
    poster: '/images/video-posters/nandur-shingote-twin-lake-fountain.webp',
    badge: 'Twin Lake Show',
    category: 'musical',
    title: 'Nandur Shingote Twin Lake Musical Fountain',
    loc: 'Nandur Shingote, Maharashtra',
    spec: 'Dual Floating Fountains & Walkway View',
    desc: 'Twin floating lake musical fountains on both sides of the walkway at Nandur Shingote with music-synced lighting.',
  },
  {
    id: 'pagariya-linear-waterfront-fountain',
    vid: '/videos/fludio-pagariya-linear-waterfront-musical-fountain.mp4',
    poster: '/images/video-posters/pagariya-linear-waterfront-fountain.webp',
    badge: 'Linear Dancing',
    category: 'musical',
    title: 'Pagariya Linear Waterfront Fountain',
    loc: 'Pagariya',
    spec: 'Long-Line Dancing Water Jets & Music Sync',
    desc: 'Wide line of dancing waterfront fountain jets at Pagariya creating wave-like water movement across the shoreline.',
  },
  {
    id: 'wadgaon-sheri-water-screen-fountain',
    vid: '/videos/fludio-wadgaon-sheri-water-screen-fountain-pune.mp4',
    poster: '/images/video-posters/wadgaon-sheri-water-screen-fountain.webp',
    badge: 'Water Screen',
    category: 'lakes-screens',
    title: 'Wadgaon Sheri Water Screen Fountain',
    loc: 'Wadgaon Sheri, Pune',
    spec: 'Wide Fan Water Screen & Tall Side Jets',
    desc: 'Public garden water screen fountain in Wadgaon Sheri, Pune paired with bright vertical geyser jets on both sides.',
  },
  {
    id: 'hazrat-siddiqui-multimedia-lake-fountain',
    vid: '/videos/fludio-hazrat-siddiqui-multimedia-lake-fountain.mp4',
    poster: '/images/video-posters/hazrat-siddiqui-multimedia-fountain.webp',
    badge: 'Multimedia Show',
    category: 'lakes-screens',
    title: 'Hazrat Siddiqui Multimedia Lake Fountain',
    loc: 'India',
    spec: 'Water Screen Projection & Color Lighting',
    desc: 'Evening lakefront water show combining a clear water projection screen with tall illuminated water columns.',
  },
  {
    id: 'sangli-musical-dancing-fountain',
    vid: '/videos/fludio-sangli-musical-dancing-fountain.mp4',
    poster: '/images/video-posters/sangli-musical-dancing-fountain.webp',
    badge: 'Musical Plaza',
    category: 'musical',
    title: 'Sangli Musical Dancing Fountain',
    loc: 'Sangli, Maharashtra',
    spec: 'Music-Synced Dancing Jets & Color LEDs',
    desc: 'Complete musical dancing fountain built in Sangli with smooth automatic water patterns and bright IP68 underwater LED lights.',
  },
  {
    id: 'precision-waterwall-cascade',
    vid: '/videos/fludio-architectural-sheetfall-waterfall-cascade-video-01.mp4',
    poster: '/images/video-posters/precision-waterwall-cascade.webp',
    badge: 'SS304L Waterwall',
    category: 'architectural',
    title: 'Precision Waterwall Cascade',
    loc: 'Goa Luxury Resort',
    spec: 'Smooth Glass-Like Stainless Steel Water Sheet',
    desc: 'Smooth, glass-like stainless steel waterfall wall built for luxury hotels, bungalows, lobbies, and resort pools.',
  },
  {
    id: 'interactive-sub-surface-jets',
    vid: '/videos/fludio-interactive-dry-deck-plaza-fountain-video-01.mp4',
    poster: '/images/video-posters/interactive-sub-surface-jets.webp',
    badge: 'Dry Deck Plaza',
    category: 'architectural',
    title: 'Interactive Sub-Surface Jets',
    loc: 'Retail Civic Plaza',
    spec: 'Safe 24V Walk-In Floor Water Jets',
    desc: 'Walk-in floor dry deck fountain with safe 24V low-voltage jets and zero standing water—safe for kids and public squares.',
  },
  {
    id: 'interactive-rainfall-graphical-printing',
    vid: '/videos/fludio-digital-water-curtain-interactive-rainfall-video-01.mp4',
    poster: '/images/video-posters/interactive-rainfall-graphical-printing.webp',
    badge: 'Digital Water Curtain',
    category: 'architectural',
    title: 'Interactive Rainfall Graphical Printing',
    loc: 'Corporate Atrium',
    spec: 'Falling Water That Prints Text & Logos',
    desc: 'Smart digital water curtain that forms custom text, company logos, and rain patterns directly in falling water.',
  },
  {
    id: 'cascade-column-jet-fountain',
    vid: '/videos/fludio-solid-water-column-geyser-fountain-video-01.mp4',
    poster: '/images/video-posters/cascade-column-jet-fountain.webp',
    badge: 'Cascade Column',
    category: 'architectural',
    title: 'Cascade Column Jet Fountain',
    loc: 'Heritage Memorial Plaza',
    spec: 'Thick White Foamy Water Column',
    desc: 'Strong, foamy white water column jet designed to stay steady in wind and look grand from a long distance.',
  },
  {
    id: 'solar-floating-lake-aeration',
    vid: '/videos/fludio-solar-floating-lake-aerator-water-quality-video-01.mp4',
    poster: '/images/video-posters/solar-floating-lake-aeration.webp',
    badge: 'Eco Lake Aerator',
    category: 'lakes-screens',
    title: 'Solar Floating Lake Aeration System',
    loc: 'Township Eco Lake',
    spec: 'Solar-Powered Lake Water Oxygen System',
    desc: 'Solar-powered floating lake aerator that keeps township and city lakes fresh, oxygenated, and free from bad smell.',
  },
];
