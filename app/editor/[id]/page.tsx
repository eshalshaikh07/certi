import type { Metadata } from 'next';
import { CertificateEditor } from '@/components/editor/CertificateEditorWrapper';

export const metadata: Metadata = {
  title: 'Certificate Editor — CertifyPro',
  description: 'Create and customize professional certificates with our drag-and-drop editor.',
  robots: { index: false, follow: false },
};

export default async function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CertificateEditor certId={id === 'new' ? undefined : id} />;
}
