import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, GraduationCap, QrCode, Download, Users } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';

export const metadata: Metadata = {
  title: 'Free Training Certificate Generator — Create Professional Training Completion Certificates',
  description:
    'Generate professional training completion certificates for corporate training, eLearning courses, and skill development programs. Bulk generate, add QR verification, and export as PDF.',
  keywords: [
    'training certificate generator',
    'training completion certificate',
    'corporate training certificate',
    'eLearning certificate generator',
    'employee training certificate',
    'skill training certificate',
    'online training certificate maker',
  ],
  openGraph: {
    title: 'Free Training Certificate Generator',
    description: 'Create professional training completion certificates with verification QR codes.',
    url: '/training-certificate-generator',
  },
  alternates: { canonical: '/training-certificate-generator' },
};

const faqs = [
  {
    q: 'Can I generate training certificates for employees?',
    a: 'Yes! CertifyPro is ideal for HR teams and L&D departments. Upload your employee CSV and generate personalized training certificates for your entire workforce.',
  },
  {
    q: 'Can certificates be verified by recipients or employers?',
    a: 'Yes. Every certificate has a unique QR code that links to a verification page showing the training details, completion date, and issuing organization.',
  },
  {
    q: 'What types of training certificates can I create?',
    a: 'CertifyPro supports completion certificates, achievement awards, safety training certificates, compliance certificates, skill badges, and more.',
  },
  {
    q: 'Can I integrate CertifyPro with my LMS?',
    a: 'Enterprise users get API access to integrate with any LMS — automatically triggering certificate generation when a learner completes a course.',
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

export default function TrainingCertificateGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="min-h-screen pt-20">
        {/* Hero */}
        <section className="relative py-20 sm:py-28 overflow-hidden">
          <div className="absolute inset-0 hero-bg opacity-50" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-amber-500/30">
              <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-amber-300">Training Certificate Generator</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
              Professional <span className="gradient-text">Training Certificates</span> at Scale
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              Issue verifiable training completion certificates for your employees, learners, and clients. 
              Bulk generate from CSV, add QR codes, and export as PDF in minutes.
            </p>
            <Link
              href="/auth/signup"
              id="training-hero-cta"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold text-lg hover:opacity-90 shadow-2xl"
            >
              Create Training Certificate Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* Training types */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-black text-center mb-10">
            Ideal for <span className="gradient-text">All Training Programs</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { title: 'Corporate Training', desc: 'Onboarding, compliance, leadership, and professional development certificates.', icon: '🏢' },
              { title: 'eLearning Courses', desc: 'Automatically issue certificates when students complete your online courses.', icon: '💻' },
              { title: 'Safety & Compliance', desc: 'First aid, fire safety, workplace compliance, and industry-specific training.', icon: '🦺' },
            ].map((type) => (
              <div key={type.title} className="glass-card rounded-2xl p-6 border border-white/5">
                <div className="text-4xl mb-3">{type.icon}</div>
                <h3 className="font-bold text-lg mb-2">{type.title}</h3>
                <p className="text-sm text-muted-foreground">{type.desc}</p>
              </div>
            ))}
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
            Streamline Your <span className="gradient-text">Training Certification</span> Process
          </h2>
          <p className="text-muted-foreground mb-8">Join thousands of L&D teams using CertifyPro. Start free today.</p>
          <Link
            href="/auth/signup"
            id="training-bottom-cta"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold text-lg hover:opacity-90 shadow-2xl"
          >
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
