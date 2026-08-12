import Image from 'next/image';
import Link from 'next/link';
import { Leaf, Target, Eye, HeartHandshake, ArrowRight, Quote } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import LotusMark from '@/components/LotusMark';
import CTABanner from '@/components/CTABanner';
import { clinicInfo } from '@/lib/servicesData';

export const metadata = {
  title: 'About Us | Aastha Nature Cure Clinic',
  description: 'Learn about Aastha Nature Cure Clinic — our mission, values and approach to holistic, drug-free healing rooted in naturopathy.',
};

const VALUES = [
  { icon: Leaf, title: 'Natural First', desc: 'We exhaust safe, natural options before anything else — your body already knows how to heal.' },
  { icon: Target, title: 'Root-Cause Focus', desc: 'We look past symptoms to understand and treat the underlying imbalance.' },
  { icon: Eye, title: 'Transparent Care', desc: 'Clear pricing, honest guidance, and treatment plans you understand and trust.' },
  { icon: HeartHandshake, title: 'Compassion for All', desc: '10% free treatment for underprivileged patients with valid recommendation.' },
];

const TEAM = [
  { name: 'Dr. Anjali Koirala', role: 'Chief Naturopathy Physician', img: 'aastha-team-1' },
  { name: 'Ram Bahadur Thapa', role: 'Senior Physiotherapist', img: 'aastha-team-2' },
  { name: 'Sarita Maharjan', role: 'Acupuncture & Yoga Therapist', img: 'aastha-team-3' },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="relative bg-gradient-to-b from-forest-50 to-cream-100 pt-14 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
        <LotusMark animate={false} className="absolute -right-16 top-0 w-80 h-80 text-forest-200/40 pointer-events-none" />
        <div className="container-clinic relative text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <span className="eyebrow justify-center mb-5">
              <span className="w-8 h-px bg-gold-500" /> Our Story <span className="w-8 h-px bg-gold-500" />
            </span>
            <h1 className="text-4xl sm:text-5xl mb-5 text-balance">
              Healing that honors the body's own wisdom
            </h1>
            <p className="text-ink-700/75 text-lg leading-relaxed">
              Aastha Nature Cure Clinic Pvt. Ltd. brings together naturopathy,
              physiotherapy and traditional therapies under one roof — guided by
              our founding belief: <span className="font-devanagari text-forest-700">{clinicInfo.tagline}</span>, a healthy life, naturally.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission narrative */}
      <section className="section-pad bg-cream-100">
        <div className="container-clinic grid lg:grid-cols-2 gap-14 items-center">
          <AnimatedSection direction="left" className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-petal overflow-hidden aspect-[3/4] mt-8 shadow-card">
                <Image src="https://picsum.photos/seed/aastha-about-1/500/650" alt="Nature therapy treatment room" fill className="object-cover" />
              </div>
              <div className="relative rounded-petal-2 overflow-hidden aspect-[3/4] shadow-card">
                <Image src="https://picsum.photos/seed/aastha-about-2/500/650" alt="Herbal and wellness preparation" fill className="object-cover" />
              </div>
            </div>
          </AnimatedSection>

          <div className="order-1 lg:order-2">
            <AnimatedSection direction="right">
              <span className="eyebrow mb-4">Our Mission</span>
              <h2 className="text-3xl sm:text-4xl mb-5 text-balance">
                Making authentic nature-cure accessible to every household
              </h2>
              <p className="text-ink-700/75 leading-relaxed mb-4">
                We started Aastha with a simple conviction: the body has an
                extraordinary capacity to heal when given the right environment —
                clean therapy, skilled hands, and patient guidance.
              </p>
              <p className="text-ink-700/75 leading-relaxed mb-4">
                Today, our clinic offers physiotherapy, acupuncture, hydrotherapy,
                Shirodhara, therapeutic yoga, and full in-patient care — each
                delivered by trained practitioners under medical supervision.
              </p>
              <p className="text-ink-700/75 leading-relaxed">
                We remain committed to affordability, offering 10% free treatment
                to underprivileged and elderly patients with a valid recommendation
                from the concerned authority.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-forest-50">
        <div className="container-clinic">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow justify-center mb-4">
              <span className="w-8 h-px bg-gold-500" /> What Guides Us <span className="w-8 h-px bg-gold-500" />
            </span>
            <h2 className="text-3xl sm:text-4xl text-balance">Our Core Values</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.08}>
                <div className="card-organic p-7 h-full text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gold-100 flex items-center justify-center mx-auto mb-5">
                    <v.icon className="w-7 h-7 text-gold-600" />
                  </div>
                  <h3 className="font-display text-lg text-forest-800 mb-2">{v.title}</h3>
                  <p className="text-sm text-ink-700/65 leading-relaxed">{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad bg-cream-100">
        <div className="container-clinic">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow justify-center mb-4">
              <span className="w-8 h-px bg-gold-500" /> Meet Our Practitioners <span className="w-8 h-px bg-gold-500" />
            </span>
            <h2 className="text-3xl sm:text-4xl text-balance">Skilled hands, caring hearts</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.1}>
                <div className="text-center group">
                  <div className="relative w-full aspect-square rounded-petal overflow-hidden mb-5 shadow-card">
                    <Image
                      src={`https://picsum.photos/seed/${member.img}/500/500`}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-display text-lg text-forest-800">{member.name}</h3>
                  <p className="text-sm text-gold-600 font-semibold">{member.role}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="section-pad bg-forest-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-leaf-texture opacity-20" />
        <div className="container-clinic relative max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <Quote className="w-10 h-10 text-gold-400 mx-auto mb-6" />
            <p className="font-display italic text-2xl sm:text-3xl text-cream-50 leading-snug mb-6 text-balance">
              "We don't just treat conditions — we walk alongside every patient on
              their path back to balance and vitality."
            </p>
            <p className="text-gold-300 font-semibold">— Aastha Nature Cure Clinic Team</p>
          </AnimatedSection>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
