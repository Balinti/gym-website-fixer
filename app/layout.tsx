import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import { ToastProvider } from '@/components/ToastProvider';

export const metadata: Metadata = {
  title: 'GymFixer — After-Hours Lead Funnel Builder for Gyms',
  description: 'Turn website visitors into booked intros — even after hours. SMS-style conversation funnels, lead pipeline, ROI tracking, and 50+ templates for every gym type.',
  keywords: ['gym marketing', 'fitness lead generation', 'gym website', 'booking automation', 'CrossFit', 'personal training'],
  openGraph: {
    title: 'GymFixer — After-Hours Lead Funnel Builder',
    description: 'Convert gym website visitors into booked intro sessions automatically, even after hours.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <ToastProvider>
          <Header />
          <main className="min-h-[calc(100vh-64px)]">
            {children}
          </main>
        </ToastProvider>
      </body>
    </html>
  );
}
