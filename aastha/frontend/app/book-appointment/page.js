import Image from 'next/image';
import { CalendarCheck, Phone, ShieldCheck, Clock3 } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import AppointmentForm from '@/components/AppointmentForm';
import LotusMark from '@/components/LotusMark';
import { clinicInfo } from '@/lib/servicesData';

export const metadata = {
  title: 'Book an Appointment | Aastha Nature Cure Clinic',
  description: 'Book your appointment at Aastha Nature Cure Clinic online — choose your preferred therapy, date and time slot.',
};

const ASSURANCES = [
  { icon: ShieldCheck, text: 'Confidential & medically supervised' },
  { icon: Clock3, text: 'Confirmation within 24 hours' },
  { icon: Phone, text: 'Prefer to call? We are happy to help' },
];

export default function BookAppointmentPage() {
  return (
    <section className="relative bg-gradient-to-b from-forest-50 to-cream-100 pt-14 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
      <LotusMark animate={false} className="absolute -left-16 -bottom-16 w-80 h-80 text-forest-200/40 pointer-events-none" />
      <div className="container-clinic relative grid lg:grid-cols-5 gap-12">
        {/* Side panel */}
        <AnimatedSection direction="left" className="lg:col-span-2">
          <span className="eyebrow mb-5">
            <CalendarCheck className="w-4 h-4 text-gold-500" /> Book Your Visit
          </span>
          <h1 className="text-3xl sm:text-4xl mb-5 text-balance">
            Take the first step toward natural healing
          </h1>
          <p className="text-ink-700/75 leading-relaxed mb-8">
            Share a few details and our care coordinator will confirm your
            appointment — matching you with the right therapist and time slot.
          </p>

          <div className="relative rounded-petal-2 overflow-hidden aspect-[4/3] mb-8 shadow-card">
            <Image
              src="https://picsum.photos/seed/aastha-appointment/700/525"
              alt="Peaceful therapy room at Aastha Nature Cure Clinic"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-4">
            {ASSURANCES.map((a) => (
              <div key={a.text} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-forest-100 flex items-center justify-center flex-shrink-0">
                  <a.icon className="w-4 h-4 text-forest-600" />
                </div>
                <span className="text-sm text-ink-700/75">{a.text}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-forest-800 rounded-2xl text-cream-100">
            <p className="text-xs uppercase tracking-wider text-gold-300 font-semibold mb-1">Or call us directly</p>
            <a href={`tel:${clinicInfo.phones[0]}`} className="text-xl font-display font-semibold text-cream-50 hover:text-gold-300 transition-colors">
              {clinicInfo.phones[0]}
            </a>
          </div>
        </AnimatedSection>

        {/* Form */}
        <AnimatedSection direction="right" className="lg:col-span-3">
          <div className="bg-white rounded-3xl shadow-soft border border-forest-100 p-7 sm:p-10">
            <h2 className="text-2xl sm:text-3xl mb-2">Appointment Details</h2>
            <p className="text-sm text-ink-700/65 mb-8">
              Fields marked with * are required.
            </p>
            <AppointmentForm />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
