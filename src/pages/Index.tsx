import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ServicesGrid from '@/components/ServicesGrid';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';

export default function Index() {
  return (
    <main>
      <Hero />
      <Features />
      <ServicesGrid />
      <FAQSection />
      <CTASection />
    </main>
  );
}
