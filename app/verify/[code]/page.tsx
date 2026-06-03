import type { Metadata } from 'next';
import { CheckCircle2, XCircle, Award, Calendar, GraduationCap, Shield, QrCode } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Certificate Verification — CertifyPro',
  description: 'Verify the authenticity of a CertifyPro certificate using its unique verification code.',
  robots: { index: false, follow: false },
};

// Demo verification data - replace with real Supabase lookup
const DEMO_CERTIFICATES: Record<string, {
  recipient: string;
  course: string;
  issueDate: string;
  issuer: string;
  valid: boolean;
}> = {
  'DEMO-CERT-TEST': {
    recipient: 'Alice Johnson',
    course: 'Web Development Bootcamp',
    issueDate: 'January 15, 2025',
    issuer: 'CertifyPro Academy',
    valid: true,
  },
};

export default async function VerifyPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const cert = DEMO_CERTIFICATES[code.toUpperCase()];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalCredential',
    name: cert ? `Certificate of Completion — ${cert.course}` : 'Certificate Verification',
    credentialCategory: 'Certificate',
    recognizedBy: { '@type': 'Organization', name: cert?.issuer || 'CertifyPro' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 hero-bg opacity-30" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl" />

        <div className="relative z-10 w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-2xl">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-black mb-1">Certificate Verification</h1>
            <p className="text-muted-foreground text-sm">Powered by CertifyPro</p>
          </div>

          {/* Verification card */}
          <div className={`glass-card rounded-3xl overflow-hidden border ${cert ? 'border-emerald-500/30' : 'border-red-500/30'}`}>
            {/* Status banner */}
            <div className={`px-6 py-4 flex items-center gap-3 ${cert ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
              {cert ? (
                <>
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  <div>
                    <p className="font-bold text-emerald-400">Valid Certificate</p>
                    <p className="text-xs text-emerald-400/70">This certificate is authentic and verified</p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="w-6 h-6 text-red-400" />
                  <div>
                    <p className="font-bold text-red-400">Certificate Not Found</p>
                    <p className="text-xs text-red-400/70">This verification code is invalid or expired</p>
                  </div>
                </>
              )}
            </div>

            <div className="p-6">
              {cert ? (
                <div className="space-y-4">
                  {/* Certificate mini preview */}
                  <div className="bg-gradient-to-br from-[#FFFBF0] to-[#FEF3C7] rounded-2xl p-6 text-center mb-6">
                    <p className="text-[10px] font-bold tracking-widest text-yellow-800/60 uppercase mb-2">Certificate of Completion</p>
                    <p className="text-2xl font-bold text-yellow-900">{cert.recipient}</p>
                    <p className="text-sm text-yellow-800/60 mt-1">{cert.course}</p>
                  </div>

                  {/* Details */}
                  {[
                    { icon: GraduationCap, label: 'Recipient', value: cert.recipient },
                    { icon: Award, label: 'Course / Achievement', value: cert.course },
                    { icon: Calendar, label: 'Issue Date', value: cert.issueDate },
                    { icon: Shield, label: 'Issued By', value: cert.issuer },
                    { icon: QrCode, label: 'Verification Code', value: code.toUpperCase() },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-violet-400" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{item.label}</p>
                        <p className="font-semibold text-sm">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-2">
                    The verification code <strong className="text-foreground">{code}</strong> does not match any certificate in our database.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Please check the QR code or verification code printed on the certificate and try again.
                  </p>
                </div>
              )}

              {/* Footer */}
              <div className="mt-6 pt-6 border-t border-white/10 text-center">
                <p className="text-xs text-muted-foreground">
                  Verified by{' '}
                  <a href="/" className="text-violet-400 hover:underline font-semibold">CertifyPro</a>
                  {' '}— The trusted certificate generation platform
                </p>
              </div>
            </div>
          </div>

          {/* Demo note */}
          <div className="mt-4 glass rounded-xl p-3 border border-amber-500/20 text-center">
            <p className="text-xs text-amber-400">
              💡 Demo mode: Try code <strong>DEMO-CERT-TEST</strong> to see a valid certificate
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
