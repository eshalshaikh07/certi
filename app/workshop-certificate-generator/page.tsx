import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, BookOpen, QrCode, Download, Users } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';

export const metadata: Metadata = {
  title: 'Free Workshop Certificate Generator — Create Workshop Completion Certificates Online',
  description:
    'Design and generate professional workshop participation and completion certificates. Add custom branding, digital signatures, and QR verification. Bulk generate for all attendees.',
  keywords: [
    'workshop certificate generator',
    'workshop completion certificate',
    'workshop participation certificate',
    'free workshop certificate',
    'online workshop certificate maker',
    'seminar certificate generator',
    'training workshop certificate',
  ],
  openGraph: {
    title: 'Free Workshop Certificate Generator',
    description: 'Create professional workshop certificates with our easy drag-and-drop editor.',
    url: '/workshop-certificate-generator',
  },
  alternates: { canonical: '/workshop-certificate-generator' },
};

const faqs = [
  {
    q: 'How do I create a workshop participation certificate?',
    a: 'Choose a workshop certificate template, customize with participant names, workshop details, and your organization logo, then export as PNG or PDF.',
  },
  {
    q: 'Can I generate certificates for all workshop attendees at once?',
    a: 'Yes! Upload a CSV file with participant names and details. CertifyPro generates all certificates automatically — perfect for large workshops and seminars.',
  },
  {
    q: 'What information should a workshop certificate include?',
    a: 'A workshop certificate should include the participant name, workshop title, date, duration (hours), organizer name/logo, and an authorized signature.',
  },
  {
    q: 'Are workshop certificates legally valid?',
    a: 'CertifyPro certificates include unique QR verification codes that prove authenticity. Add official signatures and company seals to make them professionally valid.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function WorkshopCertificateGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="min-h-screen pt-20">
        {/* Hero */}
        <section className="relative py-20 sm:py-28 overflow-hidden">
          <div className="absolute inset-0 hero-bg opacity-50" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-emerald-500/30">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-300">Workshop Certificate Generator</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
              Create <span className="gradient-text">Workshop Certificates</span> for Every Attendee
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              Generate professional workshop participation and completion certificates instantly. 
              Perfect for seminars, training sessions, corporate workshops, and skill-building events.
            </p>
            <Link
              href="/auth/signup"
              id="workshop-hero-cta"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-lg hover:opacity-90 shadow-2xl"
            >
              Create Workshop Certificate Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* Use cases */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-black text-center mb-12">
            Perfect for <span className="gradient-text">Every Workshop Type</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              '🎯 Corporate Training',
              '🎨 Art Workshops',
              '💻 Tech Bootcamps',
              '📊 Finance Seminars',
              '🏋️ Fitness Workshops',
              '📸 Photography Classes',
            ].map((item) => (
              <div key={item} className="glass-card rounded-xl p-4 text-center text-sm border border-white/5">
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-emerald-950/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-black text-center mb-10">
              <span className="gradient-text">Key Features</span> for Workshop Organizers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Users, title: 'Bulk Certificate Generation', desc: 'Upload CSV with attendee list and generate all certificates in one click.' },
                { icon: QrCode, title: 'QR Code Verification', desc: 'Each certificate has a unique QR code for instant authenticity verification.' },
                { icon: BookOpen, title: 'Workshop-Specific Templates', desc: 'Pre-designed templates for workshop completion, participation, and achievement.' },
                { icon: Download, title: 'Instant Download', desc: 'Export as high-quality PNG or print-ready PDF for immediate distribution.' },
              ].map((f) => (
                <div key={f.title} className="glass-card rounded-2xl p-5 border border-white/5 flex gap-4">
                  <f.icon className="w-8 h-8 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold mb-1">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-black mb-8 text-center">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="glass-card rounded-2xl p-5 border border-white/5">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 text-center px-4">
          <h2 className="text-3xl font-black mb-4">
            Start Issuing <span className="gradient-text">Workshop Certificates</span> Today
          </h2>
          <p className="text-muted-foreground mb-8">Free plan includes 5 certificates per month. No credit card required.</p>
          <Link
            href="/auth/signup"
            id="workshop-bottom-cta"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-lg hover:opacity-90 shadow-2xl"
          >
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
