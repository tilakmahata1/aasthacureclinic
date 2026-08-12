'use client';
import { Sun, Droplets, Wind } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const TIPS = [
  {
    icon: Sun,
    tag: 'Daily Habit',
    title: 'Start Your Day With Sunlight',
    desc: 'Ten minutes of morning sun supports vitamin D, circadian rhythm and mood — a cornerstone of nature-cure living.',
  },
  {
    icon: Droplets,
    tag: 'Hydrotherapy',
    title: 'The Power of Hot & Cold Therapy',
    desc: 'Alternating hip baths stimulate circulation and reduce inflammation — one of our most requested natural therapies.',
  },
  {
    icon: Wind,
    tag: 'Breathwork',
    title: 'Why Breath Is the First Medicine',
    desc: 'Therapeutic yoga and pranayama calm the nervous system and are often the fastest path to lasting relief.',
  },
];

export default function InsightsSection() {
  return (
    <section className="section-pad bg-forest-50">
      <div className="container-clinic">
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="eyebrow mb-4">
              <span className="w-8 h-px bg-gold-500" /> Insights &amp; Wellness Tips
            </span>
            <h2 className="text-3xl sm:text-4xl text-balance">Small habits, natural results</h2>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TIPS.map((tip, i) => (
            <AnimatedSection key={tip.title} delay={i * 0.1}>
              <article className="card-organic p-7 h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center mb-5">
                  <tip.icon className="w-6 h-6 text-gold-600" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-forest-500 mb-2">{tip.tag}</span>
                <h3 className="font-display text-lg text-forest-800 mb-2.5 leading-snug">{tip.title}</h3>
                <p className="text-sm text-ink-700/65 leading-relaxed">{tip.desc}</p>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
