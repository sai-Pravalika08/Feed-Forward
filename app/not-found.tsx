import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">404 - Page Not Found</h2>
      <p className="text-gray-600 mb-8 max-w-md">
        We couldn&apos;t find the page you were looking for. It might have been moved or deleted.
      </p>
      <Link 
        href="/"
        className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}
