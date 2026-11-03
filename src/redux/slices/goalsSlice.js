import { createSlice } from '@reduxjs/toolkit';

const initialGoals = [
  { id: 'g1', label: 'Solve 2 DSA questions on LeetCode', category: 'DSA', priority: 'High', done: false, createdAt: '2026-10-28' },
  { id: 'g2', label: 'Read one System Design chapter', category: 'Core CS', priority: 'Medium', done: true, createdAt: '2026-10-28' },
  { id: 'g3', label: 'Practice 10 aptitude questions', category: 'Aptitude', priority: 'Medium', done: false, createdAt: '2026-10-28' },
  { id: 'g4', label: 'Revise Database normalization rules', category: 'Core CS', priority: 'Low', done: false, createdAt: '2026-10-28' },
];

const loadSavedGoals = () => {
  try {
    const saved = localStorage.getItem('pt_redux_goals');
    return saved ? JSON.parse(saved) : initialGoals;
  } catch {
    return initialGoals;
  }
};

const goalsSlice = createSlice({
  name: 'goals',
  initialState: {
    items: loadSavedGoals(),
    filter: 'all', // 'all' | 'pending' | 'completed'
  },
  reducers: {
    addGoal: (state, action) => {
      const { label, category = 'DSA', priority = 'Medium' } = action.payload;
      const newGoal = {
        id: `goal-${Date.now()}`,
        label: label.trim(),
        category,
        priority,
        done: false,
        createdAt: new Date().toISOString().split('T')[0],
      };
      state.items.unshift(newGoal);
      try {
        localStorage.setItem('pt_redux_goals', JSON.stringify(state.items));
      } catch (err) {
        console.error(err);
      }
    },
    toggleGoal: (state, action) => {
      const goal = state.items.find((g) => g.id === action.payload);
      if (goal) {
        goal.done = !goal.done;
        try {
          localStorage.setItem('pt_redux_goals', JSON.stringify(state.items));
        } catch (err) {
          console.error(err);
        }
      }
    },
    deleteGoal: (state, action) => {
      state.items = state.items.filter((g) => g.id !== action.payload);
      try {
        localStorage.setItem('pt_redux_goals', JSON.stringify(state.items));
      } catch (err) {
        console.error(err);
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addGoal, toggleGoal, deleteGoal, setFilter } = goalsSlice.actions;

// Selectors
export const selectAllGoals = (state) => state.goals.items;
export const selectGoalFilter = (state) => state.goals.filter;

export const selectFilteredGoals = (state) => {
  const { items, filter } = state.goals;
  if (filter === 'completed') return items.filter((g) => g.done);
  if (filter === 'pending') return items.filter((g) => !g.done);
  return items;
};

export const selectGoalsStats = (state) => {
  const items = state.goals.items;
  const total = items.length;
  const completed = items.filter((g) => g.done).length;
  const pending = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { total, completed, pending, percentage };
};

export default goalsSlice.reducer;

