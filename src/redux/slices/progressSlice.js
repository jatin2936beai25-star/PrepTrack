import { createSlice } from '@reduxjs/toolkit';
import { dsaCategories, aptitudeSections } from '../../data/sampleData';

const loadSavedDsa = () => {
  try {
    const saved = localStorage.getItem('pt_redux_dsa');
    if (!saved) return dsaCategories;
    const parsed = JSON.parse(saved);

    // Merge saved `done` flags into the rich dsaCategories definition
    return dsaCategories.map((cat) => {
      const savedCat = parsed.find((c) => c.id === cat.id);
      if (!savedCat) return cat;
      const mergedTopics = cat.topics.map((top) => {
        const savedTop = savedCat.topics?.find((t) => t.id === top.id);
        return savedTop ? { ...top, done: Boolean(savedTop.done) } : top;
      });
      const solved = mergedTopics.filter((t) => t.done).length;
      return {
        ...cat,
        topics: mergedTopics,
        staticSolved: solved,
        staticPct: Math.round((solved / mergedTopics.length) * 100),
      };
    });
  } catch {
    return dsaCategories;
  }
};

const loadSavedAptitude = () => {
  try {
    const saved = localStorage.getItem('pt_redux_aptitude');
    if (!saved) return aptitudeSections;
    const parsed = JSON.parse(saved);

    return aptitudeSections.map((sec) => {
      const savedSec = parsed.find((s) => s.id === sec.id);
      if (!savedSec) return sec;
      const mergedTopics = sec.topics.map((top) => {
        const savedTop = savedSec.topics?.find((t) => t.id === top.id);
        return savedTop ? { ...top, done: Boolean(savedTop.done) } : top;
      });
      const solved = mergedTopics.filter((t) => t.done).length;
      return {
        ...sec,
        topics: mergedTopics,
        staticSolved: solved,
        staticPct: Math.round((solved / mergedTopics.length) * 100),
      };
    });
  } catch {
    return aptitudeSections;
  }
};

const loadSavedPractice = () => {
  try {
    const saved = localStorage.getItem('pt_redux_practice');
    if (!saved) return { solvedIds: [], submissions: {} };
    const parsed = JSON.parse(saved);
    return {
      solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
      submissions: parsed.submissions && typeof parsed.submissions === 'object' ? parsed.submissions : {},
    };
  } catch {
    return { solvedIds: [], submissions: {} };
  }
};

const initialPractice = loadSavedPractice();

const progressSlice = createSlice({
  name: 'progress',
  initialState: {
    dsaCategories: loadSavedDsa(),
    aptitudeSections: loadSavedAptitude(),
    practiceSolvedIds: initialPractice.solvedIds,
    practiceSubmissions: initialPractice.submissions,
  },
  reducers: {
    toggleDsaTopic: (state, action) => {
      const { categoryId, topicId } = action.payload;
      const category = state.dsaCategories.find((c) => c.id === categoryId);
      if (category) {
        const topic = category.topics.find((t) => t.id === topicId);
        if (topic) {
          topic.done = !topic.done;
          const solved = category.topics.filter((t) => t.done).length;
          category.staticSolved = solved;
          category.staticPct = Math.round((solved / category.topics.length) * 100);

          try {
            localStorage.setItem('pt_redux_dsa', JSON.stringify(state.dsaCategories));
          } catch (e) {
            console.error(e);
          }
        }
      }
    },
    toggleAptitudeTopic: (state, action) => {
      const { sectionId, topicId } = action.payload;
      const section = state.aptitudeSections.find((s) => s.id === sectionId);
      if (section) {
        const topic = section.topics.find((t) => t.id === topicId);
        if (topic) {
          topic.done = !topic.done;
          const solved = section.topics.filter((t) => t.done).length;
          section.staticSolved = solved;
          section.staticPct = Math.round((solved / section.topics.length) * 100);

          try {
            localStorage.setItem('pt_redux_aptitude', JSON.stringify(state.aptitudeSections));
          } catch (e) {
            console.error(e);
          }
        }
      }
    },
    recordPracticeSubmission: (state, action) => {
      const { problemId, dsaTopicId, submission } = action.payload;
      const existing = state.practiceSubmissions[problemId] || [];
      state.practiceSubmissions[problemId] = [submission, ...existing].slice(0, 15);

      if (submission.status === 'Accepted') {
        if (!state.practiceSolvedIds.includes(problemId)) {
          state.practiceSolvedIds.push(problemId);
        }
        if (dsaTopicId) {
          for (const cat of state.dsaCategories) {
            const topic = cat.topics.find((t) => t.id === dsaTopicId);
            if (topic && !topic.done) {
              topic.done = true;
              const solved = cat.topics.filter((t) => t.done).length;
              cat.staticSolved = solved;
              cat.staticPct = Math.round((solved / cat.topics.length) * 100);
              try {
                localStorage.setItem('pt_redux_dsa', JSON.stringify(state.dsaCategories));
              } catch (e) {
                console.error(e);
              }
              break;
            }
          }
        }
      }

      try {
        localStorage.setItem(
          'pt_redux_practice',
          JSON.stringify({
            solvedIds: state.practiceSolvedIds,
            submissions: state.practiceSubmissions,
          })
        );
      } catch (e) {
        console.error(e);
      }
    },
    resetProgress: (state) => {
      state.dsaCategories = dsaCategories;
      state.aptitudeSections = aptitudeSections;
      state.practiceSolvedIds = [];
      state.practiceSubmissions = {};
      localStorage.removeItem('pt_redux_dsa');
      localStorage.removeItem('pt_redux_aptitude');
      localStorage.removeItem('pt_redux_practice');
    },
  },
});

export const {
  toggleDsaTopic,
  toggleAptitudeTopic,
  recordPracticeSubmission,
  resetProgress,
} = progressSlice.actions;

// Selectors
export const selectDsaCategories = (state) => state.progress.dsaCategories;
export const selectAptitudeSections = (state) => state.progress.aptitudeSections;
export const selectPracticeSolvedIds = (state) => state.progress.practiceSolvedIds;
export const selectPracticeSubmissions = (state) => state.progress.practiceSubmissions;

export const selectDsaSummary = (state) => {
  const categories = state.progress.dsaCategories;
  const allTopics = categories.flatMap((c) => c.topics);
  const total = allTopics.length;
  const solved = allTopics.filter((t) => t.done).length;
  const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;

  // Breakdown by difficulty
  const basic = allTopics.filter((t) => t.difficulty === 'Basic');
  const core = allTopics.filter((t) => t.difficulty === 'Core');
  const pro = allTopics.filter((t) => t.difficulty === 'Pro');

  const basicSolved = basic.filter((t) => t.done).length;
  const coreSolved = core.filter((t) => t.done).length;
  const proSolved = pro.filter((t) => t.done).length;

  return {
    total,
    solved,
    percentage,
    basic: { total: basic.length, solved: basicSolved },
    core: { total: core.length, solved: coreSolved },
    pro: { total: pro.length, solved: proSolved },
  };
};

export const selectAptitudeSummary = (state) => {
  const sections = state.progress.aptitudeSections;
  const allTopics = sections.flatMap((s) => s.topics);
  const total = allTopics.length;
  const solved = allTopics.filter((t) => t.done).length;
  const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;
  return { total, solved, percentage };
};

export const selectOverallStats = (state) => {
  const dsa = selectDsaSummary(state);
  const apt = selectAptitudeSummary(state);
  const total = dsa.total + apt.total;
  const solved = dsa.solved + apt.solved;
  const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;
  return { dsa, apt, total, solved, percentage };
};

export default progressSlice.reducer;
