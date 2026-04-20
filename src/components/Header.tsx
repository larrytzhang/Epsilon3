import { ShieldCheckIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

/**
 * Top navigation bar.
 *
 * Branding + a single GitHub link. Kept intentionally lean so the hero
 * section below it owns the framing.
 */
export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-navy-900">
            <ShieldCheckIcon className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-gray-900 sm:text-base">
              Procedure Compliance Checker
            </h1>
            <p className="hidden text-xs text-gray-500 sm:block">
              AI compliance review for aerospace procedures
            </p>
          </div>
        </Link>
        <a
          href="https://github.com/larrytzhang"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-xs font-medium text-gray-500 hover:text-gray-900 sm:block"
        >
          View source &rarr;
        </a>
      </div>
    </header>
  );
}
