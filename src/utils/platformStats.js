const LEETCODE_API_BASE =
  (import.meta.env.VITE_LEETCODE_API_URL || 'https://alfa-leetcode-api.onrender.com').replace(/\/$/, '');

const HANDLES_STORAGE_KEY = 'pt_platform_handles';
const CACHE_PREFIX = 'pt_platform_cache_';

export function getSavedPlatformHandles() {
  try {
    const raw = localStorage.getItem(HANDLES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function savePlatformHandle(platformId, handle) {
  try {
    const current = getSavedPlatformHandles();
    const updated = { ...current, [platformId]: handle.trim() };
    localStorage.setItem(HANDLES_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return {};
  }
}

export function getCachedPlatformStats(platformId, handle) {
  if (!handle) return null;
  try {
    const raw = localStorage.getItem(`${CACHE_PREFIX}${platformId}_${handle.toLowerCase()}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setCachedPlatformStats(platformId, handle, payload) {
  try {
    localStorage.setItem(
      `${CACHE_PREFIX}${platformId}_${handle.toLowerCase()}`,
      JSON.stringify(payload)
    );
  } catch {
    // ignore storage quota errors
  }
}

async function fetchJsonWithTimeout(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const msg = data?.message || data?.error || `HTTP ${res.status}`;
      throw new Error(msg);
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetches LeetCode user profile, solved breakdown, contest summary, and recent AC submissions.
 */
export async function fetchLeetCodeStats(rawUsername) {
  const username = rawUsername.trim();
  if (!username) throw new Error('Please enter a LeetCode username.');

  const encoded = encodeURIComponent(username);
  const [profileRes, solvedRes, contestRes, acRes] = await Promise.allSettled([
    fetchJsonWithTimeout(`${LEETCODE_API_BASE}/${encoded}`),
    fetchJsonWithTimeout(`${LEETCODE_API_BASE}/${encoded}/solved`),
    fetchJsonWithTimeout(`${LEETCODE_API_BASE}/${encoded}/contest`),
    fetchJsonWithTimeout(`${LEETCODE_API_BASE}/${encoded}/acSubmission?limit=8`),
  ]);

  const profile = profileRes.status === 'fulfilled' ? profileRes.value : null;
  const solved = solvedRes.status === 'fulfilled' ? solvedRes.value : null;

  if (!solved || solved.errors || (profile && profile.errors) || typeof solved.solvedProblem !== 'number') {
    throw new Error('Not found');
  }

  const contest = contestRes.status === 'fulfilled' ? contestRes.value : null;
  const acData = acRes.status === 'fulfilled' ? acRes.value : null;

  const totalSubmissionsArr = Array.isArray(solved.totalSubmissionNum) ? solved.totalSubmissionNum : [];
  const acSubmissionsArr = Array.isArray(solved.acSubmissionNum) ? solved.acSubmissionNum : [];
  const allTotal = totalSubmissionsArr.find((x) => x.difficulty === 'All')?.submissions || 0;
  const allAc = acSubmissionsArr.find((x) => x.difficulty === 'All')?.submissions || 0;
  const acceptanceRate = allTotal > 0 ? `${((allAc / allTotal) * 100).toFixed(1)}%` : '—';

  const result = {
    platform: 'leetcode',
    username: profile?.username || username,
    name: profile?.name || username,
    avatar: profile?.avatar || '',
    ranking: profile?.ranking || null,
    reputation: profile?.reputation ?? 0,
    totalSolved: solved.solvedProblem || 0,
    easySolved: solved.easySolved || 0,
    mediumSolved: solved.mediumSolved || 0,
    hardSolved: solved.hardSolved || 0,
    acceptanceRate,
    contestRating: contest?.contestRating ? Math.round(contest.contestRating) : null,
    contestAttended: contest?.contestAttend ?? 0,
    recentSubmissions: Array.isArray(acData?.submission)
      ? acData.submission.slice(0, 8).map((s) => ({
          title: s.title,
          titleSlug: s.titleSlug,
          lang: s.lang || 'Code',
          timestamp: s.timestamp
            ? new Date(Number(s.timestamp) * 1000).toLocaleDateString()
            : '',
        }))
      : [],
    syncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  setCachedPlatformStats('leetcode', username, result);
  return result;
}

/**
 * Fetches Codeforces profile, contest ratings, and recent submissions via the official CORS API.
 */
export async function fetchCodeforcesStats(rawHandle) {
  const handle = rawHandle.trim();
  if (!handle) throw new Error('Please enter a Codeforces handle.');

  const encoded = encodeURIComponent(handle);
  const [infoRes, statusRes, ratingRes] = await Promise.allSettled([
    fetchJsonWithTimeout(`https://codeforces.com/api/user.info?handles=${encoded}`),
    fetchJsonWithTimeout(`https://codeforces.com/api/user.status?handle=${encoded}&from=1&count=250`),
    fetchJsonWithTimeout(`https://codeforces.com/api/user.rating?handle=${encoded}`),
  ]);

  if (infoRes.status !== 'fulfilled' || infoRes.value?.status !== 'OK' || !infoRes.value?.result?.length) {
    throw new Error('Not found');
  }

  const user = infoRes.value.result[0];
  const submissions =
    statusRes.status === 'fulfilled' && statusRes.value?.status === 'OK'
      ? statusRes.value.result
      : [];
  const ratings =
    ratingRes.status === 'fulfilled' && ratingRes.value?.status === 'OK'
      ? ratingRes.value.result
      : [];

  const uniqueSolvedSet = new Set();
  for (const sub of submissions) {
    if (sub.verdict === 'OK' && sub.problem) {
      uniqueSolvedSet.add(`${sub.problem.contestId || 'gym'}-${sub.problem.index}-${sub.problem.name}`);
    }
  }

  const result = {
    platform: 'codeforces',
    handle: user.handle,
    fullName: [user.firstName, user.lastName].filter(Boolean).join(' ') || user.handle,
    avatar: user.titlePhoto || user.avatar || '',
    rank: user.rank || 'unrated',
    maxRank: user.maxRank || 'unrated',
    rating: user.rating ?? 'Unrated',
    maxRating: user.maxRating ?? 'Unrated',
    contribution: user.contribution ?? 0,
    contestsCount: ratings.length,
    recentUniqueSolved: uniqueSolvedSet.size,
    sampledSubmissionsCount: submissions.length,
    recentSubmissions: submissions.slice(0, 10).map((s) => ({
      id: s.id,
      contestId: s.problem?.contestId,
      index: s.problem?.index,
      name: s.problem?.name || 'Problem',
      problemRating: s.problem?.rating || '—',
      verdict: s.verdict || 'UNKNOWN',
      lang: s.programmingLanguage || '',
      time: s.creationTimeSeconds
        ? new Date(s.creationTimeSeconds * 1000).toLocaleDateString()
        : '',
    })),
    syncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  setCachedPlatformStats('codeforces', handle, result);
  return result;
}
