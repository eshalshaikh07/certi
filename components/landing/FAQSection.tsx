'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Is CertifyPro free to use?',
    answer: 'Yes! CertifyPro has a generous free plan that lets you create up to 5 certificates per month with 5 basic templates. Upgrade to Pro for unlimited certificates and all premium features.',
  },
  {
    question: 'Can I upload my organization\'s logo?',
    answer: 'Absolutely. The editor supports uploading PNG/JPG images for logos, signatures, stamps, and any other custom graphics. They\'re added as draggable, resizable canvas elements.',
  },
  {
    question: 'How does the QR verification system work?',
    answer: 'Each certificate is assigned a unique verification code. A QR code is embedded in the certificate that, when scanned, opens a public verification page showing the certificate details — proving its authenticity.',
  },
  {
    question: 'Can I generate certificates in bulk?',
    answer: 'Yes! The bulk CSV feature lets you upload a spreadsheet with recipient names, course names, and dates. CertifyPro generates all certificates automatically and packages them into a ZIP file for download.',
  },
  {
    question: 'What export formats are supported?',
    answer: 'CertifyPro supports PNG export (perfect for digital sharing) and PDF export (ideal for printing). Pro plan users get both formats. Certificates are exported at high resolution.',
  },
  {
    question: 'Can I customize the templates?',
    answer: 'Every template is fully customizable. You can change fonts, colors, text content, add images, reposition elements, and add custom shapes using the drag-and-drop editor.',
  },
  {
    question: 'Is there an API for enterprise users?',
    answer: 'Yes, Enterprise plan users get API access to programmatically generate certificates, integrate with your LMS or HR system, and trigger bulk generation from external systems.',
  },
  {
    question: 'How do I add digital signatures?',
    answer: 'In the editor, use the image upload tool to add signature images. You can also draw a signature using our signature pad tool, which converts it to an image placed on the canvas.',
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-white/10 rounded-2xl overflow-hidden">
      <button
        id={`faq-${question.slice(0, 20).replace(/\s/g, '-').toLowerCase()}`}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
      >
        <span className="font-semibold text-sm sm:text-base pr-4">{question}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-violet-500/30">
            <HelpCircle className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-violet-300">FAQ</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about CertifyPro.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
