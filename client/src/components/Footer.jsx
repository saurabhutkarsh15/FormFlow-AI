import Logo from './Logo';

const FOOTER_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Back to Top', href: '#' },
];

/**
 * Minimal footer with brand mark, quick section links, and copyright.
 */
export default function Footer({ onNavigateHome }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Logo onClick={onNavigateHome} />
            <p className="mt-2 text-sm text-slate-500">
              Smart, minimal forms generated from plain language.
            </p>
          </div>

          <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
            {onNavigateHome ? (
              <button
                type="button"
                onClick={onNavigateHome}
                className="text-sm text-slate-600 transition-colors hover:text-slate-900 cursor-pointer"
              >
                Home
              </button>
            ) : (
              FOOTER_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-slate-600 transition-colors hover:text-slate-900"
                >
                  {link.label}
                </a>
              ))
            )}
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} FormFlow AI. All rights reserved.</p>
          <p>Built with React &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
