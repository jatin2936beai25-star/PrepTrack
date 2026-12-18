import { configureStore } from '@reduxjs/toolkit';
import progressReducer, {
  toggleDsaTopic,
  toggleAptitudeTopic,
  recordPracticeSubmission,
  resetProgress,
  selectDsaSummary,
  selectAptitudeSummary,
  selectPracticeSolvedIds,
  selectPracticeSubmissions,
} from '../redux/slices/progressSlice';

function createTestStore() {
  return configureStore({
    reducer: { progress: progressReducer },
  });
}

describe('progressSlice Redux store', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('toggles a DSA topic and persists completion summary', () => {
    const store = createTestStore();
    const before = selectDsaSummary(store.getState());

    store.dispatch(toggleDsaTopic({ categoryId: 'arrays', topicId: 'a2' }));
    const after = selectDsaSummary(store.getState());

    expect(after.solved).toBe(before.solved + 1);
    expect(localStorage.getItem('pt_redux_dsa')).toBeTruthy();
  });

  test('toggles an Aptitude topic and updates aptitude summary', () => {
    const store = createTestStore();
    const before = selectAptitudeSummary(store.getState());

    const firstSection = store.getState().progress.aptitudeSections[0];
    const targetTopic = firstSection.topics.find((t) => !t.done) || firstSection.topics[0];

    store.dispatch(toggleAptitudeTopic({ sectionId: firstSection.id, topicId: targetTopic.id }));
    const after = selectAptitudeSummary(store.getState());

    expect(after.solved).toBe(targetTopic.done ? before.solved - 1 : before.solved + 1);
  });

  test('records Accepted practice submission and syncs linked DSA topic', () => {
    const store = createTestStore();

    store.dispatch(
      recordPracticeSubmission({
        problemId: 'buy-sell-stock',
        dsaTopicId: 'a2',
        submission: {
          id: 101,
          status: 'Accepted',
          language: 'javascript',
          passedCount: 4,
          totalCount: 4,
          runtimeLabel: '1.2 ms',
          timestamp: '10:00 AM',
        },
      })
    );

    const state = store.getState();
    expect(selectPracticeSolvedIds(state)).toContain('buy-sell-stock');
    expect(selectPracticeSubmissions(state)['buy-sell-stock']).toHaveLength(1);

    const arraysCat = state.progress.dsaCategories.find((c) => c.id === 'arrays');
    const a2Topic = arraysCat.topics.find((t) => t.id === 'a2');
    expect(a2Topic.done).toBe(true);
  });

  test('resetProgress clears practice solved IDs and localStorage keys', () => {
    const store = createTestStore();
    store.dispatch(
      recordPracticeSubmission({
        problemId: 'two-sum',
        dsaTopicId: 'a1',
        submission: { id: 1, status: 'Accepted', language: 'python', passedCount: 4, totalCount: 4 },
      })
    );

    store.dispatch(resetProgress());
    const state = store.getState();

    expect(selectPracticeSolvedIds(state)).toEqual([]);
    expect(selectPracticeSubmissions(state)).toEqual({});
    expect(localStorage.getItem('pt_redux_practice')).toBeNull();
  });
});
