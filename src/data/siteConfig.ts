export const SITE = {
  name: 'Fludio Water Solutions',
  shortName: 'Fludio',
  url: 'https://www.fludio.in',
  phoneDisplay: '+91 85307 53091',
  phoneSecondary: '+91 91753 29337',
  phoneHref: 'tel:+918530753091',
  whatsappNumber: '918530753091',
  email: 'info@fludio.in',
  emailSecondary: 'fludiofountains@gmail.com',
  address: {
    street: 'Sr.no 38/1, Shed No.6, Khedekar Industrial Estate, Narhe Dhayari Road',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '411041',
    country: 'India',
    countryCode: 'IN',
  },
  geo: {
    lat: 18.4485,
    lng: 73.8242,
  },
  logo: '/images/Fludio-Logo-Color.webp',
  googleReviewsUrl: 'https://share.google/dA2tME9tn7KujiqkO',
  justdialUrl:
    'https://www.justdial.com/Pune/Fludio-Water-Solutions-Narhe-Gaon/020PXX20-XX20-240522200431-A1J5_BZDET?ref=auto&searchfrom=auto|home&trkid=4904425847&term=fludio%20water',
  socials: {
    facebook: 'https://www.facebook.com/fludio',
    instagram: 'https://www.instagram.com/fludio.in',
    linkedin: 'https://www.linkedin.com/company/fludio',
  },
  gtmId: 'GTM-MV4WMJGG',
  ga4Id: 'G-9MLEYXELL7',
  clarityId: 'ykat9pylsm',
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/fountain-design-installation-services', label: 'Solutions' },
  { href: '/water-fountain-products', label: 'Products' },
  { href: '/water-fountain-projects-portfolio', label: 'Projects' },
  { href: '/fountain-engineering-blog', label: 'Blog' },
] as const;

export const ABOUT_SUBLINKS = [
  { href: '/about-water-fountain-engineers', label: 'About Fludio Works' },
  { href: '/client-reviews-testimonials', label: 'Client Reviews (5.0 ★)' },
  { href: '/water-fountain-faqs', label: 'Engineering FAQs' },
] as const;

export const REGIONAL_HUB_LINKS = [
  { href: '/fountain-manufacturer-pune', label: 'Pune & Pimpri-Chinchwad' },
  { href: '/fountain-manufacturer-mumbai', label: 'Mumbai & Navi Mumbai' },
  { href: '/fountain-manufacturer-bengaluru', label: 'Bengaluru & Karnataka' },
  { href: '/fountain-manufacturer-delhi-ncr', label: 'Delhi NCR & Gurugram' },
  { href: '/fountain-manufacturer-hyderabad', label: 'Hyderabad & Telangana' },
  { href: '/fountain-manufacturer-resorts-hotels', label: 'Luxury Resorts & Hotels' },
] as const;
