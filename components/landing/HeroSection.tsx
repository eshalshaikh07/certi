'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Play, Star, Users, Award } from 'lucide-react';

const stats = [
  { value: '250K+', label: 'Certificates Created' },
  { value: '15+', label: 'Premium Templates' },
  { value: '50K+', label: 'Happy Users' },
  { value: '99.9%', label: 'Uptime' },
];

const floatingBadges = [
  { icon: '🏆', label: 'Award Winner', x: '8%', y: '20%', delay: 0 },
  { icon: '📜', label: 'PDF Export', x: '85%', y: '15%', delay: 0.3 },
  { icon: '⚡', label: 'Bulk Generate', x: '6%', y: '65%', delay: 0.6 },
  { icon: '🔍', label: 'QR Verify', x: '87%', y: '60%', delay: 0.9 },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated background */}
      <div className="absolute inset-0 hero-bg" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />

      {/* Radial glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-sky-600/10 rounded-full blur-3xl animate-pulse delay-500" />

      {/* Floating badges */}
      {floatingBadges.map((badge) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: badge.delay + 0.8, duration: 0.5 }}
          className="absolute hidden lg:flex items-center gap-2 glass px-3 py-2 rounded-xl text-sm font-medium animate-float"
          style={{ left: badge.x, top: badge.y }}
        >
          <span className="text-base">{badge.icon}</span>
          <span className="text-xs text-muted-foreground">{badge.label}</span>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-sm font-medium mb-8 border border-violet-500/30"
        >
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span className="text-violet-300">The #1 Certificate Generator Platform</span>
          <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight mb-6"
        >
          Create{' '}
          <span className="gradient-text">Professional</span>
          <br />
          Certificates in{' '}
          <span className="relative">
            <span className="gradient-text">Seconds</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full origin-left"
            />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Drag-and-drop editor, 15+ premium templates, bulk CSV generation, QR
          verification, and PNG/PDF export. Everything you need to create
          stunning certificates at scale.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
        >
          <Link
            href="/auth/signup"
            id="hero-cta-primary"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg hover:opacity-90 transition-all shadow-2xl hover:shadow-violet-500/40 animate-pulse-glow"
          >
            Start Creating Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="#templates"
            id="hero-cta-secondary"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass border border-white/20 font-semibold text-lg hover:border-violet-500/50 transition-all"
          >
            <Play className="w-4 h-4 text-violet-400" />
            View Templates
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground mb-16"
        >
          <div className="flex items-center gap-1.5">
            <div className="flex -space-x-2">
              {['🧑‍💻', '👩‍🏫', '👨‍💼', '👩‍🎓', '🧑‍🎨'].map((emoji, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full glass border border-white/20 flex items-center justify-center text-base"
                >
                  {emoji}
                </div>
              ))}
            </div>
            <span>Trusted by 50K+ educators & teams</span>
          </div>

          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="ml-1">4.9/5 rating</span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-4 rounded-2xl text-center"
            >
              <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Editor preview mockup */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="relative z-10 mt-20 w-full max-w-5xl mx-auto px-4"
      >
        <div className="glass-card rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          {/* Fake browser bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <div className="flex-1 mx-4 h-6 bg-white/10 rounded-md flex items-center px-3">
              <span className="text-xs text-muted-foreground">certifypro.app/editor</span>
            </div>
          </div>

          {/* Editor layout preview */}
          <div className="flex h-72 sm:h-96">
            {/* Left panel */}
            <div className="w-16 sm:w-48 border-r border-white/10 bg-white/5 p-2 sm:p-4 flex flex-col gap-2">
              <div className="h-3 bg-white/10 rounded w-3/4" />
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-14 sm:h-16 bg-white/5 border border-white/10 rounded-lg" />
              ))}
            </div>

            {/* Canvas area */}
            <div className="flex-1 flex items-center justify-center bg-[#1a1a2e] p-4 sm:p-8">
              <div className="w-full max-w-sm sm:max-w-md aspect-[1.414/1] bg-gradient-to-br from-[#FFFBF0] to-[#FEF3C7] rounded-lg shadow-2xl flex items-center justify-center relative">
                <div className="absolute inset-3 border-2 border-yellow-600/30 rounded" />
                <div className="text-center px-4">
                  <p className="text-[10px] sm:text-xs text-yellow-800/60 font-medium tracking-wider uppercase">Certificate of Achievement</p>
                  <p className="text-sm sm:text-xl font-bold text-yellow-900 mt-1">Recipient Name</p>
                  <p className="text-[9px] sm:text-xs text-yellow-800/50 mt-1">Course Name</p>
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="hidden sm:block w-52 border-l border-white/10 bg-white/5 p-4 flex flex-col gap-3">
              <div className="h-3 bg-white/10 rounded w-2/3 mb-2" />
              {[...Array(5)].map((_, i) => (
                <div key={i} className="space-y-1">
                  <div className="h-2.5 bg-white/10 rounded w-1/2" />
                  <div className="h-7 bg-white/5 border border-white/10 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
