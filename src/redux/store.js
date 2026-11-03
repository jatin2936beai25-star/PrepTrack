import { configureStore } from '@reduxjs/toolkit';
import goalsReducer from './slices/goalsSlice';
import progressReducer from './slices/progressSlice';

export const store = configureStore({
  reducer: {
    goals: goalsReducer,
    progress: progressReducer,
  },
});

export default store;

