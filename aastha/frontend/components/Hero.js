'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Sparkles } from 'lucide-react';
import LotusMark from './LotusMark';
import { clinicInfo } from '@/lib/servicesData';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream-100 via-cream-100 to-forest-50">
      {/* Ambient floating leaves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Leaf className="absolute top-24 left-[8%] w-8 h-8 text-forest-300/50 animate-float" />
        <Leaf className="absolute top-[38%] right-[10%] w-6 h-6 text-gold-400/50 animate-float-slow" />
        <Leaf className="absolute bottom-24 left-[18%] w-5 h-5 text-forest-300/40 animate-float" style={{ animationDelay: '1.4s' }} />
        <Sparkles className="absolute top-40 right-[22%] w-5 h-5 text-gold-400/60 animate-float-slow" />
      </div>

      <div className="container-clinic relative grid lg:grid-cols-2 gap-12 items-center pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow mb-5">
            <LotusMark className="w-5 h-5 text-gold-500" animate={false} />
            Nature-Cure &amp; Holistic Wellness
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-forest-900 text-balance mb-6">
            Discover your path to{' '}
            <span className="italic text-forest-600 relative">
              natural healing
              <svg
                className="absolute left-0 -bottom-1 w-full"
                height="10"
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
              >
                <path d="M0,6 Q50,0 100,5 T200,4" stroke="#c9a876" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="text-ink-700/80 text-base sm:text-lg leading-relaxed max-w-xl mb-4">
            Aastha Nature Cure Clinic blends traditional naturopathy, physiotherapy,
            acupuncture and therapeutic yoga to treat the root cause — not just the symptom.
          </p>
          <p className="font-devanagari text-gold-600 text-lg mb-8">
            {clinicInfo.tagline} <span className="font-body text-sm text-ink-700/60 not-italic">— {clinicInfo.taglineEn}</span>
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/book-appointment" className="btn-primary group">
              Book an Appointment
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/services" className="btn-secondary">
              Explore Therapies
            </Link>
          </div>

          <div className="flex items-center gap-8 mt-10 pt-8 border-t border-forest-200/60">
            {[
              { n: '15+', l: 'Natural Therapies' },
              { n: '10%', l: 'Free Care for the Underprivileged' },
              { n: '2', l: 'In-Patient Cabin Options' },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl sm:text-3xl text-forest-800 font-semibold">{s.n}</div>
                <div className="text-xs text-ink-700/60 max-w-[110px] leading-tight mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative rounded-petal overflow-hidden shadow-soft aspect-[4/5] max-w-md mx-auto">
            <Image
              src="https://picsum.photos/seed/aastha-hero/800/1000"
              alt="Natural therapy and wellness treatment at Aastha Nature Cure Clinic"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/40 via-transparent to-transparent" />
          </div>

          {/* Floating stat card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="absolute -bottom-6 -left-4 sm:left-2 bg-white rounded-2xl shadow-soft px-5 py-4 flex items-center gap-3 max-w-[240px]"
          >
            <div className="w-11 h-11 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
              <LotusMark className="w-6 h-6 text-gold-600" animate={false} />
            </div>
            <div>
              <div className="text-sm font-semibold text-forest-800 leading-tight">Consultation from</div>
              <div className="text-lg font-display font-bold text-forest-700">Rs. 500</div>
            </div>
          </motion.div>

          {/* Rotating badge */}
          <motion.div
            className="absolute -top-4 -right-2 sm:-right-6 w-24 h-24 hidden sm:flex"
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <path id="circlePath" d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
              </defs>
              <circle cx="50" cy="50" r="46" fill="#1f4d3a" />
              <text fill="#faf6ee" fontSize="8.2" letterSpacing="2">
                <textPath href="#circlePath">
                  NATURAL HEALING • HOLISTIC CARE •
                </textPath>
              </text>
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom wave divider */}
      <svg className="w-full text-forest-50" viewBox="0 0 1440 60" fill="currentColor" preserveAspectRatio="none">
        <path d="M0,32 C240,60 480,0 720,16 C960,32 1200,56 1440,24 L1440,60 L0,60 Z" />
      </svg>
    </section>
  );
}
