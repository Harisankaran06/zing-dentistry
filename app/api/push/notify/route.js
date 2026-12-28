import { createClient } from '@supabase/supabase-js';
import * as webpush from 'web-push';
import { NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
const vapidSubject = process.env.VAPID_SUBJECT || 'mailto:contact@zingdentistry.in';

export async function POST(request) {
  // Gracefully skip if push keys aren't configured yet so booking never breaks.
  if (!supabaseUrl || !supabaseServiceRoleKey || !vapidPublicKey || !vapidPrivateKey) {
    return NextResponse.json({ ok: false, skipped: true, reason: 'Push notifications are not configured yet.' });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const isTest = Boolean(body?.test);
  const adminSupabase = createClient(supabaseUrl, supabaseServiceRoleKey);

  if (isTest) {
    const authHeader = request.headers.get('authorization') || '';
    if (!authHeader.startsWith('Bearer ') || !supabaseAnonKey) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.slice(7).trim();
    const userClient = createClient(supabaseUrl, supabaseAnonKey);
    const { data, error } = await userClient.auth.getUser(token);
    if (error || !data?.user) {
      return NextResponse.json({ error: 'Invalid session' }, { status: 401 });
    }
  } else {
    // Verify a matching appointment request was created in the last 2 minutes to prevent spam.
    const preferredDate = typeof body?.preferred_date === 'string' ? body.preferred_date : '';
    const timeSlot = typeof body?.time_slot === 'string' ? body.time_slot : '';

    if (!preferredDate || !timeSlot) {
      return NextResponse.json({ error: 'Missing appointment details' }, { status: 400 });
    }

    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000).toISOString();
    const { data: recentAppointments, error: checkError } = await adminSupabase
      .from('appointments')
      .select('id')
      .eq('preferred_date', preferredDate)
      .eq('time_slot', timeSlot)
      .gte('created_at', twoMinutesAgo)
      .limit(1);

    if (checkError || !recentAppointments || recentAppointments.length === 0) {
      return NextResponse.json({ error: 'No matching recent appointment found' }, { status: 403 });
    }
  }

  const { data: subscriptions, error: subError } = await adminSupabase
    .from('push_subscriptions')
    .select('id, endpoint, p256dh, auth');

  if (subError) {
    return NextResponse.json({ error: subError.message }, { status: 500 });
  }

  if (!subscriptions || subscriptions.length === 0) {
    return NextResponse.json({ ok: true, sent: 0, message: 'No subscribed admin devices.' });
  }

  webpush.setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);

  // Keep notification content minimal for patient privacy on lock screens.
  const payload = JSON.stringify(
    isTest
      ? {
          title: 'Zing Dentistry (Test Alert)',
          body: 'Push notifications are active on this device.',
          url: '/admin/settings',
          tag: 'zing-test',
        }
      : {
          title: 'Zing Dentistry',
          body: 'You have a new appointment request — tap to review.',
          url: '/admin',
          tag: 'zing-appointment',
        }
  );

  let sent = 0;
  let failed = 0;
  const staleIds = [];

  await Promise.all(
    subscriptions.map(async (sub) => {
      try {
        await webpush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: {
              p256dh: sub.p256dh,
              auth: sub.auth,
            },
          },
          payload
        );
        sent += 1;
      } catch (err) {
        failed += 1;
        if (err?.statusCode === 404 || err?.statusCode === 410) {
          staleIds.push(sub.id);
        }
      }
    })
  );

  if (staleIds.length > 0) {
    await adminSupabase.from('push_subscriptions').delete().in('id', staleIds);
  }

  return NextResponse.json({ ok: true, sent, failed, removed: staleIds.length });
}
