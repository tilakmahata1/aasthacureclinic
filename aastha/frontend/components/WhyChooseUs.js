'use client';
import Image from 'next/image';
import { HeartHandshake, Leaf, Users, ShieldCheck } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import Link from 'next/link';

const POINTS = [
  {
    icon: Leaf,
    title: 'Root-Cause Healing',
    desc: 'We treat the underlying imbalance, not just the symptom, using drug-free natural methods.',
  },
  {
    icon: Users,
    title: 'Experienced Practitioners',
    desc: 'Our physiotherapists, acupuncturists and yoga therapists bring years of clinical experience.',
  },
  {
    icon: HeartHandshake,
    title: 'Compassionate Care',
    desc: '10% free treatment for underprivileged patients with a valid recommendation letter.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Supervised',
    desc: 'Every therapy is delivered under medical supervision with hygienic, dedicated facilities.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-pad bg-forest-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-leaf-texture opacity-30" />
      <div className="container-clinic relative grid lg:grid-cols-2 gap-14 items-center">
        <AnimatedSection direction="left" className="relative order-2 lg:order-1">
          <div className="relative rounded-petal-2 overflow-hidden aspect-[5/4] shadow-soft">
            <Image
              src="https://picsum.photos/seed/aastha-whychoose/900/720"
              alt="Practitioner performing natural therapy treatment"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-forest-900/20" />
          </div>
        </AnimatedSection>

        <div className="order-1 lg:order-2">
          <AnimatedSection>
            <span className="eyebrow text-gold-300 mb-4">
              <span className="w-8 h-px bg-gold-400" /> Why Choose Aastha
            </span>
            <h2 className="text-3xl sm:text-4xl text-cream-50 mb-5 text-balance">
              Genuine care, guided by nature's wisdom
            </h2>
            <p className="text-cream-200/75 leading-relaxed mb-10 max-w-lg">
              At Aastha Nature Cure Clinic, we combine time-tested naturopathic
              practices with attentive clinical supervision — empowering your body's
              own capacity to heal.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {POINTS.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.1}>
                <div className="flex gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-forest-700/60 border border-gold-400/30 flex items-center justify-center flex-shrink-0">
                    <p.icon className="w-5 h-5 text-gold-300" />
                  </div>
                  <div>
                    <h4 className="font-display text-cream-50 text-base mb-1">{p.title}</h4>
                    <p className="text-cream-200/65 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.3}>
            <Link href="/book-appointment" className="btn-gold">
              Book Your Appointment
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
