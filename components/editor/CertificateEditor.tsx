'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import * as fabric from 'fabric';
import { CERTIFICATE_TEMPLATES, getTemplateById } from '@/lib/fabric/templates';
import { generateQRCodeDataURL, generateVerificationCode, getVerificationUrl } from '@/lib/qrcode';
import type { Template } from '@/types';
import {
  Type, Image as ImageIcon, Square, QrCode, Download,
  Undo2, Redo2, ZoomIn, ZoomOut, Trash2, Bold, Italic,
  AlignLeft, AlignCenter, AlignRight, ChevronLeft, ChevronRight,
  Save, ArrowLeft, Layers, Settings,
} from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';

const FONT_OPTIONS = ['Inter', 'Georgia', 'Times New Roman', 'Arial', 'monospace', 'Palatino'];
const FONT_SIZES = [10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 56, 64, 72];

interface EditorProps {
  templateId?: string;
  certId?: string;
}

export default function CertificateEditor({ templateId, certId }: EditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<fabric.Canvas | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [activeObject, setActiveObject] = useState<fabric.Object | null>(null);
  const [leftPanel, setLeftPanel] = useState<'templates' | 'layers'>('templates');
  const [rightPanel, setRightPanel] = useState(true);
  const [recipientName, setRecipientName] = useState('');
  const [courseName, setCourseName] = useState('');
  const [issuedDate, setIssuedDate] = useState(new Date().toISOString().split('T')[0]);
  const [exporting, setExporting] = useState(false);
  const [saved, setSaved] = useState(false);

  // Text properties
  const [fontSize, setFontSize] = useState(16);
  const [fontFamily, setFontFamily] = useState('Inter');
  const [textColor, setTextColor] = useState('#000000');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>('left');
  const [opacity, setOpacity] = useState(100);

  // Initialize canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 560,
      backgroundColor: '#ffffff',
      selection: true,
      preserveObjectStacking: true,
    });

    fabricRef.current = canvas;

    canvas.on('selection:created', (e) => {
      const obj = e.selected?.[0];
      if (obj) {
        setActiveObject(obj);
        syncProperties(obj);
      }
    });

    canvas.on('selection:updated', (e) => {
      const obj = e.selected?.[0];
      if (obj) {
        setActiveObject(obj);
        syncProperties(obj);
      }
    });

    canvas.on('selection:cleared', () => {
      setActiveObject(null);
    });

    // Load template if specified
    const initTemplate = templateId
      ? getTemplateById(templateId)
      : CERTIFICATE_TEMPLATES[0];

    if (initTemplate) {
      loadTemplate(canvas, initTemplate);
      setSelectedTemplate(initTemplate);
    }

    return () => {
      canvas.dispose();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const syncProperties = (obj: fabric.Object) => {
    if (obj instanceof fabric.Text || obj instanceof fabric.IText || obj instanceof fabric.Textbox) {
      setFontSize(obj.fontSize || 16);
      setFontFamily(obj.fontFamily || 'Inter');
      setTextColor(obj.fill as string || '#000000');
      setIsBold(obj.fontWeight === 'bold');
      setIsItalic(obj.fontStyle === 'italic');
      setTextAlign((obj.textAlign as 'left' | 'center' | 'right') || 'left');
    }
    setOpacity(Math.round((obj.opacity || 1) * 100));
  };

  const loadTemplate = async (canvas: fabric.Canvas, template: Template) => {
    canvas.clear();
    const json = template.canvasJson as { objects: Record<string, unknown>[] };

    for (const objData of json.objects || []) {
      await addObjectFromData(canvas, objData);
    }
    canvas.renderAll();
  };

  const addObjectFromData = async (
    canvas: fabric.Canvas,
    data: Record<string, unknown>
  ) => {
    const type = data.type as string;

    if (type === 'rect') {
      const rect = new fabric.Rect({
        left: data.left as number,
        top: data.top as number,
        width: data.width as number,
        height: data.height as number,
        fill: data.fill as string,
        stroke: data.stroke as string,
        strokeWidth: data.strokeWidth as number,
        rx: data.rx as number,
        ry: data.ry as number,
        selectable: data.selectable as boolean ?? true,
        evented: data.evented as boolean ?? true,
      });
      canvas.add(rect);
    } else if (type === 'text') {
      const text = new fabric.Text(data.text as string, {
        left: data.left as number,
        top: data.top as number,
        fontSize: data.fontSize as number,
        fontFamily: data.fontFamily as string,
        fontWeight: data.fontWeight as string,
        fontStyle: data.fontStyle as string,
        fill: data.fill as string,
        textAlign: data.textAlign as string,
        originX: ((data.originX as string) || 'left') as 'left' | 'center' | 'right',
        letterSpacing: (data.letterSpacing as number) || 0,
        angle: (data.angle as number) || 0,
      });
      canvas.add(text);
    } else if (type === 'line') {
      const line = new fabric.Line([data.x1 as number, data.y1 as number, data.x2 as number, data.y2 as number], {
        left: data.left as number,
        top: data.top as number,
        stroke: data.stroke as string,
        strokeWidth: data.strokeWidth as number,
        selectable: false, evented: false,
      });
      canvas.add(line);
    }
  };

  const handleTemplateSelect = (template: Template) => {
    if (!fabricRef.current) return;
    setSelectedTemplate(template);
    loadTemplate(fabricRef.current, template);
  };

  const addTextBox = () => {
    if (!fabricRef.current) return;
    const text = new fabric.IText('Click to edit text', {
      left: 100, top: 100, fontSize: 20,
      fontFamily: 'Inter', fill: '#111827',
    });
    fabricRef.current.add(text);
    fabricRef.current.setActiveObject(text);
    fabricRef.current.renderAll();
  };

  const addRect = () => {
    if (!fabricRef.current) return;
    const rect = new fabric.Rect({
      left: 100, top: 100, width: 200, height: 100,
      fill: 'rgba(139, 92, 246, 0.2)',
      stroke: '#7C3AED', strokeWidth: 2,
      rx: 8, ry: 8,
    });
    fabricRef.current.add(rect);
    fabricRef.current.setActiveObject(rect);
    fabricRef.current.renderAll();
  };

  const addQRCode = async () => {
    if (!fabricRef.current) return;
    const code = generateVerificationCode();
    const url = getVerificationUrl(code);
    const qrDataUrl = await generateQRCodeDataURL(url);

    const imgElement = new window.Image();
    imgElement.onload = () => {
      const img = new fabric.Image(imgElement, {
        left: 620, top: 400, width: 100, height: 100,
      });
      fabricRef.current!.add(img);
      fabricRef.current!.setActiveObject(img);
      fabricRef.current!.renderAll();
    };
    imgElement.src = qrDataUrl;
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !fabricRef.current) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const imgElement = new window.Image();
      imgElement.onload = () => {
        const img = new fabric.Image(imgElement, { left: 50, top: 50 });
        const scale = Math.min(200 / imgElement.width, 150 / imgElement.height);
        img.scale(scale);
        fabricRef.current!.add(img);
        fabricRef.current!.setActiveObject(img);
        fabricRef.current!.renderAll();
      };
      imgElement.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const deleteSelected = () => {
    if (!fabricRef.current) return;
    const active = fabricRef.current.getActiveObjects();
    active.forEach((obj) => fabricRef.current!.remove(obj));
    fabricRef.current.discardActiveObject();
    fabricRef.current.renderAll();
  };

  const exportAsPNG = async () => {
    if (!fabricRef.current) return;
    setExporting(true);
    const dataUrl = fabricRef.current.toDataURL({ format: 'png', multiplier: 2 });
    const link = document.createElement('a');
    link.download = `certificate-${recipientName || 'export'}.png`;
    link.href = dataUrl;
    link.click();
    setExporting(false);
  };

  const exportAsPDF = async () => {
    if (!fabricRef.current) return;
    setExporting(true);
    const dataUrl = fabricRef.current.toDataURL({ format: 'png', multiplier: 2 });
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [800, 560] });
    pdf.addImage(dataUrl, 'PNG', 0, 0, 800, 560);
    pdf.save(`certificate-${recipientName || 'export'}.pdf`);
    setExporting(false);
  };

  const updateTextProp = (prop: string, value: unknown) => {
    if (!fabricRef.current || !activeObject) return;
    if (activeObject instanceof fabric.Text || activeObject instanceof fabric.IText || activeObject instanceof fabric.Textbox) {
      (activeObject as fabric.IText).set(prop as keyof fabric.Text, value as never);
      fabricRef.current.renderAll();
    }
  };

  const autoFitName = () => {
    if (!fabricRef.current || !recipientName) return;
    const canvas = fabricRef.current;
    const nameObjects = canvas.getObjects().filter(
      (o) => o instanceof fabric.Text && (o as fabric.Text).text?.toLowerCase().includes('recipient')
    );
    nameObjects.forEach((obj) => {
      (obj as fabric.Text).set({ text: recipientName });
      let fs = 42;
      while ((obj as fabric.Text).calcTextWidth() > 640 && fs > 14) {
        fs -= 2;
        (obj as fabric.Text).set({ fontSize: fs });
      }
    });
    canvas.renderAll();
  };

  const applyRecipient = () => {
    if (!fabricRef.current) return;
    const canvas = fabricRef.current;
    // Update recipient name
    canvas.getObjects().forEach((obj) => {
      if (obj instanceof fabric.Text) {
        const text = (obj as fabric.Text).text || '';
        if (text.toLowerCase().includes('recipient name') && recipientName) {
          (obj as fabric.Text).set({ text: recipientName });
          // Auto-fit
          let fs = (obj as fabric.Text).fontSize || 42;
          while ((obj as fabric.Text).calcTextWidth() > 640 && fs > 14) {
            fs -= 2;
            (obj as fabric.Text).set({ fontSize: fs });
          }
        }
        if (text.toLowerCase().includes('course name') && courseName) {
          (obj as fabric.Text).set({ text: courseName });
        }
        if (text.toLowerCase().includes('january 1') && issuedDate) {
          const d = new Date(issuedDate);
          const formatted = d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
          (obj as fabric.Text).set({ text: `Date: ${formatted}` });
        }
      }
    });
    canvas.renderAll();
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* ─── Left Panel ─────────────────────────────── */}
      <div className="w-52 border-r border-white/10 flex flex-col bg-background/80 backdrop-blur-xl">
        {/* Panel tabs */}
        <div className="flex border-b border-white/10">
          <button
            id="left-panel-templates"
            onClick={() => setLeftPanel('templates')}
            className={`flex-1 py-3 text-xs font-semibold transition-colors ${leftPanel === 'templates' ? 'text-violet-400 border-b-2 border-violet-500' : 'text-muted-foreground'}`}
          >
            Templates
          </button>
          <button
            id="left-panel-layers"
            onClick={() => setLeftPanel('layers')}
            className={`flex-1 py-3 text-xs font-semibold transition-colors ${leftPanel === 'layers' ? 'text-violet-400 border-b-2 border-violet-500' : 'text-muted-foreground'}`}
          >
            Layers
          </button>
        </div>

        {leftPanel === 'templates' && (
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {CERTIFICATE_TEMPLATES.map((t) => {
              const isActive = selectedTemplate?.id === t.id;
              return (
                <button
                  key={t.id}
                  id={`template-btn-${t.id}`}
                  onClick={() => handleTemplateSelect(t)}
                  className={`w-full text-left p-2 rounded-xl border transition-all ${isActive ? 'border-violet-500 bg-violet-500/10' : 'border-white/5 hover:border-white/20'}`}
                >
                  <div className="h-16 rounded-lg mb-1.5 flex items-center justify-center text-xs font-medium"
                    style={{
                      backgroundColor: t.category === 'award' ? '#1A0A0A' : t.category === 'premium' ? '#1E1B4B' : t.category === 'training' ? '#0D1117' : t.category === 'leadership' ? '#0A1628' : '#F8FAFC',
                      color: ['award', 'premium', 'training', 'leadership', 'tech'].includes(t.category) ? '#fff' : '#111',
                    }}
                  >
                    {t.name}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{t.name}</p>
                  {t.premium && (
                    <span className="text-[9px] bg-amber-500 text-amber-950 px-1.5 py-0.5 rounded-full font-bold">PRO</span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {leftPanel === 'layers' && (
          <div className="flex-1 overflow-y-auto p-3">
            <div className="space-y-1">
              {fabricRef.current?.getObjects().map((obj, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer text-xs"
                  onClick={() => {
                    fabricRef.current?.setActiveObject(obj);
                    fabricRef.current?.renderAll();
                  }}
                >
                  <Layers className="w-3 h-3 text-muted-foreground" />
                  <span className="truncate">
                    {obj instanceof fabric.Text ? `Text: ${(obj as fabric.Text).text?.slice(0, 15)}` : obj.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ─── Center: Toolbar + Canvas ──────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top toolbar */}
        <div className="h-12 border-b border-white/10 flex items-center gap-2 px-3 bg-background/80 backdrop-blur-xl">
          <Link href="/dashboard" id="editor-back-btn" className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors mr-2">
            <ArrowLeft className="w-4 h-4" />
          </Link>

          {/* Separator */}
          <div className="w-px h-5 bg-white/10" />

          {/* Tools */}
          {[
            { icon: Type, label: 'Text', action: addTextBox, id: 'tool-text' },
            { icon: Square, label: 'Shape', action: addRect, id: 'tool-shape' },
            { icon: QrCode, label: 'QR Code', action: addQRCode, id: 'tool-qr' },
          ].map((tool) => (
            <button
              key={tool.label}
              id={tool.id}
              onClick={tool.action}
              title={tool.label}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors"
            >
              <tool.icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{tool.label}</span>
            </button>
          ))}

          <button
            id="tool-image"
            onClick={() => fileInputRef.current?.click()}
            title="Upload Image"
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Image</span>
          </button>

          <div className="w-px h-5 bg-white/10" />

          {/* Delete */}
          {activeObject && (
            <button id="delete-selected" onClick={deleteSelected} className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs text-red-400 hover:bg-red-500/10 transition-colors">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Export */}
          <button
            id="export-png-btn"
            onClick={exportAsPNG}
            disabled={exporting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 transition-colors border border-violet-500/30"
          >
            <Download className="w-3.5 h-3.5" />
            {exporting ? 'Exporting...' : 'PNG'}
          </button>

          <button
            id="export-pdf-btn"
            onClick={exportAsPDF}
            disabled={exporting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold glass border border-white/20 hover:border-white/40 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            PDF
          </button>
        </div>

        {/* Canvas area */}
        <div className="flex-1 overflow-auto bg-[#1a1a2e] flex items-center justify-center p-8">
          <div className="canvas-container shadow-2xl">
            <canvas ref={canvasRef} />
          </div>
        </div>
      </div>

      {/* ─── Right Panel ─────────────────────────── */}
      <AnimatePresence>
        {rightPanel && (
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 50, opacity: 0 }}
            className="w-56 border-l border-white/10 flex flex-col bg-background/80 backdrop-blur-xl overflow-y-auto"
          >
            <div className="p-3 border-b border-white/10">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Properties</h3>
            </div>

            {/* Certificate Fields */}
            <div className="p-3 border-b border-white/10 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground mb-1">Certificate Data</p>
              <input
                id="recipient-name-input"
                type="text"
                placeholder="Recipient Name"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg glass border border-white/20 bg-transparent text-xs focus:outline-none focus:border-violet-500"
              />
              <input
                id="course-name-input"
                type="text"
                placeholder="Course Name"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg glass border border-white/20 bg-transparent text-xs focus:outline-none focus:border-violet-500"
              />
              <input
                id="issued-date-input"
                type="date"
                value={issuedDate}
                onChange={(e) => setIssuedDate(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg glass border border-white/20 bg-transparent text-xs focus:outline-none focus:border-violet-500"
              />
              <button
                id="apply-fields-btn"
                onClick={applyRecipient}
                className="w-full py-2 rounded-lg bg-violet-500/20 text-violet-300 text-xs font-semibold border border-violet-500/30 hover:bg-violet-500/30 transition-colors"
              >
                Apply to Certificate
              </button>
            </div>

            {/* Text properties - only show when text selected */}
            {activeObject && (activeObject instanceof fabric.Text || activeObject instanceof fabric.IText) && (
              <div className="p-3 space-y-3">
                <p className="text-xs font-semibold text-muted-foreground">Text Properties</p>

                {/* Font family */}
                <div>
                  <label className="text-[10px] text-muted-foreground">Font</label>
                  <select
                    id="font-family-select"
                    value={fontFamily}
                    onChange={(e) => {
                      setFontFamily(e.target.value);
                      updateTextProp('fontFamily', e.target.value);
                    }}
                    className="w-full px-2 py-1.5 rounded-lg glass border border-white/20 bg-background text-xs mt-1 focus:outline-none focus:border-violet-500"
                  >
                    {FONT_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>

                {/* Font size */}
                <div>
                  <label className="text-[10px] text-muted-foreground">Size</label>
                  <select
                    id="font-size-select"
                    value={fontSize}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setFontSize(val);
                      updateTextProp('fontSize', val);
                    }}
                    className="w-full px-2 py-1.5 rounded-lg glass border border-white/20 bg-background text-xs mt-1 focus:outline-none focus:border-violet-500"
                  >
                    {FONT_SIZES.map((s) => <option key={s} value={s}>{s}px</option>)}
                  </select>
                </div>

                {/* Color */}
                <div>
                  <label className="text-[10px] text-muted-foreground">Color</label>
                  <div className="flex gap-2 mt-1">
                    <input
                      id="text-color-input"
                      type="color"
                      value={textColor}
                      onChange={(e) => {
                        setTextColor(e.target.value);
                        updateTextProp('fill', e.target.value);
                      }}
                      className="w-8 h-8 rounded-lg border border-white/20 bg-transparent cursor-pointer"
                    />
                    <input
                      type="text"
                      value={textColor}
                      onChange={(e) => {
                        setTextColor(e.target.value);
                        updateTextProp('fill', e.target.value);
                      }}
                      className="flex-1 px-2 py-1.5 rounded-lg glass border border-white/20 bg-transparent text-xs focus:outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                {/* Style buttons */}
                <div>
                  <label className="text-[10px] text-muted-foreground">Style</label>
                  <div className="flex gap-1 mt-1">
                    <button
                      id="bold-btn"
                      onClick={() => {
                        const v = !isBold;
                        setIsBold(v);
                        updateTextProp('fontWeight', v ? 'bold' : 'normal');
                      }}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${isBold ? 'bg-violet-500/20 border-violet-500/30 text-violet-300' : 'glass border-white/20'}`}
                    >
                      B
                    </button>
                    <button
                      id="italic-btn"
                      onClick={() => {
                        const v = !isItalic;
                        setIsItalic(v);
                        updateTextProp('fontStyle', v ? 'italic' : 'normal');
                      }}
                      className={`flex-1 py-1.5 rounded-lg text-xs italic border transition-colors ${isItalic ? 'bg-violet-500/20 border-violet-500/30 text-violet-300' : 'glass border-white/20'}`}
                    >
                      I
                    </button>
                  </div>
                </div>

                {/* Alignment */}
                <div>
                  <label className="text-[10px] text-muted-foreground">Align</label>
                  <div className="flex gap-1 mt-1">
                    {(['left', 'center', 'right'] as const).map((a) => {
                      const Icon = a === 'left' ? AlignLeft : a === 'center' ? AlignCenter : AlignRight;
                      return (
                        <button
                          key={a}
                          id={`align-${a}-btn`}
                          onClick={() => {
                            setTextAlign(a);
                            updateTextProp('textAlign', a);
                          }}
                          className={`flex-1 py-1.5 rounded-lg border flex items-center justify-center transition-colors ${textAlign === a ? 'bg-violet-500/20 border-violet-500/30 text-violet-300' : 'glass border-white/20'}`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Opacity */}
            {activeObject && (
              <div className="p-3 border-t border-white/10">
                <label className="text-[10px] text-muted-foreground">Opacity: {opacity}%</label>
                <input
                  id="opacity-slider"
                  type="range"
                  min={0} max={100}
                  value={opacity}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setOpacity(val);
                    activeObject.set('opacity', val / 100);
                    fabricRef.current?.renderAll();
                  }}
                  className="w-full mt-1 accent-violet-500"
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageUpload}
      />
    </div>
  );
}
