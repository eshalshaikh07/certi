import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateVerificationCode } from '@/lib/qrcode';

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ certificates: data });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const verificationCode = generateVerificationCode();

  const { data, error } = await supabase
    .from('certificates')
    .insert({
      user_id: user.id,
      template_id: body.template_id,
      canvas_json: body.canvas_json,
      recipient_name: body.recipient_name,
      course_name: body.course_name,
      issued_date: body.issued_date,
      verification_code: verificationCode,
      thumbnail_url: body.thumbnail_url,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ certificate: data }, { status: 201 });
}
