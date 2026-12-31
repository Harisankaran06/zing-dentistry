'use client';

import { useEffect, useState } from 'react';
import { Bell, BellOff, CheckCircle2, AlertCircle, Send, Smartphone } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function getDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Admin Device';
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iPhone / iPad';
  if (/Android/i.test(ua)) return 'Android Phone';
  return 'Desktop Browser';
}

export default function PushNotificationCard() {
  const [supported, setSupported] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [permission, setPermission] = useState('default');
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [testing, setTesting] = useState(false);
  const [message, setMessage] = useState(null);

  const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

  useEffect(() => {
    const checkStatus = async () => {
      if (
        typeof window === 'undefined' ||
        !('serviceWorker' in navigator) ||
        !('PushManager' in window) ||
        !('Notification' in window)
      ) {
        setSupported(false);
        setLoading(false);
        return;
      }

      setPermission(Notification.permission);

      try {
        const reg = await navigator.serviceWorker.register('/sw.js');
        const existingSub = await reg.pushManager.getSubscription();
        setSubscribed(Boolean(existingSub));
      } catch {
        // Leave subscribed as false if registration fails.
      } finally {
        setLoading(false);
      }
    };

    checkStatus();
  }, []);

  const getAccessToken = async () => {
    const { data } = await supabase.auth.getSession();
    return data?.session?.access_token || null;
  };

  const handleEnable = async () => {
    setMessage(null);

    if (!vapidPublicKey) {
      setMessage({
        type: 'error',
        text: 'Push keys are not configured yet. Add NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, and SUPABASE_SERVICE_ROLE_KEY in environment variables.',
      });
      return;
    }

    setWorking(true);
    try {
      const result = await Notification.requestPermission();
      setPermission(result);

      if (result !== 'granted') {
        setMessage({
          type: 'error',
          text: 'Notification permission was denied. Allow notifications in your browser or phone settings and try again.',
        });
        return;
      }

      const reg = await navigator.serviceWorker.ready;
      const subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
      });

      const token = await getAccessToken();
      if (!token) {
        throw new Error('Please sign in again to enable notifications.');
      }

      const res = await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...subscription.toJSON(),
          deviceLabel: getDeviceLabel(),
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Could not save notification subscription.');
      }

      setSubscribed(true);
      setMessage({
        type: 'success',
        text: 'Appointment alerts are enabled on this device! Tap "Send Test Alert" to verify.',
      });
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.message || 'Could not enable notifications on this device.',
      });
    } finally {
      setWorking(false);
    }
  };

  const handleDisable = async () => {
    setMessage(null);
    setWorking(true);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      const token = await getAccessToken();

      if (sub) {
        if (token) {
          await fetch('/api/push/subscribe', {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ endpoint: sub.endpoint }),
          });
        }
        await sub.unsubscribe();
      }

      setSubscribed(false);
      setMessage({
        type: 'success',
        text: 'Appointment alerts have been disabled on this device.',
      });
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.message || 'Could not disable notifications.',
      });
    } finally {
      setWorking(false);
    }
  };

  const handleTest = async () => {
    setMessage(null);
    setTesting(true);
    try {
      const token = await getAccessToken();
      if (!token) {
        throw new Error('Please sign in again to send a test alert.');
      }

      const res = await fetch('/api/push/notify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ test: true }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to send test alert.');
      }
      if (json.skipped) {
        setMessage({
          type: 'error',
          text: 'Server push keys are not configured yet. Add them in Netlify / .env.local and redeploy.',
        });
      } else if (json.sent > 0) {
        setMessage({
          type: 'success',
          text: `Test alert sent to ${json.sent} device(s)! Check your notification tray.`,
        });
      } else {
        setMessage({
          type: 'error',
          text: 'No subscribed devices found. Enable alerts first.',
        });
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.message || 'Failed to send test alert.',
      });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-[#311B40]/8 p-5 sm:p-7 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3 border-b border-[#EABDE6]/35 pb-3">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-[#AA60C8]" />
          <h2 className="font-semibold text-lg text-[#311B40]">
            Appointment Push Alerts (App Notifications)
          </h2>
        </div>

        {!loading && supported && (
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${
              subscribed
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-gray-100 text-gray-600 border border-gray-200'
            }`}
          >
            {subscribed ? 'Active on This Device' : 'Not Enabled'}
          </span>
        )}
      </div>

      <p className="text-sm text-gray-600 leading-relaxed">
        Receive instant phone notifications whenever a patient submits a new appointment request on{' '}
        <span className="font-medium text-[#311B40]">/book</span>. Alerts stay private and do not show patient phone numbers on the lock screen.
      </p>

      {message && (
        <div
          className={`p-3 rounded-xl text-sm flex items-start gap-2 border ${
            message.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {!supported ? (
        <div className="p-3.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl leading-relaxed">
          This browser does not currently support push notifications. On <strong>iPhone (iOS 16.4+)</strong>, open{' '}
          <code>/admin</code> in <strong>Safari</strong> → tap <strong>Share → Add to Home Screen</strong>, then open the app from your Home Screen and return here.
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          {!subscribed ? (
            <button
              type="button"
              onClick={handleEnable}
              disabled={loading || working}
              className="flex items-center gap-2 bg-[#AA60C8] hover:bg-[#944CB3] text-white font-medium px-5 py-2.5 rounded-full text-sm transition-colors disabled:opacity-60"
            >
              <Bell className="w-4 h-4" />
              {working ? 'Enabling...' : 'Enable Appointment Alerts'}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleTest}
                disabled={testing}
                className="flex items-center gap-2 bg-[#311B40] hover:bg-[#261333] text-white font-medium px-5 py-2.5 rounded-full text-sm transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {testing ? 'Sending...' : 'Send Test Alert'}
              </button>

              <button
                type="button"
                onClick={handleDisable}
                disabled={working}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-5 py-2.5 rounded-full text-sm transition-colors disabled:opacity-60"
              >
                <BellOff className="w-4 h-4" />
                {working ? 'Disabling...' : 'Disable Alerts'}
              </button>
            </>
          )}

          {permission === 'denied' && (
            <span className="text-xs text-red-600">
              Notifications are blocked in browser settings for this site.
            </span>
          )}
        </div>
      )}

      <div className="bg-[#FCF9FC] border border-[#EABDE6]/60 rounded-xl p-4 text-xs text-gray-600 space-y-1.5">
        <p className="font-semibold text-[#311B40] flex items-center gap-1.5">
          <Smartphone className="w-3.5 h-3.5 text-[#AA60C8]" /> Install as a Phone App
        </p>
        <p>
          <strong>Android:</strong> Open this page in Chrome → tap menu (⋮) → <strong>Install app</strong> or <strong>Add to Home screen</strong>.
        </p>
        <p>
          <strong>iPhone (iOS 16.4+):</strong> Open this page in Safari → tap <strong>Share</strong> → <strong>Add to Home Screen</strong> → open the new <strong>Zing Admin</strong> icon and enable alerts.
        </p>
      </div>
    </div>
  );
}

