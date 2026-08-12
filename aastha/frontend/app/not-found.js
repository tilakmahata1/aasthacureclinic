import Link from 'next/link';
import { Home } from 'lucide-react';
import LotusMark from '@/components/LotusMark';

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-cream-100 px-6">
      <div className="text-center max-w-md">
        <LotusMark className="w-24 h-24 text-gold-400 mx-auto mb-6" />
        <h1 className="text-3xl sm:text-4xl mb-3">Page Not Found</h1>
        <p className="text-ink-700/70 mb-8">
          The page you're looking for has wandered off the path. Let's guide you
          back to wellness.
        </p>
        <Link href="/" className="btn-primary">
          <Home className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    </section>
  );
}
