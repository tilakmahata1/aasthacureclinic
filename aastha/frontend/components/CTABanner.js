'use client';
import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import LotusMark from './LotusMark';
import { clinicInfo } from '@/lib/servicesData';

export default function CTABanner() {
  return (
    <section className="relative py-16 sm:py-20 bg-gold-400 overflow-hidden">
      <LotusMark
        animate={false}
        className="absolute -left-8 -top-10 w-56 h-56 text-gold-300 opacity-50 pointer-events-none"
      />
      <LotusMark
        animate={false}
        className="absolute -right-8 -bottom-10 w-56 h-56 text-gold-300 opacity-50 pointer-events-none rotate-45"
      />
      <div className="container-clinic relative flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl text-forest-900 mb-3 text-balance">
            Begin your natural healing journey today
          </h2>
          <p className="text-forest-800/80 max-w-xl">
            Our team is ready to design a personalized nature-cure plan for you.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.15} className="flex flex-wrap gap-4 justify-center">
          <Link href="/book-appointment" className="btn-primary bg-forest-900 hover:bg-forest-800 group">
            Book Appointment
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a href={`tel:${clinicInfo.phones[0]}`} className="btn-secondary border-forest-900 text-forest-900 hover:bg-forest-900 hover:text-cream-50">
            <Phone className="w-4 h-4" /> Call Us Now
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
