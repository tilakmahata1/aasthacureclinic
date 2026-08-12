'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, Stethoscope } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function AboutPreview() {
  return (
    <section className="section-pad bg-cream-100">
      <div className="container-clinic grid lg:grid-cols-2 gap-14 items-center">
        <AnimatedSection direction="right" className="order-2 lg:order-2 relative">
          <div className="relative rounded-petal overflow-hidden aspect-[4/5] max-w-md mx-auto shadow-soft">
            <Image
              src="https://picsum.photos/seed/aastha-doctor/700/875"
              alt="Naturopathy practitioner at Aastha Nature Cure Clinic"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute top-6 -left-4 sm:left-0 bg-white rounded-2xl shadow-card px-4 py-3 flex items-center gap-2.5">
            <Award className="w-5 h-5 text-gold-500" />
            <span className="text-xs font-semibold text-forest-800">Registered Naturopathy Practice</span>
          </div>
        </AnimatedSection>

        <div className="order-1 lg:order-1">
          <AnimatedSection direction="left">
            <span className="eyebrow mb-4">
              <Stethoscope className="w-4 h-4 text-gold-500" /> About Our Clinic
            </span>
            <h2 className="text-3xl sm:text-4xl mb-5 text-balance">
              Where traditional nature-cure meets clinical discipline
            </h2>
            <p className="text-ink-700/75 leading-relaxed mb-4">
              Aastha Nature Cure Clinic Pvt. Ltd. was founded to make authentic,
              drug-free healing accessible to every household. Our team blends
              physiotherapy, acupuncture, hydrotherapy, and therapeutic yoga into
              individualized treatment plans.
            </p>
            <p className="text-ink-700/75 leading-relaxed mb-8">
              Whether you're recovering from injury, managing chronic pain, or simply
              seeking balance, our practitioners walk the path to wellness with you —
              one natural step at a time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="btn-primary group">
                Learn More About Us
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/services" className="btn-secondary">
                View Therapies
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
