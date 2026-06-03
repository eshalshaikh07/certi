import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Heart, Star, Download, Users } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';

export const metadata: Metadata = {
  title: 'Free Certificate of Appreciation Generator — Create Beautiful Appreciation Certificates Online',
  description:
    'Create heartfelt, professionally designed certificates of appreciation for volunteers, employees, students, and contributors. Customize, add signatures, and download instantly.',
  keywords: [
    'certificate of appreciation generator',
    'appreciation certificate maker',
    'free certificate of appreciation',
    'employee appreciation certificate',
    'volunteer appreciation certificate',
    'thank you certificate generator',
    'recognition certificate maker',
  ],
  openGraph: {
    title: 'Free Certificate of Appreciation Generator',
    description: 'Create beautiful appreciation certificates for employees, volunteers, and students.',
    url: '/certificate-of-appreciation',
  },
  alternates: { canonical: '/certificate-of-appreciation' },
};

const useCases = [
  { emoji: '👩‍💼', title: 'Employee Recognition', desc: 'Recognize outstanding employee contributions with personalized appreciation certificates.' },
  { emoji: '🤝', title: 'Volunteer Appreciation', desc: 'Honor volunteers for their time and dedication to your organization.' },
  { emoji: '🎓', title: 'Student Achievement', desc: 'Celebrate students who go above and beyond in their academic or extracurricular work.' },
  { emoji: '🏆', title: 'Community Heroes', desc: 'Recognize community members, donors, and supporters for their impact.' },
  { emoji: '👨‍🏫', title: 'Mentor Recognition', desc: 'Thank mentors and advisors who guide and support your team.' },
  { emoji: '🌟', title: 'Partner Gratitude', desc: 'Show appreciation to business partners and collaborators.' },
];

const faqs = [
  {
    q: 'What makes a good certificate of appreciation?',
    a: 'A great appreciation certificate includes the recipient\'s name, specific achievement or contribution, the organization\'s name and logo, an authorized signature, and the date. Personal, warm language makes it more meaningful.',
  },
  {
    q: 'Can I create appreciation certificates in bulk?',
    a: 'Yes! Use our bulk CSV feature to generate appreciation certificates for your entire team, volunteer group, or class at once. Each certificate is personalized automatically.',
  },
  {
    q: 'Can I add a personal message to the certificate?',
    a: 'Absolutely. CertifyPro\'s drag-and-drop editor lets you add, edit, and style any text element. Add a personal note, specific achievements, or custom taglines.',
  },
  {
    q: 'How do I share a digital appreciation certificate?',
    a: 'Export as PNG and send via email or share on social media. Or export as PDF for a professional, printable version. Each certificate also gets a unique shareable verification link.',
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

export default function CertificateOfAppreciationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="min-h-screen pt-20">
        {/* Hero */}
        <section className="relative py-20 sm:py-28 overflow-hidden">
          <div className="absolute inset-0 hero-bg opacity-50" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-pink-500/30">
              <Heart className="w-3.5 h-3.5 text-pink-400" />
              <span className="text-pink-300">Certificate of Appreciation Generator</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
              Beautiful <span className="gradient-text">Appreciation Certificates</span> That Mean Something
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              Recognize and celebrate people who make a difference. Create heartfelt, professional certificates 
              of appreciation for employees, volunteers, students, and partners.
            </p>
            <Link
              href="/auth/signup"
              id="appreciation-hero-cta"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold text-lg hover:opacity-90 shadow-2xl"
            >
              Create Appreciation Certificate Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* Use cases */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-black text-center mb-10">
            Recognize <span className="gradient-text">Every Contribution</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {useCases.map((uc) => (
              <div key={uc.title} className="glass-card rounded-2xl p-5 border border-white/5">
                <div className="text-3xl mb-3">{uc.emoji}</div>
                <h3 className="font-bold mb-2">{uc.title}</h3>
                <p className="text-sm text-muted-foreground">{uc.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-16 bg-rose-950/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <blockquote className="text-xl font-medium italic mb-4">
              &ldquo;CertifyPro made it so easy to appreciate our 200 volunteers. The bulk generation saved us hours, and the certificates looked absolutely stunning.&rdquo;
            </blockquote>
            <p className="text-muted-foreground">— Sarah M., Non-profit Program Director</p>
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
            Start Appreciating Your <span className="gradient-text">Team Today</span>
          </h2>
          <p className="text-muted-foreground mb-8">Create your first appreciation certificate in under 2 minutes. Free forever.</p>
          <Link
            href="/auth/signup"
            id="appreciation-bottom-cta"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold text-lg hover:opacity-90 shadow-2xl"
          >
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
