import { parseFormQuestions } from '../../utils/formQuestions';

/**
 * Left-hand input panel for pasting form questions, optional user context, and triggering analysis.
 */
export default function QuestionInputPanel({
  questionsText,
  userInfo,
  isLoading,
  validationError,
  onQuestionsChange,
  onUserInfoChange,
  onAnalyze,
  onClear,
  onLoadSample,
}) {
  const detectedCount = parseFormQuestions(questionsText).length;
  const hasAnyInput = Boolean(questionsText.trim() || userInfo.trim());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLoading) {
      onAnalyze();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Form Input</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Paste one or more questions below to prepare draft answers.
          </p>
        </div>

        <button
          type="button"
          onClick={onLoadSample}
          disabled={isLoading}
          className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:opacity-50 cursor-pointer"
        >
          Load Sample
        </button>
      </div>

      {/* 1. Text area to paste multiple form questions */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="form-questions-input"
            className="block text-sm font-medium text-slate-800"
          >
            Form Questions <span className="text-rose-500">*</span>
          </label>
          <span className="text-xs text-slate-400">
            {detectedCount} {detectedCount === 1 ? 'question' : 'questions'} detected
          </span>
        </div>

        <textarea
          id="form-questions-input"
          rows={7}
          value={questionsText}
          onChange={(e) => onQuestionsChange(e.target.value)}
          disabled={isLoading}
          placeholder={`Paste multiple form questions (one per line):\n1. Tell us about yourself and your background.\n2. Why are you applying for this opportunity?\n3. What is your availability?`}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
        />
      </div>

      {/* 2. Optional user information input */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="user-info-input"
            className="block text-sm font-medium text-slate-800"
          >
            Your Information{' '}
            <span className="font-normal text-slate-400">(Optional)</span>
          </label>
        </div>
        <p className="mt-0.5 text-xs text-slate-500">
          Add your role, skills, bio, or key facts so answers match your profile.
        </p>

        <textarea
          id="user-info-input"
          rows={4}
          value={userInfo}
          onChange={(e) => onUserInfoChange(e.target.value)}
          disabled={isLoading}
          placeholder="e.g. Frontend engineer with 3 years in React, led redesign of checkout flow, available immediately..."
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
        />
      </div>

      {/* Validation feedback */}
      {validationError && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
        >
          {validationError}
        </div>
      )}

      {/* 3 & 4. Analyze Questions & Clear Input buttons */}
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer"
        >
          {isLoading ? (
            <>
              <svg
                className="h-4 w-4 animate-spin"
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
              Analyzing...
            </>
          ) : (
            <>
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v3m0 12v3M3 12h3m12 0h3m-2.6-6.4-2.1 2.1m-6.6 6.6-2.1 2.1m0-10.8 2.1 2.1m6.6 6.6 2.1 2.1"
                />
              </svg>
              Analyze Questions
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onClear}
          disabled={isLoading || !hasAnyInput}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          Clear Input
        </button>
      </div>
    </form>
  );
}
