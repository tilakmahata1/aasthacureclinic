'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { clinicInfo } from '@/lib/servicesData';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services & Pricing' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-500',
        scrolled
          ? 'bg-cream-50/90 backdrop-blur-md shadow-[0_4px_30px_-10px_rgba(31,77,58,0.15)]'
          : 'bg-transparent'
      )}
    >
      {/* Top info bar */}
      <div
        className={cn(
          'hidden lg:block bg-forest-800 text-cream-100 text-xs overflow-hidden transition-all duration-500',
          scrolled ? 'h-0 opacity-0' : 'h-9 opacity-100'
        )}
      >
        <div className="container-clinic h-9 flex items-center justify-between">
          <span className="font-devanagari text-gold-300 tracking-wide">
            {clinicInfo.tagline} · {clinicInfo.taglineEn}
          </span>
          <div className="flex items-center gap-6">
            <a href={`tel:${clinicInfo.phones[0]}`} className="flex items-center gap-1.5 hover:text-gold-300 transition-colors">
              <Phone className="w-3 h-3" /> {clinicInfo.phones[0]}
            </a>
            <a href={`mailto:${clinicInfo.email}`} className="hover:text-gold-300 transition-colors">
              {clinicInfo.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="container-clinic flex items-center justify-between py-3 lg:py-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <svg width="42" height="42" viewBox="0 0 100 100" className="flex-shrink-0">
            <path d="M50 18C50 18 62 40 62 56C62 66 56.6 73 50 73C43.4 73 38 66 38 56C38 40 50 18 50 18Z" stroke="#c9a876" strokeWidth="2" fill="none"/>
            <path d="M50 30C50 30 30 38 22 50C16 58 18 66 24 69C30 72 38 68 44 59C49 51 50 30 50 30Z" stroke="#1f4d3a" strokeWidth="2" fill="none"/>
            <path d="M50 30C50 30 70 38 78 50C84 58 82 66 76 69C70 72 62 68 56 59C51 51 50 30 50 30Z" stroke="#1f4d3a" strokeWidth="2" fill="none"/>
            <path d="M22 74C32 80 41 82 50 82C59 82 68 80 78 74" stroke="#28684d" strokeWidth="2" fill="none"/>
          </svg>
          <div className="leading-tight">
            <div className="font-display font-semibold text-forest-800 text-lg sm:text-xl tracking-tight group-hover:text-forest-600 transition-colors">
              Aastha Nature Cure
            </div>
            <div className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-gold-600 font-semibold">
              Clinic Pvt. Ltd.
            </div>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-semibold tracking-wide transition-colors link-underline',
                pathname === link.href ? 'text-forest-800 after:w-full' : 'text-ink-700 hover:text-forest-700'
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/book-appointment" className="btn-gold text-sm py-2.5 px-6">
            Book Appointment
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg text-forest-800 hover:bg-forest-50 transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-cream-50 border-t border-forest-100"
          >
            <div className="container-clinic py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'py-3 text-base font-semibold border-b border-forest-50 transition-colors',
                    pathname === link.href ? 'text-forest-800' : 'text-ink-700'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/book-appointment" className="btn-gold mt-4 w-full">
                Book Appointment
              </Link>
              <a
                href={`tel:${clinicInfo.phones[0]}`}
                className="btn-secondary mt-3 w-full"
              >
                <Phone className="w-4 h-4" /> {clinicInfo.phones[0]}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
