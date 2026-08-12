import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import ContactForm from '@/components/ContactForm';
import LotusMark from '@/components/LotusMark';
import { clinicInfo } from '@/lib/servicesData';

export const metadata = {
  title: 'Contact Us | Aastha Nature Cure Clinic',
  description: 'Get in touch with Aastha Nature Cure Clinic — visit us, call, email or send a message directly through our contact form.',
};

const CONTACT_CARDS = [
  { icon: Phone, title: 'Call Us', lines: clinicInfo.phones },
  { icon: Mail, title: 'Email Us', lines: [clinicInfo.email] },
  { icon: MapPin, title: 'Visit Us', lines: [clinicInfo.address] },
  { icon: Clock, title: 'Opening Hours', lines: clinicInfo.hours.split(' · ') },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative bg-gradient-to-b from-forest-50 to-cream-100 pt-14 pb-16 sm:pt-20 sm:pb-20 overflow-hidden">
        <LotusMark animate={false} className="absolute -right-14 -top-10 w-72 h-72 text-forest-200/40 pointer-events-none" />
        <div className="container-clinic relative text-center max-w-2xl mx-auto">
          <AnimatedSection>
            <span className="eyebrow justify-center mb-5">
              <span className="w-8 h-px bg-gold-500" /> We'd Love to Hear From You <span className="w-8 h-px bg-gold-500" />
            </span>
            <h1 className="text-4xl sm:text-5xl mb-5 text-balance">Get in Touch</h1>
            <p className="text-ink-700/75 text-lg leading-relaxed">
              Questions about a therapy, pricing, or your treatment plan? Reach out
              and our team will respond as soon as possible.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-pad bg-cream-100">
        <div className="container-clinic">
          {/* Contact info cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {CONTACT_CARDS.map((card, i) => (
              <AnimatedSection key={card.title} delay={i * 0.08}>
                <div className="card-organic p-6 h-full text-center">
                  <div className="w-12 h-12 rounded-xl bg-forest-50 flex items-center justify-center mx-auto mb-4">
                    <card.icon className="w-6 h-6 text-forest-600" />
                  </div>
                  <h3 className="font-display text-base text-forest-800 mb-2">{card.title}</h3>
                  {card.lines.map((line) => (
                    <p key={line} className="text-sm text-ink-700/65 leading-relaxed">{line}</p>
                  ))}
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <AnimatedSection direction="left" className="lg:col-span-3">
              <div className="bg-white rounded-3xl shadow-card border border-forest-100 p-7 sm:p-10">
                <h2 className="text-2xl sm:text-3xl mb-2">Send Us a Message</h2>
                <p className="text-sm text-ink-700/65 mb-8">
                  Fill in the form below and our care coordinator will reach out to you.
                </p>
                <ContactForm />
              </div>
            </AnimatedSection>

            {/* Map + note */}
            <AnimatedSection direction="right" className="lg:col-span-2 space-y-6">
              <div className="rounded-3xl overflow-hidden shadow-card border border-forest-100 aspect-[4/3]">
                <iframe
                  title="Aastha Nature Cure Clinic Location"
                  src="https://www.google.com/maps?q=Kathmandu,Nepal&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="bg-forest-800 rounded-3xl p-7 text-cream-100">
                <LotusMark animate={false} className="w-8 h-8 text-gold-400 mb-4" />
                <h3 className="font-display text-lg text-cream-50 mb-2">Prefer to talk directly?</h3>
                <p className="text-sm text-cream-200/70 leading-relaxed mb-4">
                  Our care coordinators are available during clinic hours to answer
                  questions and help you choose the right therapy.
                </p>
                <a href={`tel:${clinicInfo.phones[0]}`} className="btn-gold w-full">
                  <Phone className="w-4 h-4" /> {clinicInfo.phones[0]}
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
