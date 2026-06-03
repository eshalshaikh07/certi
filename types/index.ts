// Core type definitions for CertifyPro

export interface Certificate {
  id: string;
  user_id: string;
  template_id: string;
  canvas_json: string;
  recipient_name: string;
  course_name: string;
  issued_date: string;
  verification_code: string;
  thumbnail_url?: string;
  created_at: string;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  thumbnail: string;
  canvasJson: object;
  tags: string[];
  premium: boolean;
}

export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  plan: 'free' | 'pro' | 'enterprise';
  certificates_count: number;
}

export interface BulkJob {
  id: string;
  user_id: string;
  total_count: number;
  completed_count: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  created_at: string;
}

export interface BulkCSVRow {
  name: string;
  course?: string;
  date?: string;
  email?: string;
  [key: string]: string | undefined;
}

export interface EditorElement {
  id: string;
  type: 'text' | 'image' | 'shape' | 'qrcode';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  properties: Record<string, unknown>;
}

export interface ExportOptions {
  format: 'png' | 'pdf';
  quality: number;
  filename: string;
}
