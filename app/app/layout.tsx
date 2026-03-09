'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SIDEBAR_LINKS = [
  { href: '/app/funnels', label: 'Funnels', icon: '🏗️' },
  { href: '/app/simulate', label: 'Simulate', icon: '💬' },
  { href: '/app/leads', label: 'Leads', icon: '👥' },
  { href: '/app/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/app/playbooks', label: 'Playbooks', icon: '📖' },
  { href: '/app/challenge', label: 'Challenge', icon: '🚀' },
  { href: '/app/settings', label: 'Settings', icon: '⚙️' },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-56 border-r border-gymBorder bg-gymCard/50 py-6 px-3 flex-shrink-0">
        {SIDEBAR_LINKS.map(link => {
          const isActive = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-1 transition-all duration-200 ${
                isActive
                  ? 'bg-gymPurple-900/60 text-gymPurple-300 border border-gymPurple-800'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-gymCardHover'
              }`}
            >
              <span className="text-base">{link.icon}</span>
              {link.label}
            </Link>
          );
        })}

        <div className="mt-auto pt-6 border-t border-gymBorder">
          <Link
            href="/app/funnels/new"
            className="gym-btn-primary w-full text-sm py-2.5 text-center"
          >
            + New Funnel
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-x-hidden pb-20 lg:pb-0">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-gymBorder bg-gymBg/95 backdrop-blur-md mobile-nav">
        <div className="flex items-center justify-around py-2">
          {SIDEBAR_LINKS.slice(0, 5).map(link => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg transition-colors ${
                  isActive ? 'text-gymPurple-400' : 'text-slate-500'
                }`}
              >
                <span className="text-xl">{link.icon}</span>
                <span className="text-[10px] font-medium">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
