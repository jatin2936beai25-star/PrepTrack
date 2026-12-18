import {
  fetchLeetCodeStats,
  fetchCodeforcesStats,
  getCachedPlatformStats,
  savePlatformHandle,
  getSavedPlatformHandles,
} from '../utils/platformStats';

describe('platformStats REST API integration', () => {
  beforeEach(() => {
    localStorage.clear();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('saves and retrieves platform handles from localStorage', () => {
    savePlatformHandle('leetcode', 'neal_wu');
    savePlatformHandle('codeforces', 'tourist');

    expect(getSavedPlatformHandles()).toEqual({
      leetcode: 'neal_wu',
      codeforces: 'tourist',
    });
  });

  test('fetchLeetCodeStats aggregates profile, solved counts, and caches result', async () => {
    global.fetch.mockImplementation((url) => {
      if (url.endsWith('/neal_wu')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ username: 'neal_wu', name: 'Neal Wu', ranking: 1200, avatar: 'a.png' }),
        });
      }
      if (url.endsWith('/neal_wu/solved')) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              solvedProblem: 250,
              easySolved: 60,
              mediumSolved: 140,
              hardSolved: 50,
              totalSubmissionNum: [{ difficulty: 'All', submissions: 500 }],
              acSubmissionNum: [{ difficulty: 'All', submissions: 250 }],
            }),
        });
      }
      if (url.endsWith('/neal_wu/contest')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ contestRating: 2450.6, contestAttend: 18 }),
        });
      }
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            submission: [{ title: 'Two Sum', titleSlug: 'two-sum', lang: 'cpp', timestamp: 1700000000 }],
          }),
      });
    });

    const stats = await fetchLeetCodeStats('neal_wu');

    expect(stats.username).toBe('neal_wu');
    expect(stats.totalSolved).toBe(250);
    expect(stats.acceptanceRate).toBe('50.0%');
    expect(stats.contestRating).toBe(2451);
    expect(stats.recentSubmissions).toHaveLength(1);
    expect(getCachedPlatformStats('leetcode', 'neal_wu').totalSolved).toBe(250);
  });

  test('fetchCodeforcesStats parses rating, unique solved problems, and throws on invalid handle', async () => {
    global.fetch.mockImplementation((url) => {
      if (url.includes('user.info')) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              status: 'OK',
              result: [{ handle: 'tourist', firstName: 'Gennady', rating: 3408, maxRating: 3979, rank: 'legendary grandmaster' }],
            }),
        });
      }
      if (url.includes('user.status')) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              status: 'OK',
              result: [
                { id: 1, verdict: 'OK', programmingLanguage: 'C++20', problem: { contestId: 100, index: 'A', name: 'Sample', rating: 800 } },
                { id: 2, verdict: 'OK', programmingLanguage: 'C++20', problem: { contestId: 100, index: 'A', name: 'Sample', rating: 800 } },
              ],
            }),
        });
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ status: 'OK', result: [{ contestId: 100 }, { contestId: 101 }] }),
      });
    });

    const cf = await fetchCodeforcesStats('tourist');
    expect(cf.rating).toBe(3408);
    expect(cf.contestsCount).toBe(2);
    expect(cf.recentUniqueSolved).toBe(1);

    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: () => Promise.resolve({ status: 'FAILED', comment: 'handles: User not found' }),
    });
    await expect(fetchCodeforcesStats('nonexistent_handle_xyz')).rejects.toThrow(/not found/i);
  });
});
