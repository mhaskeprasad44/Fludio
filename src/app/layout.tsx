import type { Metadata, Viewport } from 'next';
import { Inter, Schibsted_Grotesk } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MobileQuickBar } from '@/components/MobileQuickBar';
import { SITE } from '@/data/siteConfig';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#082633',
};

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  variable: '--font-schibsted',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Musical Fountain Manufacturer & Solutions India | Fludio',
    template: '%s',
  },
  description:
    'Fludio Pune engineers turnkey DMX 512 musical fountains, IP68 304L LED lights, dry deck plazas & fountain nozzles PAN India. Request CAD & BOQ in 24h.',
  keywords: [
    'musical fountain in India',
    'water fountain in India',
    'fountain in India',
    'fountain manufacturer in India',
    'musical fountain manufacturer India',
    'dancing fountain in India',
    'floating fountain in India',
    'dry deck fountain in India',
    'garden fountain in India',
    'fountain solutions India',
    'indoor fountain solutions',
    'outdoor fountain solutions',
    'underwater fountain lights India',
    'fountain nozzles India',
    'DMX 512 fountain controllers',
    'digital water curtain',
    'lake aerator India',
  ],
  authors: [{ name: SITE.name }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE.url,
    siteName: SITE.name,
    title: 'Musical Fountain Manufacturer & Solutions India | Fludio',
    description:
      'Fludio Pune manufactures complete musical dancing fountains, dry deck plazas, SS304L fountain nozzles & waterproof IP68 LED lights across India.',
    images: [
      {
        url: '/images/hero-fountain-brand.webp',
        width: 1344,
        height: 756,
        alt: 'Fludio Water Solutions — Architectural Musical Dancing Fountain with IP68 Underwater LED Lighting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Musical Fountain Manufacturer & Solutions India | Fludio',
    description:
      'Fludio Pune manufactures complete musical dancing fountains, dry deck plazas, SS304L fountain nozzles & waterproof IP68 LED lights across India.',
    images: ['/images/hero-fountain-brand.webp'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
  other: {
    'geo.region': 'IN-MH',
    'geo.placename': 'Pune, Mumbai, Maharashtra, India',
    'geo.position': `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${schibsted.variable} ${inter.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE.gtmId}');`,
          }}
        />
        {/* End Google Tag Manager */}

        {/* Google tag (gtag.js) - Google Analytics 4 */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${SITE.ga4Id}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.ga4Id}',{send_page_view:true});`,
          }}
        />

        {/* Microsoft Clarity */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${SITE.clarityId}");`,
          }}
        />
        {/* End Microsoft Clarity */}
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#101713]">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${SITE.gtmId}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Navbar />
        <main className="flex-grow flex flex-col items-center w-full bg-white">{children}</main>
        <Footer />
        <MobileQuickBar />
      </body>
    </html>
  );
}
