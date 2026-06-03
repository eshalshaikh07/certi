'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, Sparkles } from 'lucide-react';
import { CERTIFICATE_TEMPLATES } from '@/lib/fabric/templates';

const categoryColors: Record<string, string> = {
  formal: 'from-yellow-600 to-amber-700',
  corporate: 'from-blue-600 to-indigo-700',
  award: 'from-red-600 to-rose-700',
  minimal: 'from-gray-500 to-slate-600',
  premium: 'from-purple-600 to-violet-700',
  internship: 'from-sky-600 to-blue-700',
  workshop: 'from-green-600 to-emerald-700',
  training: 'from-amber-600 to-orange-700',
  appreciation: 'from-pink-600 to-rose-700',
  academic: 'from-brown-600 to-amber-800',
  tech: 'from-cyan-600 to-teal-700',
  modern: 'from-violet-600 to-purple-700',
  leadership: 'from-navy-600 to-blue-900',
  elegant: 'from-amber-700 to-yellow-800',
  nature: 'from-emerald-600 to-green-700',
};

const bgColors: Record<string, string> = {
  formal: '#FFFBF0',
  corporate: '#EFF6FF',
  award: '#1A0A0A',
  minimal: '#FAFAFA',
  premium: '#1E1B4B',
  internship: '#F8FAFC',
  workshop: '#ECFDF5',
  training: '#0D1117',
  appreciation: '#FFF1F2',
  academic: '#FDF6E3',
  tech: '#030712',
  modern: '#FFFFFF',
  leadership: '#0A1628',
  elegant: '#FDFAF6',
  nature: '#F0FDF4',
};

const textColors: Record<string, string> = {
  formal: '#5C3D11',
  corporate: '#1E40AF',
  award: '#FFFFFF',
  minimal: '#111827',
  premium: '#FFFFFF',
  internship: '#0F172A',
  workshop: '#064E3B',
  training: '#FFFFFF',
  appreciation: '#881337',
  academic: '#3D2B1F',
  tech: '#FFFFFF',
  modern: '#111827',
  leadership: '#FFFFFF',
  elegant: '#5C2F0A',
  nature: '#14532D',
};

export function TemplatesShowcase() {
  return (
    <section id="templates" className="relative py-24 sm:py-32">
      {/* Gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-violet-500/30">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-violet-300">Premium Templates</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black mb-4 tracking-tight">
            15+ <span className="gradient-text">Beautiful</span> Designs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our collection of professionally designed certificate templates.
            Each is fully customizable in our drag-and-drop editor.
          </p>
        </motion.div>

        {/* Templates grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CERTIFICATE_TEMPLATES.map((template, i) => {
            const bg = bgColors[template.category] || '#FFFFFF';
            const textColor = textColors[template.category] || '#111827';
            const gradColor = categoryColors[template.category] || 'from-violet-600 to-indigo-700';

            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="template-card group cursor-pointer"
              >
                <Link href={`/dashboard`}>
                  <div className="glass-card rounded-2xl overflow-hidden border border-white/5 hover:border-violet-500/30">
                    {/* Template preview */}
                    <div
                      className="relative h-40 flex items-center justify-center p-4 overflow-hidden"
                      style={{ backgroundColor: bg }}
                    >
                      {/* Decorative border for formal templates */}
                      <div
                        className="absolute inset-2 border rounded-sm opacity-30"
                        style={{ borderColor: textColor }}
                      />

                      {/* Certificate mini-preview */}
                      <div className="text-center relative z-10">
                        <p
                          className="text-[9px] font-bold tracking-widest uppercase opacity-60 mb-1"
                          style={{ color: textColor }}
                        >
                          Certificate
                        </p>
                        <p
                          className="text-base font-bold"
                          style={{ color: textColor }}
                        >
                          {template.name}
                        </p>
                        <p
                          className="text-[9px] opacity-50 mt-1"
                          style={{ color: textColor }}
                        >
                          Recipient Name
                        </p>
                      </div>

                      {/* Premium badge */}
                      {template.premium && (
                        <div className="absolute top-2 right-2 flex items-center gap-1 bg-amber-500 text-amber-950 px-2 py-0.5 rounded-full text-[9px] font-bold">
                          <Lock className="w-2.5 h-2.5" />
                          PRO
                        </div>
                      )}

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-violet-600/0 group-hover:bg-violet-600/10 transition-colors flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity glass px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-sm font-semibold text-white">
                          Use Template <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>

                    {/* Info bar */}
                    <div className="px-3 py-2.5 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold">{template.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{template.category}</p>
                      </div>
                      <div className="flex gap-1">
                        {template.tags.slice(0, 1).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/auth/signup"
            id="templates-cta"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg hover:opacity-90 transition-all shadow-2xl hover:shadow-violet-500/40"
          >
            Start With Any Template
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
