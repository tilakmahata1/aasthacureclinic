import Hero from '@/components/Hero';
import ServicesPreview from '@/components/ServicesPreview';
import AboutPreview from '@/components/AboutPreview';
import WhyChooseUs from '@/components/WhyChooseUs';
import InsightsSection from '@/components/InsightsSection';
import CTABanner from '@/components/CTABanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <AboutPreview />
      <WhyChooseUs />
      <InsightsSection />
      <CTABanner />
    </>
  );
}
