// app/error.tsx
'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-4">
      <span className="text-5xl mb-6">⚠️</span>
      <h2 className="font-display text-3xl text-stone-900 mb-3">Something went wrong</h2>
      <p className="font-body text-stone-500 mb-8 text-center max-w-sm">
        {error.message || 'An unexpected error occurred. Please try again.'}
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="font-body bg-stone-900 text-white px-6 py-3 rounded-xl hover:bg-stone-800 transition"
        >
          Try again
        </button>
        <a
          href="/"
          className="font-body border border-stone-300 text-stone-700 px-6 py-3 rounded-xl hover:border-stone-500 transition"
        >
          Go home
        </a>
      </div>
    </div>
  );
}
