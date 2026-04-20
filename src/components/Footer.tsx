/**
 * Page footer.
 *
 * Carries demo attribution + a contact link so a reviewer can find the author
 * without scrolling back to the email that brought them here.
 */

const AUTHOR_NAME = 'Larry Zhang';
const AUTHOR_LINKEDIN = 'https://www.linkedin.com/in/larry-zhang-697636370/';
const AUTHOR_GITHUB = 'https://github.com/larrytzhang';

export default function Footer() {
  return (
    <footer className="border-t border-ink-100">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-8 text-center text-xs text-ink-500 sm:flex-row sm:text-left sm:text-sm">
        <p>
          Built by{' '}
          <a
            href={AUTHOR_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink-900 underline decoration-ink-200 underline-offset-4 transition-colors hover:decoration-accent"
          >
            {AUTHOR_NAME}
          </a>{' '}
          as a portfolio demo for Epsilon3. Powered by Claude.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={AUTHOR_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={AUTHOR_GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
