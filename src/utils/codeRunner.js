import { SUPPORTED_LANGUAGES } from '../data/practiceProblems';

const CUSTOM_PISTON_ENDPOINT = import.meta.env.VITE_PISTON_API_URL || '';
const CODAPI_ENDPOINT =
  import.meta.env.VITE_CODAPI_URL || 'https://api.codapi.org/v1/exec';

const CODAPI_SANDBOX_MAP = {
  python: 'python',
  cpp: 'cpp',
  java: 'java',
  javascript: 'javascript',
};

/**
 * Safely normalizes values for comparison (supports order-insensitive array matching when needed).
 */
function isEqualResult(actual, expected, normalizeOrder = false) {
  if (normalizeOrder && Array.isArray(actual) && Array.isArray(expected)) {
    const a = [...actual].sort((x, y) => x - y);
    const b = [...expected].sort((x, y) => x - y);
    return JSON.stringify(a) === JSON.stringify(b);
  }
  return JSON.stringify(actual) === JSON.stringify(expected);
}

/**
 * Wraps user code with the problem's test harness for the target language.
 */
function buildWrappedSource(problem, languageId, userCode, cases) {
  if (languageId === 'python' && problem.buildPythonHarness) {
    return problem.buildPythonHarness(userCode, cases);
  }
  if (languageId === 'cpp' && problem.buildCppHarness) {
    return problem.buildCppHarness(userCode, cases);
  }
  if (languageId === 'java' && problem.buildJavaHarness) {
    return problem.buildJavaHarness(userCode, cases);
  }
  if (languageId === 'javascript') {
    return `${userCode}
const __cases = ${JSON.stringify(cases.map((c) => ({ id: c.id, args: c.args, expected: c.expected })))};
for (const c of __cases) {
  const res = ${problem.jsEntry}(...c.args);
  const ok = ${problem.normalizeOrder ? 'Array.isArray(res) && JSON.stringify([...res].sort((a,b)=>a-b)) === JSON.stringify([...c.expected].sort((a,b)=>a-b))' : 'JSON.stringify(res) === JSON.stringify(c.expected)'};
  console.log('__PT_RES__:' + c.id + ':' + (ok ? 1 : 0) + ':' + JSON.stringify(res));
}`;
  }
  return userCode;
}

/**
 * Parses structured __PT_RES__:<id>:<0|1>:<actual> stdout lines into UI test case results.
 */
function evaluateHarnessOutput({ stdout = '', stderr = '', cases, engine, durationMs }) {
  const rawLines = stdout.split(/\r?\n/);
  const userLogs = [];
  const parsedMap = new Map();

  for (const line of rawLines) {
    const markerIdx = line.indexOf('__PT_RES__:');
    if (markerIdx !== -1) {
      const prefix = line.slice(0, markerIdx).trim();
      if (prefix) userLogs.push(prefix);

      const rest = line.slice(markerIdx + '__PT_RES__:'.length);
      const firstColon = rest.indexOf(':');
      const secondColon = rest.indexOf(':', firstColon + 1);
      if (firstColon !== -1 && secondColon !== -1) {
        const id = Number(rest.slice(0, firstColon));
        const ok = rest.slice(firstColon + 1, secondColon) === '1';
        const actual = rest.slice(secondColon + 1);
        parsedMap.set(id, { ok, actual });
      }
    } else if (line.trim() !== '') {
      userLogs.push(line);
    }
  }

  const evaluated = cases.map((c) => {
    const res = parsedMap.get(c.id);
    return {
      id: c.id,
      inputDisplay: c.inputDisplay,
      expectedDisplay: c.expectedDisplay,
      actualDisplay: res ? res.actual : stderr || 'No output',
      passed: Boolean(res?.ok),
      isHidden: c.isHidden,
    };
  });

  const passedCount = evaluated.filter((r) => r.passed).length;

  return {
    status: passedCount === cases.length ? 'Accepted' : 'Wrong Answer',
    passedCount,
    totalCount: cases.length,
    runtimeLabel: typeof durationMs === 'number' ? `${durationMs} ms` : undefined,
    stdout: userLogs.join('\n'),
    stderr,
    results: evaluated,
    engine,
  };
}

/**
 * Runs JavaScript user code inside an isolated Web Worker with a timeout guard.
 */
