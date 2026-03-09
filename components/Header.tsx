'use client';

import Link from 'next/link';
import { useState } from 'react';
import AuthButton from './AuthButton';

const NAV_LINKS = [
  { href: '/app', label: 'App' },
  { href: '/app/playbooks', label: 'Playbooks' },
  { href: '/pricing', label: 'Pricing' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-gymBorder bg-gymBg/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gym-gradient flex items-center justify-center text-white font-black text-sm">
              G
            </div>
            <span className="font-bold text-lg">
              <span className="gradient-text">Gym</span>
              <span className="text-slate-200">Fixer</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-100 hover:bg-gymCard rounded-lg transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <Link
              href="/app/funnels/new"
              className="hidden sm:flex gym-btn-primary text-sm px-4 py-2"
            >
              + New Funnel
            </Link>
            <AuthButton />

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="md:hidden p-2 text-slate-400 hover:text-slate-100 hover:bg-gymCard rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gymBorder bg-gymBg/95 backdrop-blur-md animate-fade-in">
          <nav className="px-4 py-3 space-y-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-gymCard rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/app/funnels/new"
              className="block gym-btn-primary text-sm px-4 py-3 mt-2 text-center"
              onClick={() => setMobileOpen(false)}
            >
              + New Funnel
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
