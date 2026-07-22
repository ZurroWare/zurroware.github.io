import { Cabin } from 'next/font/google';

import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';

import { BASE_URL } from '@/lib/constants';

import Footer from '@/components/footer';
import Navbar from '@/components/navbar';

import './globals.css';

const cabin = Cabin({
  subsets: ['latin'],
  display: 'swap'
});
export const viewport = {
  colorScheme: 'only dark',
  themeColor: '#1A1F2A'
};
export async function generateMetadata() {
  return {
    referrer: 'origin',
    pageType: 'Portfolio',
    other: {
      'page-type': 'Portfolio',
      copyright: 'Luis Zurro',
      audience: 'Everyone',
      'itemProp:name': 'Luis Zurro | Quality Enabler | Software Developer',
      'itemProp:description':
        'Luis Zurro is a Quality Enabler & software developer based in Madrid, Spain',
      'itemProp:image': `${BASE_URL}/opengraph-image.png`
    },
    metadataBase: new URL(BASE_URL),

    title: {
      default: 'Luis Zurro | Quality Enabler | Software Developer',
      template: '%s | Luis Zurro'
    },
    verification: {
      google: 'process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION'
    },

    description:
      'Software developer specializing in QA technologies like Selenium and Appium. Building excellent software that improves lives through open source contributions.',

    applicationName: 'Luis Zurro',

    keywords: [
      'luis zurro',
      'nyaran',
      'luis zurro website',
      'luis zurro portfolio',
      'quality engineer',
      'software developer',
      'Selenium',
      'Appium',
      'WebdriverIO',
      'Spain',
      'open source contributor'
    ],
    authors: [{ name: 'Luis Zurro', url: BASE_URL }],
    creator: 'Luis Zurro',
    publisher: 'Luis Zurro',

    openGraph: {
      title: 'Luis Zurro',
      description:
        'Software developer specializing in QA technologies like Selenium and Appium. Building excellent software that improves lives through open source contributions.',
      authors: ['Luis Zurro'],
      url: BASE_URL,
      siteName: 'Luis Zurro',
      locale: 'es_ES',
      type: 'website',
      images: [
        {
          url: `${BASE_URL}/opengraph-image.png`,
          width: 1200,
          height: 630,
          alt: 'Luis Zurro | Quality Enabler | Software Developer',
          type: 'image/png'
        }
      ]
    },
    icons: {
      icon: '/favicon.ico'
    },
    manifest: `${BASE_URL}/manifest.json`,
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false
      }
    },
    languages: {
      'en-US': '/en-US'
    }
  };
}

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en" className={`${cabin.className} h-full scroll-smooth`}>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GA_TRACKING_ID || ''}  />
      <body className="antialiased">
        <Navbar />
        <main className="relative isolate overflow-hidden">
          <div className="mx-auto min-h-svh w-full max-w-200 px-5 py-3 pt-16 md:px-10 lg:px-0">
            {children}
          </div>
        </main>
        <Footer />
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_TRACKING_ID || ''} />
    </html>
  );
}
