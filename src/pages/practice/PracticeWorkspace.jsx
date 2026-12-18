import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Editor from '@monaco-editor/react';
import { practiceProblems, SUPPORTED_LANGUAGES } from '../../data/practiceProblems';
import { executePracticeCode } from '../../utils/codeRunner';
import { useTheme } from '../../context/ThemeContext';
import {
  recordPracticeSubmission,
  selectPracticeSolvedIds,
  selectPracticeSubmissions,
} from '../../redux/slices/progressSlice';
import './Practice.css';

function renderFormattedText(text) {
  if (!text) return null;
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="ide-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function PracticeWorkspace() {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isDark } = useTheme();

  const solvedIds = useSelector(selectPracticeSolvedIds);
  const allSubmissions = useSelector(selectPracticeSubmissions);

  const problem = useMemo(
    () => practiceProblems.find((p) => p.id === problemId) || practiceProblems[0],
    [problemId]
  );

  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [leftTab, setLeftTab] = useState('problem'); // 'problem' | 'solution' | 'submissions'
  const [bottomTab, setBottomTab] = useState('sample'); // 'sample' | 'hidden'
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const [showCompanies, setShowCompanies] = useState(false);

  const [isRunning, setIsRunning] = useState(false);
  const [runReport, setRunReport] = useState(null);
  const [consoleCollapsed, setConsoleCollapsed] = useState(false);
  const [editorExpanded, setEditorExpanded] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const consoleBodyRef = useRef(null);

  const draftKey = `pt_code_${problem.id}_${language}`;

  useEffect(() => {
    const saved = localStorage.getItem(draftKey);
    setCode(saved !== null ? saved : problem.starterCode[language] || '');
    setRunReport(null);
    setSelectedCaseIndex(0);
    setBottomTab('sample');
  }, [draftKey, problem, language]);

  useEffect(() => {
    if (runReport && consoleBodyRef.current) {
      consoleBodyRef.current.scrollTop = 0;
    }
  }, [runReport]);

  const handleCodeChange = (value) => {
    const next = value ?? '';
    setCode(next);
    try {
      localStorage.setItem(draftKey, next);
    } catch {
      // ignore quota issues
    }
  };

  const handleResetCode = () => {
    const starter = problem.starterCode[language] || '';
    setCode(starter);
    localStorage.setItem(draftKey, starter);
    setRunReport(null);
  };

  const handleExecute = async (mode) => {
    setIsRunning(true);
    setConsoleCollapsed(false);
    if (mode === 'run') {
      setBottomTab('sample');
      setSelectedCaseIndex(0);
    }
    try {
      const report = await executePracticeCode({
        problem,
        language,
        code,
        mode,
      });
      setRunReport(report);

      if (mode === 'submit') {
        if (report.results?.some((r) => r.isHidden && !r.passed)) {
          setBottomTab('hidden');
          setSelectedCaseIndex(0);
        }
        dispatch(
          recordPracticeSubmission({
            problemId: problem.id,
            dsaTopicId: problem.dsaTopicId,
            submission: {
              id: Date.now(),
              status: report.status,
              language,
              passedCount: report.passedCount,
              totalCount: report.totalCount,
              runtimeLabel: report.runtimeLabel || '—',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          })
        );
      }
    } finally {
      setIsRunning(false);
    }
  };

  const currentLangMeta = SUPPORTED_LANGUAGES.find((l) => l.id === language) || SUPPORTED_LANGUAGES[0];
  const problemIndex = practiceProblems.findIndex((p) => p.id === problem.id);
  const prevProblem = problemIndex > 0 ? practiceProblems[problemIndex - 1] : null;
  const nextProblem =
    problemIndex >= 0 && problemIndex < practiceProblems.length - 1
      ? practiceProblems[problemIndex + 1]
      : null;
  const lineCount = useMemo(() => (code ? code.split('\n').length : 1), [code]);
  const isSolved = solvedIds.includes(problem.id);
  const submissions = allSubmissions[problem.id] || [];

  const visibleCases = problem.testCases.filter((tc) =>
    bottomTab === 'hidden' ? tc.isHidden : !tc.isHidden
  );
  const safeCaseIdx = Math.min(selectedCaseIndex, Math.max(visibleCases.length - 1, 0));
  const activeCase = visibleCases[safeCaseIdx];
  const activeResult = runReport?.results?.find((r) => r.id === activeCase?.id);

  return (
    <div className="ide-shell">
      {/* Top Bar */}
      <div className="ide-topbar">
        <div className="ide-topbar-left">
          <Link to="/practice" className="ide-back-link">
            ← Problems
          </Link>

          <button
            type="button"
            className="ide-nav-btn"
            disabled={isRunning || !prevProblem}
            onClick={() => prevProblem && navigate(`/practice/${prevProblem.id}`)}
            title={prevProblem ? `Previous: ${prevProblem.num}. ${prevProblem.title}` : 'First problem'}
          >
            ‹
          </button>

          <select
            className="ide-select"
            aria-label="Switch problem"
            value={problem.id}
            disabled={isRunning}
            onChange={(e) => navigate(`/practice/${e.target.value}`)}
          >
            {practiceProblems.map((p) => (
              <option key={p.id} value={p.id}>
                {p.num}. {p.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="ide-nav-btn"
            disabled={isRunning || !nextProblem}
            onClick={() => nextProblem && navigate(`/practice/${nextProblem.id}`)}
            title={nextProblem ? `Next: ${nextProblem.num}. ${nextProblem.title}` : 'Last problem'}
          >
            ›
          </button>

          {isSolved && (
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#10b981',
                background: 'rgba(16, 185, 129, 0.14)',
                padding: '4px 10px',
                borderRadius: '999px',
              }}
            >
              ✓ Solved
            </span>
          )}
        </div>

        <div className="ide-topbar-right">
          <select
            className="ide-select"
            aria-label="Select programming language"
            value={language}
            disabled={isRunning}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="ide-btn-secondary"
            onClick={handleResetCode}
            disabled={isRunning}
            title="Reset editor to starter template"
          >
            ↺ Reset
          </button>

          <button
            type="button"
            className="ide-btn-run"
            onClick={() => handleExecute('run')}
            disabled={isRunning}
          >
            {isRunning ? 'Running...' : '▶ Run'}
          </button>

          <button
            type="button"
            className="ide-btn-submit"
            onClick={() => handleExecute('submit')}
            disabled={isRunning}
          >
            {isRunning ? 'Evaluating...' : '✓ Submit'}
          </button>
        </div>
      </div>

      {/* Split Workspace */}
      <div className={`ide-split ${editorExpanded ? 'editor-expanded' : ''}`}>
        {/* Left Pane: Problem Description / Solution / Submissions */}
        {!editorExpanded && (
        <div className="ide-pane">
          <div className="ide-tabs">
            <button
              type="button"
              className={`ide-tab ${leftTab === 'problem' ? 'active' : ''}`}
              onClick={() => setLeftTab('problem')}
            >
              Problem
            </button>
            <button
              type="button"
              className={`ide-tab ${leftTab === 'solution' ? 'active' : ''}`}
              onClick={() => setLeftTab('solution')}
            >
              Solution
            </button>
            <button
              type="button"
              className={`ide-tab ${leftTab === 'submissions' ? 'active' : ''}`}
              onClick={() => setLeftTab('submissions')}
            >
              Submissions ({submissions.length})
            </button>
          </div>

          <div className="ide-problem-scroll">
            {leftTab === 'problem' && (
              <>
                <div className="ide-prob-heading">
                  <h1 className="ide-prob-title">
                    {problem.num}. {problem.title}
                  </h1>
                  <span className={`dsa-diff-badge ${problem.difficulty.toLowerCase()}`}>
                    {problem.difficulty}
                  </span>
                </div>

                <div className="ide-meta-chips">
                  <button
                    type="button"
                    className={`ide-chip-btn ${showHints ? 'active' : ''}`}
                    onClick={() => setShowHints((v) => !v)}
                  >
                    💡 Hints ({problem.hints.length})
                  </button>
                  <button
                    type="button"
                    className={`ide-chip-btn ${showCompanies ? 'active' : ''}`}
                    onClick={() => setShowCompanies((v) => !v)}
                  >
                    🏢 Companies ({problem.companies.length})
                  </button>
                  {problem.tags.map((tag) => (
                    <span key={tag} className="practice-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {showHints && (
                  <div className="ide-example-box" style={{ borderLeftColor: '#f59e0b' }}>
                    <strong>Hints</strong>
                    {problem.hints.map((h, i) => (
                      <div key={i}>
                        {i + 1}. {h}
                      </div>
                    ))}
                  </div>
                )}

                {showCompanies && (
                  <div className="ide-example-box" style={{ borderLeftColor: '#06b6d4' }}>
                    <strong>Asked at</strong>
                    <div>{problem.companies.join(' • ')}</div>
                  </div>
                )}

                <p className="ide-desc">{renderFormattedText(problem.description)}</p>

                {problem.examples.map((ex, idx) => (
                  <div key={idx} className="ide-example-box">
                    <strong>Example {idx + 1}:</strong>
                    <div>
                      <strong>Input:</strong> <code>{ex.input}</code>
                    </div>
                    <div>
                      <strong>Output:</strong> <code>{ex.output}</code>
                    </div>
                    {ex.explanation && (
                      <div style={{ color: 'var(--color-text-muted)' }}>
                        <strong>Explanation:</strong> {ex.explanation}
                      </div>
                    )}
                  </div>
                ))}

                <div>
                  <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: '6px' }}>
                    Constraints:
                  </strong>
                  <ul className="ide-constraints-list">
                    {problem.constraints.map((c, idx) => (
                      <li key={idx}>
                        <code>{c}</code>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {leftTab === 'solution' && (
              <>
                <h2 className="ide-prob-title">Approach &amp; Complexity</h2>
                <div className="ide-example-box">
                  <strong>Optimal Approach</strong>
                  <p style={{ margin: 0, lineHeight: 1.6 }}>{renderFormattedText(problem.solutionOverview)}</p>
                </div>
              </>
            )}

            {leftTab === 'submissions' && (
              <>
                <h2 className="ide-prob-title">Your Submissions</h2>
                {submissions.length === 0 ? (
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                    No submissions yet. Click <strong>Submit</strong> to evaluate your code against
                    all sample and hidden test cases.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {submissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="ide-example-box"
                        style={{
                          borderLeftColor: sub.status === 'Accepted' ? '#10b981' : '#ef4444',
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <div>
                          <strong
                            style={{ color: sub.status === 'Accepted' ? '#10b981' : '#ef4444' }}
                          >
                            {sub.status}
                          </strong>
                          <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                            {sub.passedCount}/{sub.totalCount} test cases • {sub.language}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                          <div>{sub.runtimeLabel}</div>
                          <div>{sub.timestamp}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="ide-problem-footer">
            <button
              type="button"
              className="ide-pager-btn"
              disabled={isRunning || !prevProblem}
              onClick={() => prevProblem && navigate(`/practice/${prevProblem.id}`)}
              title={prevProblem ? `${prevProblem.num}. ${prevProblem.title}` : 'First problem'}
            >
              ← Previous
            </button>

            <span className="ide-pager-count">
              {problemIndex + 1} / {practiceProblems.length}
            </span>

            <button
              type="button"
              className="ide-pager-btn"
              disabled={isRunning || !nextProblem}
              onClick={() => nextProblem && navigate(`/practice/${nextProblem.id}`)}
              title={nextProblem ? `${nextProblem.num}. ${nextProblem.title}` : 'Last problem'}
            >
              Next →
            </button>
          </div>
        </div>
        )}

        {/* Right Column: Monaco Editor + Test Cases Console */}
        <div className="ide-right-col">
          <div className="ide-pane ide-editor-pane">
            <div className="ide-editor-header">
              <span>
                Code Editor • <strong>{currentLangMeta.label}</strong>
              </span>
              <div className="ide-editor-tools">
                <span>
                  {language === 'javascript' && !import.meta.env.VITE_PISTON_API_URL
                    ? 'Browser Sandbox'
                    : import.meta.env.VITE_PISTON_API_URL
                    ? 'Piston API'
                    : 'Codapi Cloud'}
                </span>
                <button
                  type="button"
                  className="ide-collapse-btn"
                  onClick={() => setFontSize((s) => Math.max(12, s - 1))}
                  title="Decrease editor font size"
                >
                  A-
                </button>
                <span style={{ fontSize: '0.73rem' }}>{fontSize}px</span>
                <button
                  type="button"
                  className="ide-collapse-btn"
                  onClick={() => setFontSize((s) => Math.min(20, s + 1))}
                  title="Increase editor font size"
                >
                  A+
                </button>
                <button
                  type="button"
                  className="ide-collapse-btn"
                  onClick={() => setEditorExpanded((v) => !v)}
                  title={editorExpanded ? 'Show problem statement' : 'Expand code editor'}
                >
                  {editorExpanded ? '◧ Split View' : '⛶ Full Editor'}
                </button>
              </div>
            </div>

            <div style={{ flex: 1, minHeight: 0 }}>
              <Editor
                height="100%"
                language={currentLangMeta.monacoLang}
                theme={isDark ? 'vs-dark' : 'light'}
                value={code}
                onChange={handleCodeChange}
                options={{
                  minimap: { enabled: false },
                  fontSize,
                  tabSize: 2,
                  automaticLayout: true,
                  scrollBeyondLastLine: false,
                  padding: { top: 12, bottom: 12 },
                  smoothScrolling: true,
                  cursorBlinking: 'smooth',
                  renderLineHighlight: 'all',
                  bracketPairColorization: { enabled: true },
                  lineNumbersMinChars: 3,
                }}
              />
            </div>

            <div className="ide-editor-footer">
              <span>{lineCount} lines • Spaces: 2 • Auto-saved locally</span>
              <span>{currentLangMeta.label}</span>
            </div>
          </div>

          <div className={`ide-pane ide-testcase-pane ${consoleCollapsed ? 'collapsed' : ''}`}>
            <div className="ide-tabs" style={{ justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: '4px' }}>
                <button
                  type="button"
                  className={`ide-tab ${bottomTab === 'sample' ? 'active' : ''}`}
                  onClick={() => {
                    setConsoleCollapsed(false);
                    setBottomTab('sample');
                    setSelectedCaseIndex(0);
                  }}
                >
                  Sample Cases
                </button>
                <button
                  type="button"
                  className={`ide-tab ${bottomTab === 'hidden' ? 'active' : ''}`}
                  onClick={() => {
                    setConsoleCollapsed(false);
                    setBottomTab('hidden');
                    setSelectedCaseIndex(0);
                  }}
                >
                  Hidden Cases
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {runReport && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    Engine: {runReport.engine}
                  </span>
                )}
                <button
                  type="button"
                  className="ide-collapse-btn"
                  onClick={() => setConsoleCollapsed((v) => !v)}
                  title={consoleCollapsed ? 'Expand test cases' : 'Minimize test cases'}
                >
                  {consoleCollapsed ? '▴ Expand' : '▾ Minimize'}
                </button>
              </div>
            </div>

            {!consoleCollapsed && (
            <div className="ide-testcase-body" ref={consoleBodyRef}>
              {runReport && (
                <div
                  className={`ide-verdict-banner ${
                    runReport.status === 'Accepted' ? 'accepted' : 'error'
                  }`}
                >
                  <span>
                    {runReport.status} ({runReport.passedCount}/{runReport.totalCount} passed)
                  </span>
                  {runReport.runtimeLabel && <span>{runReport.runtimeLabel}</span>}
                </div>
              )}

              {runReport?.error && (
                <div className="ide-io-block" style={{ borderColor: 'rgba(239,68,68,0.45)', color: '#ef4444' }}>
                  {runReport.error}
                </div>
              )}

              <div className="ide-case-pills">
                {visibleCases.map((tc, idx) => {
                  const res = runReport?.results?.find((r) => r.id === tc.id);
                  const stateClass = res ? (res.passed ? 'passed' : 'failed') : '';
                  return (
                    <button
                      key={tc.id}
                      type="button"
                      className={`ide-case-pill ${safeCaseIdx === idx ? 'active' : ''} ${stateClass}`}
                      onClick={() => setSelectedCaseIndex(idx)}
                    >
                      {res ? (res.passed ? '✓' : '✕') : '•'} Case {idx + 1}
                    </button>
                  );
                })}
              </div>

              {activeCase && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                      Input
                    </div>
                    <div className="ide-io-block">{activeCase.inputDisplay}</div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                      Expected Output
                    </div>
                    <div className="ide-io-block">{activeCase.expectedDisplay}</div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                      Your Output
                    </div>
                    <div className="ide-io-block">
                      {activeResult
                        ? activeResult.actualDisplay
                        : runReport?.error
                        ? `${runReport.status} — see details above`
                        : 'Click Run or Submit to see output'}
                    </div>
                  </div>

                  {runReport?.stdout && (
                    <div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                        Console Output
                      </div>
                      <div className="ide-io-block">{runReport.stdout}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PracticeWorkspace;
