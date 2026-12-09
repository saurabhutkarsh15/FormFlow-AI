import { useState } from 'react';
import Logo from './Logo';

const HOME_NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Benefits', href: '#benefits' },
];

/**
 * Sticky top navigation bar supporting both the landing page and the workspace view.
 */
export default function Navbar({
  activeView = 'home',
  onGetStarted,
  onNavigateHome,
  onNavigateWorkspace,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleOpenWorkspace = () => {
    setMobileOpen(false);
    if (onNavigateWorkspace) {
      onNavigateWorkspace();
    } else if (onGetStarted) {
      onGetStarted();
    }
  };

  const handleGoHome = () => {
    setMobileOpen(false);
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo onClick={activeView === 'workspace' ? handleGoHome : undefined} />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {activeView === 'home' ? (
            <>
              {HOME_NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={handleOpenWorkspace}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 cursor-pointer"
              >
                Workspace
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleGoHome}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 cursor-pointer"
              >
                Home
              </button>
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                Workspace
              </span>
            </>
          )}
        </nav>

        <div className="hidden md:flex">
          {activeView === 'home' ? (
            <button
              type="button"
              onClick={handleOpenWorkspace}
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            >
              Get Started
            </button>
          ) : (
            <button
              type="button"
              onClick={handleGoHome}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
            >
              Back to Home
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:hidden cursor-pointer"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile navigation">
            {activeView === 'home' ? (
              <>
                {HOME_NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={handleOpenWorkspace}
                  className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-600 cursor-pointer"
                >
                  Get Started
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleGoHome}
                className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Back to Home
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
