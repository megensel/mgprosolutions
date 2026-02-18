import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import ClientLayout from '@/components/ClientLayout';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });
const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1d4ed8',
};

export const metadata = {
  metadataBase: new URL('https://mgprosolutions.com'),
  title: 'MG Professional Solutions - AI & Automation for Small Business',
  description:
    'Transform your small business with AI-powered solutions, process automation, web development, and IT services. Bringing enterprise technology to small businesses.',
  keywords: [
    'AI solutions',
    'small business automation',
    'process automation',
    'web development',
    'IT services',
    'AI chatbots',
    'predictive analytics',
    'business automation',
  ],
  authors: [{ name: 'MG Professional Solutions' }],
  icons: {
    icon: [
      { url: '/images/favicon.ico' },
      { url: '/images/favicon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/images/favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/images/favicon-192.png' },
    ],
  },
  openGraph: {
    title: 'MG Professional Solutions - AI & Automation for Small Business',
    description:
      'Transform your small business with AI-powered solutions, process automation, web development, and IT services.',
    url: 'https://mgprosolutions.com',
    siteName: 'MG Professional Solutions',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MG Professional Solutions - AI & Automation for Small Business',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MG Professional Solutions - AI & Automation for Small Business',
    description:
      'Transform your small business with AI-powered solutions, process automation, and IT services.',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className={inter.className}>
        <ClientLayout>
          <Navbar />
          {children}
          <Footer />
        </ClientLayout>
      </body>
    </html>
  );
}
