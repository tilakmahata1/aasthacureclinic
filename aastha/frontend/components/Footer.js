import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react';
import LotusMark from './LotusMark';
import { clinicInfo } from '@/lib/servicesData';

export default function Footer() {
  return (
    <footer className="relative bg-forest-900 text-cream-100 overflow-hidden">
      {/* Ambient lotus watermark */}
      <LotusMark
        animate={false}
        className="absolute -right-10 -bottom-14 w-72 h-72 text-forest-800 opacity-40 pointer-events-none"
      />

      <div className="container-clinic relative section-pad !py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <svg width="36" height="36" viewBox="0 0 100 100">
              <path d="M50 18C50 18 62 40 62 56C62 66 56.6 73 50 73C43.4 73 38 66 38 56C38 40 50 18 50 18Z" stroke="#c9a876" strokeWidth="2" fill="none"/>
              <path d="M50 30C50 30 30 38 22 50C16 58 18 66 24 69C30 72 38 68 44 59C49 51 50 30 50 30Z" stroke="#8bc4a5" strokeWidth="2" fill="none"/>
              <path d="M50 30C50 30 70 38 78 50C84 58 82 66 76 69C70 72 62 68 56 59C51 51 50 30 50 30Z" stroke="#8bc4a5" strokeWidth="2" fill="none"/>
            </svg>
            <span className="font-display text-lg font-semibold text-cream-50">Aastha Nature Cure</span>
          </div>
          <p className="text-sm text-cream-200/70 leading-relaxed mb-4">
            {clinicInfo.legalName} — rooted in traditional nature-cure wisdom, guided by modern clinical care.
          </p>
          <p className="font-devanagari text-gold-300 text-base">{clinicInfo.tagline}</p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-cream-50 text-base mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-cream-200/70">
            {[
              { href: '/about', label: 'About Us' },
              { href: '/services', label: 'Services & Pricing' },
              { href: '/book-appointment', label: 'Book an Appointment' },
              { href: '/contact', label: 'Contact Us' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold-300 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display text-cream-50 text-base mb-4">Our Therapies</h4>
          <ul className="space-y-2.5 text-sm text-cream-200/70">
            {['Physiotherapy', 'Acupuncture & Cupping', 'Natural Therapies', 'Therapeutic Yoga', 'In-Patient Care'].map((s) => (
              <li key={s} className="hover:text-gold-300 transition-colors cursor-default">
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-cream-50 text-base mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-cream-200/70">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-gold-400 flex-shrink-0" />
              {clinicInfo.address}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
              <a href={`tel:${clinicInfo.phones[0]}`} className="hover:text-gold-300">{clinicInfo.phones[0]}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
              <a href={`mailto:${clinicInfo.email}`} className="hover:text-gold-300 break-all">{clinicInfo.email}</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 mt-0.5 text-gold-400 flex-shrink-0" />
              {clinicInfo.hours}
            </li>
          </ul>
          <div className="flex items-center gap-3 mt-5">
            {[Facebook, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-cream-100/20 flex items-center justify-center hover:bg-gold-400 hover:text-forest-900 hover:border-gold-400 transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-cream-100/10">
        <div className="container-clinic py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream-200/50">
          <p>© {new Date().getFullYear()} {clinicInfo.legalName}. All rights reserved.</p>
          <p>Designed with care for natural healing.</p>
        </div>
      </div>
    </footer>
  );
}
