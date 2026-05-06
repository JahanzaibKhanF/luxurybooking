// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Centaurus Apartments – Luxury Living in Islamabad',
  description:
    'Premium apartments at Centaurus, Islamabad. Stunning Margalla views, world-class amenities, and sophisticated interiors.',
  keywords: ['centaurus', 'apartments', 'islamabad', 'luxury', 'margalla view'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
