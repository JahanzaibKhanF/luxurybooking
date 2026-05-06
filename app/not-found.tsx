// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-4">
      <h1 className="font-display text-8xl text-stone-200 mb-4">404</h1>
      <h2 className="font-display text-3xl text-stone-900 mb-3">Page Not Found</h2>
      <p className="font-body text-stone-500 mb-8 text-center">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="font-body bg-stone-900 text-white px-6 py-3 rounded-xl hover:bg-stone-800 transition"
      >
        Back to Home
      </Link>
    </div>
  );
}
