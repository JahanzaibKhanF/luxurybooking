// components/ToasterProvider.tsx
'use client';

import { Toaster } from 'react-hot-toast';

export default function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          fontFamily: 'var(--font-jost)',
          fontSize: '14px',
          borderRadius: '12px',
          border: '1px solid #e7e5e4',
        },
        success: { iconTheme: { primary: '#292524', secondary: '#fff' } },
      }}
    />
  );
}
