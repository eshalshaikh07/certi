'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Plus, Search, Filter, Award, LogOut, BarChart3, Users, FileText,
  Download, Trash2, Edit, MoreVertical, Grid, List, Moon, Sun,
  Upload, Zap,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import type { Certificate } from '@/types';
import { CERTIFICATE_TEMPLATES } from '@/lib/fabric/templates';

// Mock certificates for demo (replace with real Supabase data)
const DEMO_CERTIFICATES: Certificate[] = CERTIFICATE_TEMPLATES.slice(0, 6).map((t, i) => ({
  id: `cert-${i}`,
  user_id: 'demo',
  template_id: t.id,
  canvas_json: '{}',
  recipient_name: ['Alice Johnson', 'Bob Smith', 'Carol White', 'David Lee', 'Emma Davis', 'Frank Brown'][i],
  course_name: ['Web Development Bootcamp', 'UI/UX Design', 'Data Science Fundamentals', 'Cloud Computing', 'Cybersecurity Basics', 'Machine Learning'][i],
  issued_date: '2025-01-15',
  verification_code: `CERT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
  thumbnail_url: undefined,
  created_at: new Date(Date.now() - i * 86400000).toISOString(),
}));

const stats = [
  { label: 'Total Certificates', value: '24', icon: FileText, color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { label: 'This Month', value: '8', icon: BarChart3, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'Bulk Jobs', value: '3', icon: Users, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { label: 'Templates Used', value: '7', icon: Award, color: 'text-amber-400', bg: 'bg-amber-500/10' },
];

export default function DashboardPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [certificates] = useState<Certificate[]>(DEMO_CERTIFICATES);

  useEffect(() => setMounted(true), []);

  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const filtered = certificates.filter(
    (c) =>
      c.recipient_name.toLowerCase().includes(search.toLowerCase()) ||
      c.course_name.toLowerCase().includes(search.toLowerCase())
  );

  const templateBg: Record<string, string> = {
    'classic-gold': '#FFFBF0',
    'modern-blue': '#EFF6FF',
    'achievement-red': '#1A0A0A',
    'minimalist-white': '#FAFAFA',
    'purple-excellence': '#1E1B4B',
    'internship-pro': '#F8FAFC',
  };

  const templateText: Record<string, string> = {
    'classic-gold': '#5C3D11',
    'modern-blue': '#1E40AF',
    'achievement-red': '#FFFFFF',
    'minimalist-white': '#111827',
    'purple-excellence': '#FFFFFF',
    'internship-pro': '#0F172A',
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-60 border-r border-white/10 bg-background/80 backdrop-blur-xl z-40 flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Award className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">CertifyPro</span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          {[
            { icon: BarChart3, label: 'Dashboard', href: '/dashboard', active: true },
            { icon: FileText, label: 'My Certificates', href: '/dashboard', active: false },
            { icon: Upload, label: 'Bulk Generate', href: '/bulk', active: false },
            { icon: Award, label: 'Templates', href: '#templates', active: false },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                item.active
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="p-3 border-t border-white/10 space-y-1">
          {mounted && (
            <button
              id="dashboard-theme-toggle"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          )}
          <button
            id="logout-btn"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-60 p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-2xl font-black">Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-0.5">Manage and create your certificates</p>
          </div>
          <Link
            href="/editor/new"
            id="new-certificate-btn"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm hover:opacity-90 transition-all shadow-lg"
          >
            <Plus className="w-4 h-4" />
            New Certificate
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-5 border border-white/5"
            >
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-black mb-0.5">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Plus, label: 'New Certificate', href: '/editor/new', gradient: 'from-violet-600 to-indigo-600' },
            { icon: Upload, label: 'Bulk Generate', href: '/bulk', gradient: 'from-emerald-600 to-teal-600' },
            { icon: Zap, label: 'Quick Template', href: '/editor/new', gradient: 'from-amber-600 to-orange-600' },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              id={`quick-action-${action.label.toLowerCase().replace(/\s/g, '-')}`}
              className={`flex items-center justify-center gap-2 p-4 rounded-2xl bg-gradient-to-r ${action.gradient} text-white font-semibold text-sm hover:opacity-90 transition-all shadow-md`}
            >
              <action.icon className="w-4 h-4" />
              {action.label}
            </Link>
          ))}
        </div>

        {/* Certificates section */}
        <div>
          {/* Search & filter bar */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                id="dashboard-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search certificates..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl glass border border-white/20 bg-transparent text-sm focus:outline-none focus:border-violet-500 transition-colors"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2.5 rounded-xl glass border border-white/20 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">Filter</span>
            </button>
            <div className="flex rounded-xl glass border border-white/20 overflow-hidden">
              <button
                id="grid-view-btn"
                onClick={() => setViewMode('grid')}
                className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-violet-500/20 text-violet-300' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                id="list-view-btn"
                onClick={() => setViewMode('list')}
                className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-violet-500/20 text-violet-300' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          <h2 className="text-lg font-bold mb-4">Your Certificates</h2>

          {/* Grid / List view */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((cert, i) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card rounded-2xl overflow-hidden border border-white/5 group hover:border-violet-500/30 transition-all"
                >
                  {/* Certificate preview */}
                  <div
                    className="h-36 flex items-center justify-center p-4 relative"
                    style={{
                      backgroundColor: templateBg[cert.template_id] || '#FAFAFA',
                    }}
                  >
                    <div className="text-center">
                      <p className="text-[9px] font-bold tracking-widest uppercase opacity-40" style={{ color: templateText[cert.template_id] || '#111' }}>
                        Certificate
                      </p>
                      <p className="text-sm font-bold" style={{ color: templateText[cert.template_id] || '#111' }}>
                        {cert.recipient_name}
                      </p>
                      <p className="text-[9px] opacity-50 mt-0.5" style={{ color: templateText[cert.template_id] || '#111' }}>
                        {cert.course_name}
                      </p>
                    </div>

                    {/* Hover actions */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Link
                        href={`/editor/${cert.id}`}
                        id={`edit-cert-${cert.id}`}
                        className="flex items-center gap-1 glass px-3 py-1.5 rounded-lg text-white text-xs font-semibold"
                      >
                        <Edit className="w-3 h-3" /> Edit
                      </Link>
                      <button
                        id={`download-cert-${cert.id}`}
                        className="flex items-center gap-1 glass px-3 py-1.5 rounded-lg text-white text-xs font-semibold"
                      >
                        <Download className="w-3 h-3" /> Export
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <p className="font-semibold text-sm truncate">{cert.recipient_name}</p>
                    <p className="text-xs text-muted-foreground truncate">{cert.course_name}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">
                        {new Date(cert.created_at).toLocaleDateString()}
                      </span>
                      <button
                        id={`delete-cert-${cert.id}`}
                        className="text-muted-foreground hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((cert, i) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card rounded-xl px-4 py-3 border border-white/5 flex items-center gap-4 hover:border-violet-500/30 transition-all"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: templateBg[cert.template_id] || '#FAFAFA' }}
                  >
                    <Award className="w-5 h-5" style={{ color: templateText[cert.template_id] || '#111' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{cert.recipient_name}</p>
                    <p className="text-xs text-muted-foreground truncate">{cert.course_name}</p>
                  </div>
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    {new Date(cert.created_at).toLocaleDateString()}
                  </span>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Link href={`/editor/${cert.id}`} className="text-muted-foreground hover:text-violet-400 transition-colors">
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button className="text-muted-foreground hover:text-blue-400 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="text-muted-foreground hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Award className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">No certificates found. Create your first one!</p>
              <Link
                href="/editor/new"
                className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm"
              >
                <Plus className="w-4 h-4" /> Create Certificate
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
