import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { getAdminSupabase, sendAdminPush } from '@/lib/pushServer';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function POST(request) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const isTest = Boolean(body?.test);

  if (isTest) {
    const authHeader = request.headers.get('authorization') || '';
    if (!authHeader.startsWith('Bearer ') || !supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.slice(7).trim();
    const userClient = createClient(supabaseUrl, supabaseAnonKey);
    const { data, error } = await userClient.auth.getUser(token);
    if (error || !data?.user) {
      return NextResponse.json({ error: 'Invalid session' }, { status: 401 });
    }

    const result = await sendAdminPush({
      title: 'Zing Dentistry (Test Alert)',
      body: 'Push notifications are active on this device.',
      url: '/admin/settings',
      tag: `zing-test-${Date.now()}`,
    });

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }
    return NextResponse.json(result);
  }

  // Fallback for direct booking triggers: verify a recent appointment exists.
  const adminSupabase = getAdminSupabase();
  if (!adminSupabase) {
    return NextResponse.json({
      ok: false,
      skipped: true,
      reason: 'Push notifications are not configured yet.',
    });
  }

  const preferredDate = typeof body?.preferred_date === 'string' ? body.preferred_date : '';
  const timeSlot = typeof body?.time_slot === 'string' ? body.time_slot : '';

  if (!preferredDate || !timeSlot) {
    return NextResponse.json({ error: 'Missing appointment details' }, { status: 400 });
  }

  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
  const { data: recentAppointments, error: checkError } = await adminSupabase
    .from('appointments')
    .select('id')
    .eq('preferred_date', preferredDate)
    .eq('time_slot', timeSlot)
    .gte('created_at', fiveMinutesAgo)
    .limit(1);

  if (checkError) {
    return NextResponse.json({ error: checkError.message }, { status: 500 });
  }
  if (!recentAppointments || recentAppointments.length === 0) {
    return NextResponse.json({ error: 'No matching recent appointment found' }, { status: 403 });
  }

  const result = await sendAdminPush({
    title: 'Zing Dentistry',
    body: 'You have a new appointment request — tap to review.',
    url: '/admin/appointments',
    tag: `zing-appointment-${Date.now()}`,
  });

  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }
  return NextResponse.json(result);
}
