/**
 * Hero section featuring the primary headline, short description, CTA, and a minimal visual preview.
 */
export default function HeroSection({ onGetStarted }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-72 max-w-4xl bg-radial from-indigo-100/60 via-transparent to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3.5 py-1 text-xs font-medium text-indigo-700">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
            AI-Powered Form Builder
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Forms Made Simple with AI
          </h1>

          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            Describe the data you want to collect in plain English and let FormFlow AI
            generate clean, structured, and ready-to-share forms in seconds—no drag-and-drop
            busywork required.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto cursor-pointer"
            >
              Get Started
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>

            <a
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
            >
              How It Works
            </a>
          </div>
        </div>

        {/* Minimal visual preview illustrating prompt-to-form output */}
        <div className="mx-auto mt-14 max-w-4xl rounded-2xl border border-slate-200/90 bg-white p-3 shadow-lg shadow-slate-200/50 sm:p-4">
          <div className="grid gap-4 rounded-xl bg-slate-50/80 p-4 sm:grid-cols-2 sm:p-6">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Your Prompt
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  &ldquo;Create a workshop registration form with attendee name, work email,
                  experience level, and dietary preferences.&rdquo;
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-xs text-slate-400">4 fields detected</span>
                <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                  Generated in ~2s
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Live Form Preview
              </p>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="text-xs font-medium text-slate-700">Full Name *</div>
                  <div className="mt-1 h-8 rounded-lg border border-slate-200 bg-slate-50 px-3 flex items-center text-xs text-slate-400">
                    Alex Rivera
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-700">Work Email *</div>
                  <div className="mt-1 h-8 rounded-lg border border-slate-200 bg-slate-50 px-3 flex items-center text-xs text-slate-400">
                    alex@company.com
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-xs font-medium text-slate-700">Experience</div>
                    <div className="mt-1 h-8 rounded-lg border border-slate-200 bg-slate-50 px-2.5 flex items-center text-xs text-slate-400">
                      Intermediate
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-700">Dietary Notes</div>
                    <div className="mt-1 h-8 rounded-lg border border-slate-200 bg-slate-50 px-2.5 flex items-center text-xs text-slate-400">
                      Optional
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
