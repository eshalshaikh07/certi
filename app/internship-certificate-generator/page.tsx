import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, FileText, QrCode, Download, Users } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';

export const metadata: Metadata = {
  title: 'Free Internship Certificate Generator — Create Professional Certificates Online',
  description:
    'Generate beautiful, verifiable internship certificates in minutes. Customize templates, add logos, signatures, and QR codes. Download PNG or PDF instantly. Trusted by 50,000+ organizations.',
  keywords: [
    'internship certificate generator',
    'internship certificate maker',
    'free internship certificate',
    'online internship certificate',
    'internship completion certificate',
    'internship certificate template',
    'digital internship certificate',
  ],
  openGraph: {
    title: 'Free Internship Certificate Generator',
    description: 'Create professional internship completion certificates with drag-and-drop editor.',
    url: '/internship-certificate-generator',
  },
  alternates: {
    canonical: '/internship-certificate-generator',
  },
};

const faqs = [
  {
    q: 'Can I create internship certificates for free?',
    a: 'Yes, CertifyPro offers a free plan allowing up to 5 internship certificates per month with basic templates. Upgrade to Pro for unlimited certificates and all premium features.',
  },
  {
    q: 'How do I add a QR code to my internship certificate?',
    a: 'QR codes are automatically generated and embedded in every certificate. When scanned, they open a verification page confirming the certificate\'s authenticity and intern details.',
  },
  {
    q: 'Can I add my company logo to internship certificates?',
    a: 'Absolutely. Upload your company logo as a PNG or JPG and drag it anywhere on the certificate canvas. You can resize and reposition it precisely.',
  },
  {
    q: 'How do I generate bulk internship certificates from a CSV?',
    a: 'Upload a CSV file with intern names, roles, and dates. CertifyPro auto-generates all certificates and packages them into a ZIP file for one-click download.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Generate an Internship Certificate',
  description: 'Step-by-step guide to creating a professional internship certificate using CertifyPro.',
  step: [
    { '@type': 'HowToStep', name: 'Choose a template', text: 'Select from 15+ professional internship certificate templates.' },
    { '@type': 'HowToStep', name: 'Customize the certificate', text: 'Add intern name, company details, logo, and signature using the drag-and-drop editor.' },
    { '@type': 'HowToStep', name: 'Export and share', text: 'Download as PNG or PDF, or share a verified digital link.' },
  ],
  faqPage: {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
};

export default function InternshipCertificateGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="min-h-screen pt-20">
        {/* Hero */}
        <section className="relative py-20 sm:py-28 overflow-hidden">
          <div className="absolute inset-0 hero-bg opacity-50" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-violet-500/30">
              <FileText className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-violet-300">Free Internship Certificate Generator</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
              Create <span className="gradient-text">Internship Certificates</span> in Minutes
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              Generate professional, verifiable internship completion certificates with our drag-and-drop editor. 
              Add company logo, signatures, QR codes, and export as PNG or PDF.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/signup"
                id="internship-hero-cta"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg hover:opacity-90 shadow-2xl"
              >
                Create Internship Certificate Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-black text-center mb-12">
            Why Use CertifyPro for <span className="gradient-text">Internship Certificates</span>?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FileText, title: 'Professional Templates', desc: 'Pre-designed internship certificate templates built for HR teams and organizations.' },
              { icon: QrCode, title: 'QR Verification', desc: 'Each certificate gets a unique QR code for instant online verification.' },
              { icon: Users, title: 'Bulk Generation', desc: 'Upload a CSV and generate certificates for your entire intern batch at once.' },
              { icon: Download, title: 'PNG & PDF Export', desc: 'Download print-ready PDFs or shareable PNG files instantly.' },
            ].map((f) => (
              <div key={f.title} className="glass-card rounded-2xl p-5 border border-white/5">
                <f.icon className="w-8 h-8 text-violet-400 mb-3" />
                <h3 className="font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What to include */}
        <section className="py-16 bg-violet-950/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-black mb-8 text-center">
              What Should an <span className="gradient-text">Internship Certificate</span> Include?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Intern\'s full name',
                'Company/organization name and logo',
                'Internship role/position',
                'Duration (start and end dates)',
                'Authorized signature',
                'QR code for verification',
                'Certificate number or ID',
                'Department or team name',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 glass-card p-3 rounded-xl border border-white/5">
                  <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground text-sm mt-6 text-center">
              CertifyPro\'s internship certificate templates include all these fields — fully editable in seconds.
            </p>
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
            Ready to Create Your <span className="gradient-text">Internship Certificate</span>?
          </h2>
          <p className="text-muted-foreground mb-8">Join 50,000+ organizations using CertifyPro. Free to start.</p>
          <Link
            href="/auth/signup"
            id="internship-bottom-cta"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg hover:opacity-90 shadow-2xl"
          >
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
