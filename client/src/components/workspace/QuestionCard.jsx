import { useState } from 'react';
import { copyTextToClipboard } from '../../utils/clipboard';

/**
 * Individual analyzed question card showing the original question, simple explanation,
 * missing-info indicator, editable answer textarea, and copy button.
 */
export default function QuestionCard({ item, index, onAnswerChange, onResetAnswer }) {
  const [copied, setCopied] = useState(false);

  const isEdited = item.answer !== item.suggestedAnswer;
  const wordCount = item.answer.trim() ? item.answer.trim().split(/\s+/).length : 0;

  const handleCopy = async () => {
    try {
      await copyTextToClipboard(item.answer);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-slate-300">
      {/* Card header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-6 items-center rounded-md bg-indigo-50 px-2 text-xs font-semibold text-indigo-700">
            Q{index + 1}
          </span>
          {item.category && (
            <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600">
              {item.category}
            </span>
          )}
          {item.hasMissingInfo && (
            <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              {item.missingInfoStatus || 'User input required'}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          disabled={!item.answer.trim()}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
            copied
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          {copied ? (
            <>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy Answer
            </>
          )}
        </button>
      </div>

      {/* Original question */}
      <h3 className="mt-3 text-sm font-semibold leading-snug text-slate-900 sm:text-base">
        {item.question}
      </h3>

      {/* Simple English explanation */}
      {item.explanation && (
        <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Simple Explanation
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {item.explanation}
          </p>
        </div>
      )}

      {/* Missing details list */}
      {item.hasMissingInfo && Array.isArray(item.missingInfo) && item.missingInfo.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-amber-800">Missing info:</span>
          {item.missingInfo.map((missing, idx) => (
            <span
              key={`${item.id}-missing-${idx}`}
              className="rounded-md border border-amber-200/80 bg-amber-50/70 px-2 py-0.5 text-[11px] text-amber-900"
            >
              {missing}
            </span>
          ))}
        </div>
      )}

      {/* Editable answer field */}
      <div className="mt-3.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor={`answer-${item.id}`}
            className="text-xs font-medium text-slate-500"
          >
            Suggested Answer (Editable)
          </label>
          <div className="flex items-center gap-3 text-xs">
            {isEdited && (
              <button
                type="button"
                onClick={() => onResetAnswer(item.id)}
                className="font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
              >
                Reset draft
              </button>
            )}
            <span className="text-slate-400">
              {wordCount} {wordCount === 1 ? 'word' : 'words'}
            </span>
          </div>
        </div>

        <textarea
          id={`answer-${item.id}`}
          rows={3}
          value={item.answer}
          onChange={(e) => onAnswerChange(item.id, e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>
    </article>
  );
}
