'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Zap, Building2, Star } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for individuals and small projects.',
    icon: Zap,
    features: [
      '5 certificates per month',
      '5 basic templates',
      'PNG export',
      'QR verification',
      'Email auth',
    ],
    notIncluded: [
      'Bulk CSV generation',
      'PDF export',
      'Custom branding',
      'Priority support',
    ],
    cta: 'Get Started Free',
    ctaHref: '/auth/signup',
    popular: false,
    gradient: 'from-gray-700 to-gray-800',
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/month',
    description: 'For educators, trainers, and growing teams.',
    icon: Star,
    features: [
      'Unlimited certificates',
      'All 15+ premium templates',
      'PNG + PDF export',
      'Bulk CSV generation (up to 500)',
      'QR verification',
      'Custom logo & signature',
      'Auto-fit long names',
      'Google auth',
      'Priority email support',
    ],
    notIncluded: [],
    cta: 'Start Pro Trial',
    ctaHref: '/auth/signup?plan=pro',
    popular: true,
    gradient: 'from-violet-600 to-indigo-600',
  },
  {
    name: 'Enterprise',
    price: '$49',
    period: '/month',
    description: 'For organizations issuing certificates at scale.',
    icon: Building2,
    features: [
      'Everything in Pro',
      'Unlimited bulk generation',
      'Custom templates',
      'API access',
      'White-label option',
      'SSO / SAML auth',
      'Dedicated support',
      'SLA guarantee',
    ],
    notIncluded: [],
    cta: 'Contact Sales',
    ctaHref: '/contact',
    popular: false,
    gradient: 'from-amber-600 to-orange-600',
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-950/10 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Start for free. Upgrade when you need more power.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative glass-card rounded-3xl overflow-hidden border ${
                plan.popular
                  ? 'border-violet-500/50 pricing-card-popular'
                  : 'border-white/5'
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-indigo-500" />
              )}
              {plan.popular && (
                <div className="absolute top-4 right-4 text-xs font-bold bg-violet-500 text-white px-2.5 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="p-6 sm:p-8">
                {/* Plan icon + name */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center`}
                  >
                    <plan.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-bold text-lg">{plan.name}</span>
                </div>

                {/* Price */}
                <div className="flex items-end gap-1 mb-2">
                  <span className={`text-5xl font-black ${plan.popular ? 'gradient-text' : ''}`}>
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground mb-2">{plan.period}</span>
                </div>

                <p className="text-sm text-muted-foreground mb-6">
                  {plan.description}
                </p>

                {/* CTA */}
                <Link
                  href={plan.ctaHref}
                  id={`pricing-cta-${plan.name.toLowerCase()}`}
                  className={`block w-full text-center px-4 py-3 rounded-xl font-semibold text-sm transition-all mb-6 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:opacity-90 shadow-lg'
                      : 'glass border border-white/20 hover:border-white/40'
                  }`}
                >
                  {plan.cta}
                </Link>

                {/* Features */}
                <ul className="space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm opacity-40">
                      <span className="w-4 h-4 mt-0.5 flex-shrink-0 flex items-center justify-center">—</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          No credit card required for free plan · Cancel anytime · 14-day money-back guarantee
        </motion.p>
      </div>
    </section>
  );
}
