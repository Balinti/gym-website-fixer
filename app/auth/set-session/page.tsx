'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { trackLogin } from '@/lib/firebase/client';
import { Suspense } from 'react';

function SetSessionInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Setting up your session...');

  useEffect(() => {
    async function processSession() {
      try {
        const token = searchParams.get('firebase_token');
        const uid = searchParams.get('uid');

        if (!token || !uid) {
          setStatus('error');
          setMessage('Invalid session parameters. Redirecting...');
          setTimeout(() => router.push('/signin'), 2000);
          return;
        }

        // Decode JWT payload (middle segment)
        const parts = token.split('.');
        if (parts.length < 2) {
          throw new Error('Invalid token format');
        }

        let payload: Record<string, unknown> = {};
        try {
          const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
          const padded = base64.padEnd(base64.length + (4 - (base64.length % 4)) % 4, '=');
          payload = JSON.parse(atob(padded)) as Record<string, unknown>;
        } catch {
          // Use uid as fallback
        }

        const userInfo = {
          uid,
          email: (payload.email as string) || '',
          displayName: (payload.name as string) || (payload.email as string) || 'Gym Owner',
          photoURL: (payload.picture as string) || '',
        };

        localStorage.setItem('user_info', JSON.stringify(userInfo));
        localStorage.setItem('firebase_token', token);

        setMessage('Syncing your data...');
        await trackLogin(uid);

        setStatus('success');
        setMessage('All set! Redirecting to your dashboard...');

        setTimeout(() => router.push('/app'), 1200);
      } catch (err) {
        console.error('set-session error:', err);
        setStatus('error');
        setMessage('Something went wrong. Please try signing in again.');
        setTimeout(() => router.push('/signin'), 2500);
      }
    }

    void processSession();
  }, [router, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-sm">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 ${
          status === 'error' ? 'bg-red-900/50' : 'bg-gym-gradient animate-pulse-slow'
        }`}>
          {status === 'error' ? '❌' : status === 'success' ? '✅' : '🏋️'}
        </div>
        <h2 className="text-xl font-bold text-slate-100 mb-2">
          {status === 'loading' ? 'Setting Up...' : status === 'success' ? 'Welcome!' : 'Oops!'}
        </h2>
        <p className="text-slate-400">{message}</p>
        {status === 'loading' && (
          <div className="flex justify-center gap-1 mt-4">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-gymPurple-500 typing-dot"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SetSessionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-400">Loading...</div>
      </div>
    }>
      <SetSessionInner />
    </Suspense>
  );
}
