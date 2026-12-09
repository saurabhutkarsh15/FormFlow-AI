import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import QuestionInputPanel from '../components/workspace/QuestionInputPanel';
import ResultsPanel from '../components/workspace/ResultsPanel';
import { analyzeFormQuestions } from '../services/api';
import {
  SAMPLE_QUESTIONS,
  SAMPLE_USER_INFO,
  validateWorkspaceInput,
} from '../utils/formQuestions';

/**
 * Main FormFlow AI workspace for analyzing form questions via Gemini and editing answers.
 */
export default function WorkspacePage({ onNavigateHome }) {
  const [questionsText, setQuestionsText] = useState('');
  const [userInfo, setUserInfo] = useState('');
  const [results, setResults] = useState([]);
  const [analysisMeta, setAnalysisMeta] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [apiError, setApiError] = useState('');
  const abortRef = useRef(null);

  useEffect(() => {
    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
  }, []);

  const handleQuestionsChange = (value) => {
    setQuestionsText(value);
    if (validationError) setValidationError('');
  };

  const handleUserInfoChange = (value) => {
    setUserInfo(value);
    if (validationError) setValidationError('');
  };

  const handleAnalyze = async () => {
    if (isLoading) return;

    const validationMessage = validateWorkspaceInput(questionsText, userInfo);
    if (validationMessage) {
      setValidationError(validationMessage);
      return;
    }

    if (abortRef.current) {
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setValidationError('');
    setApiError('');
    setIsLoading(true);

    try {
      const data = await analyzeFormQuestions({
        questions: questionsText,
        userContext: userInfo,
        signal: controller.signal,
      });

      setResults(Array.isArray(data?.results) ? data.results : []);
      setAnalysisMeta({
        model: data?.model || '',
        mode: data?.mode || 'gemini',
        ...(data?.meta || {}),
      });
    } catch (error) {
      if (error.name !== 'AbortError') {
        setApiError(error.message || 'Failed to analyze form questions.');
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsLoading(false);
    setQuestionsText('');
    setUserInfo('');
    setResults([]);
    setAnalysisMeta(null);
    setValidationError('');
    setApiError('');
  };

  const handleLoadSample = () => {
    setQuestionsText(SAMPLE_QUESTIONS);
    setUserInfo(SAMPLE_USER_INFO);
    setValidationError('');
    setApiError('');
  };

  const handleAnswerChange = (id, updatedAnswer) => {
    setResults((prev) =>
      prev.map((item) => (item.id === id ? { ...item, answer: updatedAnswer } : item))
    );
  };

  const handleResetAnswer = (id) => {
    setResults((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, answer: item.suggestedAnswer } : item
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar activeView="workspace" onNavigateHome={onNavigateHome} />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          {/* Workspace header */}
          <div className="flex flex-col gap-3 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 text-xs font-medium text-indigo-700">
                AI Form Workspace
              </div>
              <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Form Question Analyzer
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Paste form questions, include optional context, and edit AI-drafted responses before copying.
              </p>
            </div>

            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50 hover:text-slate-900 sm:self-auto cursor-pointer"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7 7-7-7 7-7" />
              </svg>
              Back to Home
            </button>
          </div>

          {/* Responsive 2-column workspace */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
            <section className="lg:col-span-5 lg:sticky lg:top-24" aria-label="Form question inputs">
              <QuestionInputPanel
                questionsText={questionsText}
                userInfo={userInfo}
                isLoading={isLoading}
                validationError={validationError}
                onQuestionsChange={handleQuestionsChange}
                onUserInfoChange={handleUserInfoChange}
                onAnalyze={handleAnalyze}
                onClear={handleClear}
                onLoadSample={handleLoadSample}
              />
            </section>

            <section className="lg:col-span-7" aria-label="Analyzed form results">
              <ResultsPanel
                results={results}
                analysisMeta={analysisMeta}
                isLoading={isLoading}
                error={apiError}
                onDismissError={() => setApiError('')}
                onAnswerChange={handleAnswerChange}
                onResetAnswer={handleResetAnswer}
              />
            </section>
          </div>
        </div>
      </main>

      <Footer onNavigateHome={onNavigateHome} />
    </div>
  );
}
