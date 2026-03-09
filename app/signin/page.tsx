'use client';

import { useEffect } from 'react';

export default function SignIn() {
  useEffect(() => {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://gym-website-fixer.vercel.app';
    const returnUrl = encodeURIComponent(`${appUrl}/auth/set-session`);
    window.location.href = `https://therobots.io/auth/login.html?app=gym-website-fixer&return_url=${returnUrl}`;
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 rounded-full bg-gym-gradient flex items-center justify-center text-white font-black text-xl mx-auto mb-4 animate-pulse-slow">
          G
        </div>
        <p className="text-slate-400">Redirecting to sign in...</p>
      </div>
    </div>
  );
}
