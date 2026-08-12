import { Activity, Dumbbell, Sparkle, Leaf, Flower2, PackageCheck, BedDouble, Info, PhoneCall } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import CTABanner from '@/components/CTABanner';
import LotusMark from '@/components/LotusMark';
import { serviceCategories, consultationFee, inPatientCare, clinicInfo } from '@/lib/servicesData';

export const metadata = {
  title: 'Services & Pricing | Aastha Nature Cure Clinic',
  description: 'Complete price list for physiotherapy, natural therapies, acupuncture, yoga, treatment packages and in-patient care at Aastha Nature Cure Clinic.',
};

const ICONS = { Activity, Dumbbell, Sparkle, Leaf, Flower2, PackageCheck };

function formatPrice(price) {
  if (typeof price === 'number') return `Rs. ${price.toLocaleString('en-IN')}`;
  return `Rs. ${price}`;
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-forest-50 to-cream-100 pt-14 pb-16 sm:pt-20 sm:pb-20 overflow-hidden">
        <LotusMark animate={false} className="absolute -left-16 -top-8 w-72 h-72 text-forest-200/40 pointer-events-none" />
        <div className="container-clinic relative text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <span className="eyebrow justify-center mb-5">
              <span className="w-8 h-px bg-gold-500" /> Transparent Pricing <span className="w-8 h-px bg-gold-500" />
            </span>
            <h1 className="text-4xl sm:text-5xl mb-5 text-balance">Services &amp; Price List</h1>
            <p className="text-ink-700/75 text-lg leading-relaxed">
              Every therapy, package and in-patient option — clearly priced, so you
              can choose the right care with confidence.
            </p>
            <div className="inline-flex items-center gap-2.5 bg-white rounded-full shadow-card px-6 py-3 mt-7">
              <span className="text-sm text-ink-700/70">{consultationFee.label}</span>
              <span className="w-1 h-1 rounded-full bg-gold-500" />
              <span className="font-display font-semibold text-forest-800">{formatPrice(consultationFee.price)}</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Category quick nav */}
      <div className="sticky top-[64px] lg:top-[104px] z-30 bg-cream-50/95 backdrop-blur-md border-y border-forest-100 shadow-sm">
        <div className="container-clinic">
          <div className="flex gap-2 overflow-x-auto py-3 scrollbar-none">
            {serviceCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="flex-shrink-0 text-xs sm:text-sm font-semibold text-forest-700 bg-forest-50 hover:bg-gold-100 hover:text-gold-700 px-4 py-2 rounded-full transition-colors whitespace-nowrap"
              >
                {cat.title}
              </a>
            ))}
            <a
              href="#in-patient"
              className="flex-shrink-0 text-xs sm:text-sm font-semibold text-forest-700 bg-forest-50 hover:bg-gold-100 hover:text-gold-700 px-4 py-2 rounded-full transition-colors whitespace-nowrap"
            >
              In-Patient Care
            </a>
          </div>
        </div>
      </div>

      {/* Pricing sections */}
      <section className="section-pad bg-cream-100">
        <div className="container-clinic space-y-16">
          {serviceCategories.map((cat, catIdx) => {
            const Icon = ICONS[cat.icon] || Leaf;
            return (
              <AnimatedSection key={cat.id} as="div" id={cat.id} className="scroll-mt-40">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-forest-700 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-7 h-7 text-cream-50" />
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl">{cat.title}</h2>
                    <p className="text-sm text-ink-700/60">{cat.blurb}</p>
                  </div>
                </div>

                <div className="bg-white rounded-3xl shadow-card border border-forest-100 overflow-hidden">
                  <ul className="divide-y divide-forest-50">
                    {cat.items.map((item, i) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 hover:bg-forest-50/60 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" />
                          <span className="text-sm sm:text-base text-ink-800 truncate">{item.name}</span>
                        </div>
                        <span className="font-display font-semibold text-forest-700 whitespace-nowrap text-sm sm:text-base">
                          {formatPrice(item.price)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            );
          })}

          {/* In-patient care */}
          <AnimatedSection as="div" id="in-patient" className="scroll-mt-40">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gold-500 flex items-center justify-center flex-shrink-0">
                <BedDouble className="w-7 h-7 text-forest-900" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl">In-Patient Care</h2>
                <p className="text-sm text-ink-700/60">Room charges with optional full daily treatment packages.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[inPatientCare.roomOnly, inPatientCare.roomWithTreatment].map((group) => (
                <div key={group.title} className="bg-white rounded-3xl shadow-card border border-forest-100 overflow-hidden">
                  <div className="bg-forest-700 px-6 py-4">
                    <h3 className="font-display text-cream-50 text-lg">{group.title}</h3>
                  </div>
                  <ul className="divide-y divide-forest-50">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-center justify-between gap-4 px-6 py-4">
                        <span className="text-sm text-ink-800">{item.name}</span>
                        <span className="font-display font-semibold text-forest-700 whitespace-nowrap text-sm">
                          {formatPrice(item.price)}{item.unit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-forest-50 rounded-2xl p-6 flex flex-col sm:flex-row gap-6">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-forest-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-forest-800 mb-1">Package Includes</p>
                  <p className="text-sm text-ink-700/70">{inPatientCare.includes}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-forest-800 mb-1">Package Excludes</p>
                  <p className="text-sm text-ink-700/70">{inPatientCare.excludes}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Discount note */}
          <AnimatedSection className="bg-gold-50 border border-gold-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-gold-400 flex items-center justify-center flex-shrink-0">
              <PhoneCall className="w-6 h-6 text-forest-900" />
            </div>
            <div className="flex-1">
              <p className="font-display text-lg text-forest-800 mb-1">A Note on Accessibility</p>
              <p className="text-sm text-ink-700/75 leading-relaxed">{clinicInfo.discountNote}</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
