import { Outfit, Poppins, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import Footer from '@/components/Footer';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-ui',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata = {
  title: 'Seera — Creative Designer Portfolio',
  description:
    'Seera is a portfolio template designed for creatives, offering a seamless way to showcase your projects, skills, and personal journey.',
  openGraph: {
    title: 'Seera — Creative Designer Portfolio',
    description:
      'Seera is a portfolio template designed for creatives, offering a seamless way to showcase your projects, skills, and personal journey.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seera — Creative Designer Portfolio',
    description:
      'Seera is a portfolio template designed for creatives, offering a seamless way to showcase your projects, skills, and personal journey.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${poppins.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <div className="container app-layout">
          <Sidebar />
          <main>{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
