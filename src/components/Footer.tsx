/**
 * Page footer.
 *
 * Carries demo attribution + a contact link so a reviewer can find the author
 * without scrolling back to the email that brought them here. Update the
 * `AUTHOR_*` constants below when forking this template.
 */

const AUTHOR_NAME = 'Larry Zhang';
const AUTHOR_LINKEDIN = 'https://www.linkedin.com/in/larry-zhang-697636370/';
const AUTHOR_GITHUB = 'https://github.com/larrytzhang';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-gray-500 sm:flex-row sm:text-left sm:text-sm">
        <p>
          Built by{' '}
          <a
            href={AUTHOR_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gray-900 hover:text-info"
          >
            {AUTHOR_NAME}
          </a>{' '}
          as a portfolio demo for Epsilon3. Powered by Claude.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={AUTHOR_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-info"
          >
            LinkedIn
          </a>
          <a
            href={AUTHOR_GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-info"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
