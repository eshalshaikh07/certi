'use client';

import { motion } from 'framer-motion';
import {
  Layers, Zap, FileDown, QrCode, Upload, Users,
  Wand2, Shield, Clock, BarChart3, Palette, Globe,
} from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: 'Drag & Drop Editor',
    description: 'Intuitive Fabric.js canvas editor with real-time text editing, layers, and precise positioning controls.',
    color: 'from-violet-500 to-purple-600',
    glow: 'hover:shadow-violet-500/20',
  },
  {
    icon: Palette,
    title: '15+ Premium Templates',
    description: 'Professional certificate designs for every occasion — internship, training, workshop, appreciation, and more.',
    color: 'from-blue-500 to-indigo-600',
    glow: 'hover:shadow-blue-500/20',
  },
  {
    icon: Users,
    title: 'Bulk CSV Generation',
    description: 'Upload a CSV with hundreds of names and generate all certificates in one click. Download as ZIP.',
    color: 'from-emerald-500 to-teal-600',
    glow: 'hover:shadow-emerald-500/20',
  },
  {
    icon: QrCode,
    title: 'QR Verification System',
    description: 'Each certificate gets a unique QR code. Scan to instantly verify authenticity on a public page.',
    color: 'from-amber-500 to-orange-600',
    glow: 'hover:shadow-amber-500/20',
  },
  {
    icon: FileDown,
    title: 'PNG & PDF Export',
    description: 'Export in high-quality PNG or print-ready PDF format. Perfect for digital sharing or physical printing.',
    color: 'from-pink-500 to-rose-600',
    glow: 'hover:shadow-pink-500/20',
  },
  {
    icon: Upload,
    title: 'Logo & Signature Upload',
    description: 'Add your organization\'s logo and authorized signature to make every certificate truly official.',
    color: 'from-cyan-500 to-sky-600',
    glow: 'hover:shadow-cyan-500/20',
  },
  {
    icon: Wand2,
    title: 'Auto-fit Long Names',
    description: 'Smart text scaling automatically adjusts font size so long names always fit perfectly.',
    color: 'from-indigo-500 to-violet-600',
    glow: 'hover:shadow-indigo-500/20',
  },
  {
    icon: Shield,
    title: 'Tamper-proof Security',
    description: 'Every certificate has a unique verification code stored in the database to prevent fraud.',
    color: 'from-green-500 to-emerald-600',
    glow: 'hover:shadow-green-500/20',
  },
  {
    icon: Globe,
    title: 'Google & Email Auth',
    description: 'Sign in with Google or email. All your certificates are securely saved to your personal dashboard.',
    color: 'from-red-500 to-rose-600',
    glow: 'hover:shadow-red-500/20',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-violet-500/30">
            <Zap className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-violet-300">Powerful Features</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black mb-4 tracking-tight">
            Everything You Need to
            <span className="gradient-text"> Scale</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From a single certificate to thousands — CertifyPro handles it all
            with a beautiful, intuitive interface.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className={`feature-card glass-card p-6 rounded-2xl border border-white/5 hover:border-white/15 transition-all duration-300 hover:shadow-2xl ${feature.glow}`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
