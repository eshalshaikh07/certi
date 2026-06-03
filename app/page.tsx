import type { Metadata } from 'next';
import { Navbar } from '@/components/landing/Navbar';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { TemplatesShowcase } from '@/components/landing/TemplatesShowcase';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { PricingSection } from '@/components/landing/PricingSection';
import { FAQSection } from '@/components/landing/FAQSection';
import { Footer } from '@/components/landing/Footer';

export const metadata: Metadata = {
  title: 'CertifyPro — Advanced Certificate Generator | Create Professional Certificates',
  description:
    'Create stunning professional certificates in minutes. Drag-and-drop editor, 15+ premium templates, bulk CSV generation, QR verification, PNG & PDF export. Free to start.',
  keywords: [
    'certificate generator',
    'certificate maker',
    'online certificate',
    'free certificate generator',
    'professional certificate template',
    'bulk certificate generator',
    'internship certificate',
    'training certificate',
  ],
  openGraph: {
    title: 'CertifyPro — Advanced Certificate Generator',
    description: 'Create professional certificates in minutes with our powerful drag-and-drop editor.',
    url: '/',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'CertifyPro',
  description: 'Advanced certificate generator with drag-and-drop editor, 15+ templates, and bulk generation.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://certifypro.app',
  applicationCategory: 'DesignApplication',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  featureList: [
    'Drag-and-drop editor',
    '15+ premium certificate templates',
    'Bulk CSV generation',
    'QR code verification',
    'PNG and PDF export',
    'Google authentication',
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen">
        <Navbar />
        <main>
          <HeroSection />
          <FeaturesSection />
          <TemplatesShowcase />
          <HowItWorks />
          <PricingSection />
          <FAQSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
