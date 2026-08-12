import { Fraunces, Work_Sans, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  weight: ['400', '500', '600', '700', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-work-sans',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-noto-devanagari',
  weight: ['400', '600'],
  display: 'swap',
});

export const metadata = {
  title: 'Aastha Nature Cure Clinic Pvt. Ltd. | स्वस्थं जीवनम्',
  description:
    'Aastha Nature Cure Clinic offers natural therapies, physiotherapy, acupuncture, therapeutic yoga, panchakarma and holistic in-patient care rooted in nature-based healing.',
  keywords: 'nature cure, naturopathy, physiotherapy, acupuncture, yoga, shirodhara, panchakarma, Nepal wellness clinic',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${workSans.variable} ${notoDevanagari.variable}`}>
      <body className="font-body bg-cream-100 text-ink-800 antialiased overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
