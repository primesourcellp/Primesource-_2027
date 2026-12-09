import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './css/global.css';

export const metadata: Metadata = {
  title: {
    default: 'PrimeSource Consulting LLP',
    template: '%s | PrimeSource Consulting LLP'
  },
  description:
    'Technology, HR consulting and payroll services from PrimeSource Consulting LLP.',

  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png'
  }
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
