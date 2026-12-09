import { useState } from 'react';
import QuestionCard from './QuestionCard';
import { copyTextToClipboard } from '../../utils/clipboard';

/**
 * Right-hand results area displaying loading skeletons, API errors, and analyzed QuestionCard items.
 */
export default function ResultsPanel({
  results,
  analysisMeta,
  isLoading,
  error,
  onDismissError,
  onAnswerChange,
  onResetAnswer,
}) {
  const [copiedAll, setCopiedAll] = useState(false);

  const handleCopyAll = async () => {
    const formatted = results
      .map((item, idx) => `Q${idx + 1}: ${item.question}\n${item.answer}`)
      .join('\n\n');

    try {
      await copyTextToClipboard(formatted);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1800);
    } catch {
      setCopiedAll(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4" aria-live="polite" aria-busy="true">
        <div className="flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/60 px-4 py-3 text-sm text-indigo-800">
          <svg
            className="h-4 w-4 animate-spin text-indigo-600"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4Z"
            />
          </svg>
          <span>Analyzing your questions with Gemini AI...</span>
        </div>

        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <div className="h-5 w-10 rounded-md bg-slate-200" />
                <div className="h-5 w-28 rounded-md bg-slate-100" />
              </div>
              <div className="h-6 w-24 rounded-lg bg-slate-100" />
            </div>
            <div className="mt-4 h-4 w-3/4 rounded bg-slate-200" />
            <div className="mt-3 h-12 w-full rounded-xl bg-slate-100" />
            <div className="mt-3 h-20 w-full rounded-xl bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm text-rose-800"
        >
          <div className="flex items-start gap-2.5">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01" />
            </svg>
            <div>
              <p className="font-semibold">Unable to analyze questions</p>
              <p className="mt-0.5 text-xs text-rose-700">{error}</p>
            </div>
          </div>
          {onDismissError && (
            <button
              type="button"
              onClick={onDismissError}
              className="rounded-lg p-1 text-rose-600 hover:bg-rose-100 cursor-pointer"
              aria-label="Dismiss error"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      )}

      {results.length === 0 ? (
        <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"
              />
              <rect x="9" y="3" width="6" height="4" rx="1" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6M9 16h4" />
            </svg>
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900">
            Your analyzed questions will appear here
          </h3>
          <p className="mt-1.5 max-w-sm text-sm text-slate-500">
            Paste form questions on the left (or click <span className="font-medium text-slate-700">Load Sample</span>) and hit{' '}
            <span className="font-medium text-slate-700">Analyze Questions</span> to get simple explanations and editable answers.
          </p>
        </div>
      ) : (
        <>
          {/* Results toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-slate-900">
                  Analyzed Questions ({results.length})
                </h2>
                {analysisMeta?.model && (
                  <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700">
                    {analysisMeta.model}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                Review each explanation, edit any response below, and copy individually or all at once.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyAll}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                copiedAll
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 bg-white text-slate-700 shadow-xs hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {copiedAll ? (
                <>
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Copied All Answers
                </>
              ) : (
                <>
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  Copy All Answers
                </>
              )}
            </button>
          </div>

          {/* Question cards list */}
          <div className="space-y-4">
            {results.map((item, index) => (
              <QuestionCard
                key={item.id}
                item={item}
                index={index}
                onAnswerChange={onAnswerChange}
                onResetAnswer={onResetAnswer}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
