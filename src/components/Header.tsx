import Link from 'next/link';

/**
 * Top navigation bar.
 *
 * A quiet wordmark and a single GitHub link. Typography carries the brand —
 * no colored glyph box — so the hero below can own the first impression.
 */
export default function Header() {
  return (
    <header className="border-b border-ink-100">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-[family-name:var(--font-serif)] text-lg font-semibold tracking-tight text-ink-900">
            Procedure Compliance
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-widest text-ink-400 sm:inline">
            · Demo
          </span>
        </Link>
        <a
          href="https://github.com/larrytzhang"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-ink-500 transition-colors hover:text-accent"
        >
          View source &rarr;
        </a>
      </div>
    </header>
  );
}
