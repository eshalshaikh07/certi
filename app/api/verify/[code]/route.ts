import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('certificates')
    .select('recipient_name, course_name, issued_date, created_at, template_id, verification_code')
    .eq('verification_code', code)
    .single();

  if (error || !data) {
    return NextResponse.json({ valid: false, error: 'Certificate not found' }, { status: 404 });
  }

  return NextResponse.json({
    valid: true,
    certificate: {
      recipient_name: data.recipient_name,
      course_name: data.course_name,
      issued_date: data.issued_date,
      verification_code: data.verification_code,
      template_id: data.template_id,
    },
  });
}