function runJavaScriptInWorker(problem, userCode, cases, timeoutMs = 2500) {
  return new Promise((resolve) => {
    const workerSource = `
      self.onmessage = function(e) {
        const { userCode, entryName, cases } = e.data;
        const logs = [];
        const originalLog = console.log;
        console.log = (...args) => {
          logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
        };

        try {
          const fnFactory = new Function(userCode + '\\n; return typeof ' + entryName + ' === "function" ? ' + entryName + ' : null;');
          const userFn = fnFactory();
          if (typeof userFn !== 'function') {
            self.postMessage({ compileError: 'Function "' + entryName + '" was not found. Please keep the starter function signature.' });
            return;
          }

          const results = cases.map((c) => {
            try {
              const clonedArgs = JSON.parse(JSON.stringify(c.args));
              const t0 = performance.now();
              const actual = userFn(...clonedArgs);
              const runtimeMs = Math.max(0.1, Number((performance.now() - t0).toFixed(2)));
              return { id: c.id, actual, runtimeMs, error: null };
            } catch (err) {
              return { id: c.id, actual: undefined, runtimeMs: 0, error: err && err.message ? err.message : String(err) };
            }
          });

          self.postMessage({ results, stdout: logs.join('\\n') });
        } catch (err) {
          self.postMessage({ compileError: err && err.message ? err.message : String(err) });
        } finally {
          console.log = originalLog;
        }
      };
    `;

    const blob = new Blob([workerSource], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);

    const timer = setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
      resolve({
        status: 'Time Limit Exceeded',
        passedCount: 0,
        totalCount: cases.length,
        results: cases.map((c) => ({
          id: c.id,
          inputDisplay: c.inputDisplay,
          expectedDisplay: c.expectedDisplay,
          actualDisplay: 'Time Limit Exceeded (> 2.5s)',
          passed: false,
          isHidden: c.isHidden,
        })),
        error: 'Execution timed out after 2500ms (check for infinite loops).',
        engine: 'Browser Sandbox (Web Worker)',
      });
    }, timeoutMs);

    worker.onmessage = (event) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);

      const data = event.data;
      if (data.compileError) {
        resolve({
          status: 'Runtime / Syntax Error',
          passedCount: 0,
          totalCount: cases.length,
          results: [],
          error: data.compileError,
          engine: 'Browser Sandbox (Web Worker)',
        });
        return;
      }

      const evaluated = cases.map((c) => {
        const match = data.results.find((r) => r.id === c.id);
        if (!match || match.error) {
          return {
            id: c.id,
            inputDisplay: c.inputDisplay,
            expectedDisplay: c.expectedDisplay,
            actualDisplay: match?.error || 'Runtime Error',
            passed: false,
            runtimeMs: match?.runtimeMs || 0,
            isHidden: c.isHidden,
          };
        }

        const passed = isEqualResult(match.actual, c.expected, Boolean(problem.normalizeOrder));
        return {
          id: c.id,
          inputDisplay: c.inputDisplay,
          expectedDisplay: c.expectedDisplay,
          actualDisplay: match.actual === undefined ? 'undefined' : JSON.stringify(match.actual),
          passed,
          runtimeMs: match.runtimeMs,
          isHidden: c.isHidden,
        };
      });

      const passedCount = evaluated.filter((r) => r.passed).length;
      const totalRuntime = evaluated.reduce((acc, r) => acc + (r.runtimeMs || 0), 0).toFixed(1);

      resolve({
        status: passedCount === cases.length ? 'Accepted' : 'Wrong Answer',
        passedCount,
        totalCount: cases.length,
        runtimeLabel: `${totalRuntime} ms`,
        stdout: data.stdout || '',
        results: evaluated,
        engine: 'Browser Sandbox (Web Worker)',
      });
    };

    worker.onerror = (err) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
      resolve({
        status: 'Syntax Error',
        passedCount: 0,
        totalCount: cases.length,
        results: [],
        error: err.message || 'Syntax error in JavaScript code.',
        engine: 'Browser Sandbox (Web Worker)',
      });
    };

    worker.postMessage({
      userCode,
      entryName: problem.jsEntry,
      cases: cases.map((c) => ({ id: c.id, args: c.args })),
    });
  });
}

/**
 * Executes Python, C++, or Java code via Codapi (keyless cloud sandbox with CORS).
 */
