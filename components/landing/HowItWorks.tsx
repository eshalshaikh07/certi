'use client';

import { motion } from 'framer-motion';
import { UserPlus, Palette, Download } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: UserPlus,
    title: 'Sign Up & Choose Template',
    description: 'Create your free account and pick from 15+ professionally designed certificate templates.',
    color: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-500/10',
  },
  {
    step: '02',
    icon: Palette,
    title: 'Customize in the Editor',
    description: 'Use our drag-and-drop editor to add names, logos, signatures, QR codes, and more in real-time.',
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-500/10',
  },
  {
    step: '03',
    icon: Download,
    title: 'Export & Share',
    description: 'Download as PNG or PDF, or use bulk CSV generation to create hundreds of certificates at once.',
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-500/10',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            From template to certificate in under 60 seconds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-14 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 bg-gradient-to-r from-violet-500/30 via-blue-500/30 to-emerald-500/30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Step circle */}
              <div className="relative mb-6">
                <div
                  className={`w-28 h-28 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-2xl z-10 relative`}
                >
                  <step.icon className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border-2 border-violet-500 flex items-center justify-center text-xs font-black text-violet-400">
                  {step.step}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-64">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
