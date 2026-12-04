import { Link } from 'react-router-dom';
import { Home, Keyboard, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-5 animate-fade-in">
      <p className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
        Error 404
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
        Page Not Found
      </h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-md mx-auto">
        The page you are looking for does not exist or may have moved. Jump back to the homepage or start practicing your typing speed right away.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Go Home</span>
        </Link>
        <Link
          to="/game"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-sm font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
        >
          <Keyboard className="w-4 h-4" aria-hidden="true" />
          <span>Start Typing Practice</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
