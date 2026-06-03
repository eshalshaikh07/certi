'use client';

import dynamic from 'next/dynamic';

// Dynamic import to avoid SSR issues with Fabric.js (uses window/document)
const CertificateEditorDynamic = dynamic(
  () => import('./CertificateEditor'),
  { ssr: false, loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
          <span className="text-2xl">✏️</span>
        </div>
        <p className="text-muted-foreground text-sm animate-pulse">Loading editor...</p>
      </div>
    </div>
  )}
);

interface Props {
  templateId?: string;
  certId?: string;
}

export function CertificateEditorWrapper({ templateId, certId }: Props) {
  return <CertificateEditorDynamic templateId={templateId} certId={certId} />;
}

// Named export alias used in editor page
export { CertificateEditorWrapper as CertificateEditor };
