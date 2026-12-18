import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import progressReducer from '../redux/slices/progressSlice';
import { ThemeProvider } from '../context/ThemeContext';
import PracticeList from '../pages/practice/PracticeList';
import PracticeWorkspace from '../pages/practice/PracticeWorkspace';
import * as codeRunner from '../utils/codeRunner';

jest.mock('@monaco-editor/react', () => {
  return function MockMonacoEditor({ value, onChange }) {
    return (
      <textarea
        data-testid="mock-monaco-editor"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  };
});

function renderWithStore(ui, initialEntries = ['/practice']) {
  const store = configureStore({
    reducer: { progress: progressReducer },
  });

  return {
    store,
    ...render(
      <Provider store={store}>
        <ThemeProvider>
          <MemoryRouter
            initialEntries={initialEntries}
            future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
          >
            {ui}
          </MemoryRouter>
        </ThemeProvider>
      </Provider>
    ),
  };
}

describe('Practice Coding Platform (List & IDE Workspace)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('PracticeList filters hardcoded problems by search term and difficulty', () => {
    renderWithStore(<PracticeList />);

    expect(screen.getByText(/1\. Two Sum/i)).toBeInTheDocument();
    expect(screen.getByText(/53\. Maximum Subarray/i)).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/search by title/i);
    fireEvent.change(searchInput, { target: { value: 'Binary' } });
    expect(screen.getByText(/704\. Binary Search/i)).toBeInTheDocument();
    expect(screen.queryByText(/1\. Two Sum/i)).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Core' }));
    expect(screen.getByText(/53\. Maximum Subarray/i)).toBeInTheDocument();
    expect(screen.queryByText(/1\. Two Sum/i)).not.toBeInTheDocument();
  });

  test('PracticeWorkspace executes code, shows verdict, and navigates between problems', async () => {
    jest.spyOn(codeRunner, 'executePracticeCode').mockResolvedValue({
      status: 'Accepted',
      passedCount: 4,
      totalCount: 4,
      runtimeLabel: '1.5 ms',
      stdout: '',
      results: [
        { id: 1, inputDisplay: 'nums = [2,7,11,15], target = 9', expectedDisplay: '[0, 1]', actualDisplay: '[0,1]', passed: true, isHidden: false },
      ],
      engine: 'Browser Sandbox (Web Worker)',
    });

    const { store } = renderWithStore(
      <Routes>
        <Route path="/practice/:problemId" element={<PracticeWorkspace />} />
      </Routes>,
      ['/practice/two-sum']
    );

    expect(screen.getByRole('heading', { name: /1\. Two Sum/i })).toBeInTheDocument();
    expect(screen.getByTestId('mock-monaco-editor')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /✓ Submit/i }));

    await waitFor(() => {
      expect(screen.getByText(/Accepted \(4\/4 passed\)/i)).toBeInTheDocument();
    });

    expect(store.getState().progress.practiceSolvedIds).toContain('two-sum');

    // Navigate using Next button below the question
    fireEvent.click(screen.getByRole('button', { name: /Next →/i }));
    expect(screen.getByRole('heading', { name: /20\. Valid Parentheses/i })).toBeInTheDocument();
  });
});
