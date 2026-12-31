import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Grain } from '@/components/layout/grain';
import { MotionProvider } from '@/components/layout/motion-provider';
import { ThemeScript } from '@/components/layout/theme-script';
import { site } from '@/content/site';
import { display, sans } from './fonts';
import './globals.css';

const title = `${site.name} – ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s – ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script sets data-theme before React loads, which React would otherwise report.
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <ThemeScript />
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
        <Grain />
        <Analytics />
      </body>
    </html>
  );
}
