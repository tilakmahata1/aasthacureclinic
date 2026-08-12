'use client';
import Link from 'next/link';
import { Activity, Dumbbell, Sparkle, Leaf, Flower2, PackageCheck, ArrowUpRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { serviceCategories } from '@/lib/servicesData';

const ICONS = { Activity, Dumbbell, Sparkle, Leaf, Flower2, PackageCheck };

export default function ServicesPreview() {
  return (
    <section className="section-pad bg-cream-100 relative">
      <div className="container-clinic">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-14">
          <span className="eyebrow justify-center mb-4">
            <span className="w-8 h-px bg-gold-500" /> What We Offer <span className="w-8 h-px bg-gold-500" />
          </span>
          <h2 className="text-3xl sm:text-4xl mb-4 text-balance">Therapies rooted in tradition, backed by care</h2>
          <p className="text-ink-700/70 leading-relaxed">
            From physiotherapy to Shirodhara, every treatment at Aastha is designed
            around one goal — helping your body heal itself.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCategories.map((cat, i) => {
            const Icon = ICONS[cat.icon] || Leaf;
            return (
              <AnimatedSection key={cat.id} delay={i * 0.08} direction="up">
                <Link
                  href={`/services#${cat.id}`}
                  className="card-organic group block p-7 h-full"
                >
                  <div className="w-14 h-14 rounded-2xl bg-forest-50 flex items-center justify-center mb-5 group-hover:bg-gold-100 transition-colors duration-500">
                    <Icon className="w-7 h-7 text-forest-600 group-hover:text-gold-600 transition-colors duration-500" />
                  </div>
                  <h3 className="font-display text-xl text-forest-800 mb-2 flex items-center gap-2">
                    {cat.title}
                    <ArrowUpRight className="w-4 h-4 text-gold-500 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </h3>
                  <p className="text-sm text-ink-700/65 leading-relaxed mb-4">{cat.blurb}</p>
                  <span className="text-xs font-semibold text-forest-600 uppercase tracking-wider">
                    {cat.items.length} treatments →
                  </span>
                </Link>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection className="text-center mt-12" delay={0.2}>
          <Link href="/services" className="btn-primary">
            View Full Price List
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
