'use client';

import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload, Download, Trash2, FileText, AlertCircle, CheckCircle2, X, Users } from 'lucide-react';
import Link from 'next/link';
import { parseCSV, downloadSampleCSV } from '@/lib/csvParser';
import type { BulkCSVRow } from '@/types';
import { CERTIFICATE_TEMPLATES } from '@/lib/fabric/templates';

export default function BulkPage() {
  const [file, setFile] = useState<File | null>(null);
  const [rows, setRows] = useState<BulkCSVRow[]>([]);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(CERTIFICATE_TEMPLATES[0].id);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = async (f: File) => {
    setError('');
    setFile(f);
    try {
      const parsed = await parseCSV(f);
      setRows(parsed);
    } catch (e) {
      setError('Failed to parse CSV. Please check the file format.');
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f && f.name.endsWith('.csv')) {
      processFile(f);
    } else {
      setError('Please upload a .csv file');
    }
  }, []);

  const handleGenerate = async () => {
    if (!rows.length) return;
    setGenerating(true);
    setProgress(0);

    // Simulate generation progress
    for (let i = 0; i <= rows.length; i++) {
      await new Promise((r) => setTimeout(r, 200));
      setProgress(Math.round((i / rows.length) * 100));
    }

    setDone(true);
    setGenerating(false);
  };

  const reset = () => {
    setFile(null);
    setRows([]);
    setError('');
    setDone(false);
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-white/10 px-6 py-4 flex items-center gap-4 bg-background/80 backdrop-blur-xl">
        <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
          ← Dashboard
        </Link>
        <div>
          <h1 className="text-lg font-black">Bulk Certificate Generator</h1>
          <p className="text-xs text-muted-foreground">Generate hundreds of certificates from a CSV file</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Step 1: Template selection */}
        <div className="glass-card rounded-2xl p-6 border border-white/5 mb-6">
          <h2 className="font-bold mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-bold">1</span>
            Choose Template
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {CERTIFICATE_TEMPLATES.slice(0, 10).map((t) => (
              <button
                key={t.id}
                id={`bulk-template-${t.id}`}
                onClick={() => setSelectedTemplate(t.id)}
                className={`p-2 rounded-xl border text-xs transition-all ${selectedTemplate === t.id ? 'border-violet-500 bg-violet-500/10 text-violet-300' : 'border-white/10 hover:border-white/30'}`}
              >
                <div className="h-10 rounded-lg mb-1"
                  style={{
                    backgroundColor: ['award', 'premium', 'training', 'leadership', 'tech'].includes(t.category) ? '#1a1a2e' : '#f8fafc',
                  }}
                />
                <span className="truncate block">{t.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: CSV Upload */}
        <div className="glass-card rounded-2xl p-6 border border-white/5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-bold">2</span>
              Upload CSV File
            </h2>
            <button
              id="download-sample-csv"
              onClick={downloadSampleCSV}
              className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors"
            >
              <Download className="w-3 h-3" />
              Download sample CSV
            </button>
          </div>

          {!file ? (
            <div
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${isDragging ? 'border-violet-500 bg-violet-500/10' : 'border-white/20 hover:border-white/40'}`}
            >
              <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="font-semibold mb-1">Drop your CSV file here</p>
              <p className="text-sm text-muted-foreground">or click to browse</p>
              <p className="text-xs text-muted-foreground mt-2">Required columns: <code>name</code> · Optional: <code>course, date, email</code></p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])}
              />
            </div>
          ) : (
            <div className="flex items-center justify-between p-4 glass rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-violet-400" />
                <div>
                  <p className="font-semibold text-sm">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{rows.length} recipients found</p>
                </div>
              </div>
              <button id="remove-csv-btn" onClick={reset} className="text-muted-foreground hover:text-red-400 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 mt-3 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl p-3">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}
        </div>

        {/* Preview table */}
        {rows.length > 0 && (
          <div className="glass-card rounded-2xl p-6 border border-white/5 mb-6">
            <h2 className="font-bold mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-bold">3</span>
              Preview ({rows.length} certificates)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left pb-2 text-xs text-muted-foreground font-semibold pr-4">#</th>
                    {Object.keys(rows[0]).map((col) => (
                      <th key={col} className="text-left pb-2 text-xs text-muted-foreground font-semibold pr-4 capitalize">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(0, 5).map((row, i) => (
                    <tr key={i} className="border-b border-white/5">
                      <td className="py-2 text-xs text-muted-foreground pr-4">{i + 1}</td>
                      {Object.values(row).map((val, j) => (
                        <td key={j} className="py-2 text-xs pr-4">{val}</td>
                      ))}
                    </tr>
                  ))}
                  {rows.length > 5 && (
                    <tr>
                      <td colSpan={Object.keys(rows[0]).length + 1} className="py-2 text-xs text-muted-foreground">
                        ... and {rows.length - 5} more
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Generate button */}
        {rows.length > 0 && !done && (
          <motion.button
            id="bulk-generate-btn"
            onClick={handleGenerate}
            disabled={generating}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg hover:opacity-90 transition-all shadow-2xl disabled:opacity-60 flex items-center justify-center gap-3"
          >
            {generating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating... {progress}%
              </>
            ) : (
              <>
                <Users className="w-5 h-5" />
                Generate {rows.length} Certificates
              </>
            )}
          </motion.button>
        )}

        {/* Progress bar */}
        {generating && (
          <div className="mt-4 glass-card rounded-2xl p-4 border border-white/5">
            <div className="flex justify-between text-xs text-muted-foreground mb-2">
              <span>Generating certificates...</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        {/* Success state */}
        {done && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-8 border border-emerald-500/20 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-xl font-black mb-2">Certificates Generated!</h3>
            <p className="text-muted-foreground text-sm mb-6">
              {rows.length} certificates have been generated successfully.
              {' '}In the full version with Supabase connected, they&apos;ll be packaged as a ZIP.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                id="download-zip-btn"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm hover:opacity-90 transition-all"
              >
                <Download className="w-4 h-4" /> Download ZIP
              </button>
              <button
                id="bulk-reset-btn"
                onClick={reset}
                className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/20 font-semibold text-sm hover:border-white/40 transition-all"
              >
                <Trash2 className="w-4 h-4" /> Start Over
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
