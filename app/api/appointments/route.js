import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { getAdminSupabase, sendAdminPush } from '@/lib/pushServer';

const VALID_TIME_SLOTS = ['Morning 10-1', 'Afternoon 1-4', 'Evening 4-8'];

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const mobileNo = typeof body?.mobile_no === 'string' ? body.mobile_no.trim() : '';
  const preferredDate = typeof body?.preferred_date === 'string' ? body.preferred_date.trim() : '';
  const timeSlot = typeof body?.time_slot === 'string' ? body.time_slot.trim() : '';
  const reason = typeof body?.reason === 'string' ? body.reason.trim() : '';
  const isExistingPatient = Boolean(body?.is_existing_patient);

  if (!name || !mobileNo || !preferredDate || !VALID_TIME_SLOTS.includes(timeSlot)) {
    return NextResponse.json(
      { error: 'Please fill in all required appointment details.' },
      { status: 400 }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const db =
    getAdminSupabase() ||
    (supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null);

  if (!db) {
    return NextResponse.json({ error: 'Database is not configured.' }, { status: 500 });
  }

  const { error: insertError } = await db.from('appointments').insert({
    name,
    mobile_no: mobileNo,
    preferred_date: preferredDate,
    time_slot: timeSlot,
    reason,
    is_existing_patient: isExistingPatient,
  });

  if (insertError) {
    return NextResponse.json(
      { error: insertError.message || "Couldn't save your appointment request." },
      { status: 500 }
    );
  }

  // Always await push delivery inside the same request so mobile browsers never cancel it.
  let notification = null;
  try {
    notification = await sendAdminPush({
      title: 'Zing Dentistry',
      body: 'You have a new appointment request — tap to review.',
      url: '/admin/appointments',
      tag: `zing-appointment-${Date.now()}`,
    });
  } catch (err) {
    notification = { ok: false, error: err?.message || 'Push send failed' };
  }

  return NextResponse.json({ ok: true, notification });
}

