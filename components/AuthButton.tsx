'use client';

import { useState, useEffect } from 'react';
import { getCurrentUser, UserInfo } from '@/lib/firebase/client';
import Link from 'next/link';

export default function AuthButton() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  function handleSignOut() {
    localStorage.removeItem('user_info');
    setUser(null);
    setMenuOpen(false);
    window.location.href = '/';
  }

  if (!user) {
    return (
      <Link
        href="/signin"
        className="gym-btn-primary text-sm px-4 py-2"
      >
        Sign In
      </Link>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setMenuOpen(o => !o)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gymCard transition-colors"
      >
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt={user.displayName}
            className="w-8 h-8 rounded-full object-cover border border-gymBorder"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-gym-gradient flex items-center justify-center text-white font-bold text-sm">
            {(user.displayName || user.email || 'U')[0].toUpperCase()}
          </div>
        )}
        <span className="text-sm text-slate-300 hidden sm:block max-w-[120px] truncate">
          {user.displayName || user.email}
        </span>
        <svg className={`w-4 h-4 text-slate-400 transition-transform ${menuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-48 bg-gymCard border border-gymBorder rounded-xl shadow-xl z-50 overflow-hidden animate-fade-in">
            <div className="px-4 py-3 border-b border-gymBorder">
              <p className="text-xs text-slate-400">Signed in as</p>
              <p className="text-sm text-slate-200 font-medium truncate">{user.email}</p>
            </div>
            <Link
              href="/app"
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:bg-gymCardHover hover:text-white transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              🏋️ My Dashboard
            </Link>
            <Link
              href="/app/settings"
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:bg-gymCardHover hover:text-white transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              ⚙️ Settings
            </Link>
            <Link
              href="/pricing"
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:bg-gymCardHover hover:text-white transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              💎 Upgrade Plan
            </Link>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-colors w-full text-left border-t border-gymBorder"
            >
              🚪 Sign Out
            </button>
          </div>
        </>
      )}
    </div>
  );
}
