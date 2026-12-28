import { createClient } from '@supabase/supabase-js';
import * as webpush from 'web-push';

export function getAdminSupabase() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) return null;
  return createClient(supabaseUrl, serviceKey);
}

export async function sendAdminPush({ title, body, url = '/admin', tag }) {
  const adminSupabase = getAdminSupabase();
  const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
  const vapidSubject = process.env.VAPID_SUBJECT || 'mailto:contact@zingdentistry.in';

  if (!adminSupabase || !vapidPublicKey || !vapidPrivateKey) {
    return {
      ok: false,
      skipped: true,
      sent: 0,
      failed: 0,
      removed: 0,
      reason: 'Push notifications are not configured yet.',
    };
  }

  const { data: subscriptions, error: subError } = await adminSupabase
    .from('push_subscriptions')
    .select('id, endpoint, p256dh, auth');

  if (subError) {
    return { ok: false, error: subError.message, sent: 0, failed: 0, removed: 0 };
  }

  if (!subscriptions || subscriptions.length === 0) {
    return { ok: true, sent: 0, failed: 0, removed: 0, message: 'No subscribed admin devices.' };
  }

  webpush.setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);

  const payload = JSON.stringify({
    title,
    body,
    url,
    tag: tag || `zing-appointment-${Date.now()}`,
  });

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

  return { ok: true, sent, failed, removed: staleIds.length };
}