async function executeWithCodapi(problem, languageId, userCode, cases) {
  const sandbox = CODAPI_SANDBOX_MAP[languageId];
  if (!sandbox) {
    throw new Error(`Unsupported Codapi language: ${languageId}`);
  }

  const wrappedSource = buildWrappedSource(problem, languageId, userCode, cases);

  const response = await fetch(CODAPI_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sandbox,
      command: 'run',
      files: { '': wrappedSource },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(
      `Codapi returned HTTP ${response.status}: ${errText || response.statusText}`
    );
  }

  const data = await response.json();

  if (!data.ok && !data.stdout?.includes('__PT_RES__:')) {
    return {
      status: 'Compilation / Runtime Error',
      passedCount: 0,
      totalCount: cases.length,
      results: [],
      error: data.stderr || data.stdout || 'Execution failed.',
      engine: 'Codapi Cloud Sandbox',
    };
  }

  return evaluateHarnessOutput({
    stdout: data.stdout || '',
    stderr: data.stderr || '',
    cases,
    engine: 'Codapi Cloud Sandbox',
    durationMs: data.duration,
  });
}

/**
 * Executes code via a configured Piston v2 API instance (VITE_PISTON_API_URL).
 */
async function executeWithPiston(problem, languageId, userCode, cases) {
  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.id === languageId);
  if (!langMeta) {
    throw new Error(`Unsupported language: ${languageId}`);
  }

  const wrappedSource = buildWrappedSource(problem, languageId, userCode, cases);
  const fileName =
    languageId === 'java'
      ? 'Main.java'
      : languageId === 'cpp'
      ? 'main.cpp'
      : languageId === 'python'
      ? 'main.py'
      : 'index.js';

  const response = await fetch(CUSTOM_PISTON_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      language: langMeta.pistonLang,
      version: langMeta.pistonVersion,
      files: [{ name: fileName, content: wrappedSource }],
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(
      `Piston API returned HTTP ${response.status}: ${errText || response.statusText}`
    );
  }

  const data = await response.json();

  if (data.compile && data.compile.code !== 0) {
    return {
      status: 'Compilation Error',
      passedCount: 0,
      totalCount: cases.length,
      results: [],
      error: data.compile.stderr || data.compile.output || 'Compilation failed.',
      engine: 'Piston API',
    };
  }

  const run = data.run || {};
  if (run.code !== 0 && !run.stdout) {
    return {
      status: 'Runtime Error',
      passedCount: 0,
      totalCount: cases.length,
      results: [],
      error: run.stderr || run.output || 'Program exited with non-zero status.',
      engine: 'Piston API',
    };
  }

  return evaluateHarnessOutput({
    stdout: run.stdout || '',
    stderr: run.stderr || '',
    cases,
    engine: 'Piston API',
  });
}

/**
 * Main entry point used by the Practice Workspace for both "Run" (sample) and "Submit" (all cases).
 */
export async function executePracticeCode({ problem, language, code, mode = 'run' }) {
  const cases =
    mode === 'submit'
      ? problem.testCases
      : problem.testCases.filter((tc) => !tc.isHidden);

  if (language === 'javascript' && !CUSTOM_PISTON_ENDPOINT) {
    return runJavaScriptInWorker(problem, code, cases);
  }

  if (CUSTOM_PISTON_ENDPOINT) {
    try {
      return await executeWithPiston(problem, language, code, cases);
    } catch (pistonErr) {
      if (language === 'javascript') {
        return runJavaScriptInWorker(problem, code, cases);
      }
      // Fall back to Codapi if custom Piston endpoint is unreachable
      try {
        return await executeWithCodapi(problem, language, code, cases);
      } catch {
        return {
          status: 'Execution Unavailable',
          passedCount: 0,
          totalCount: cases.length,
          results: [],
          error: pistonErr.message,
          engine: 'Piston API',
        };
      }
    }
  }

  try {
    return await executeWithCodapi(problem, language, code, cases);
  } catch (err) {
    return {
      status: 'Execution Unavailable',
      passedCount: 0,
      totalCount: cases.length,
      results: [],
      error: `${err.message} You can switch to JavaScript for instant offline execution.`,
      engine: 'Codapi Cloud Sandbox',
    };
  }
}
