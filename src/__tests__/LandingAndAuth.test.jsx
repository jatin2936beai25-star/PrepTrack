import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';

const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

describe('Landing Page & Theme / Auth Flows', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('renders Landing page modules and toggles dark/light theme', () => {
    render(
      <MemoryRouter future={routerFuture}>
        <ThemeProvider>
          <Landing />
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Plan\. Prepare\./i)).toBeInTheDocument();
    expect(screen.getByText(/DSA Tracker/i)).toBeInTheDocument();
    expect(screen.getByText(/Coding Practice IDE/i)).toBeInTheDocument();

    const toggleBtn = screen.getByRole('button', { name: /switch to light mode/i });
    fireEvent.click(toggleBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  test('validates Login form inputs on empty submit and shows error on invalid credentials', () => {
    jest.useFakeTimers();

    render(
      <MemoryRouter future={routerFuture}>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    );

    const submitBtn = screen.getByRole('button', { name: /sign in|log in/i });
    fireEvent.click(submitBtn);
    expect(screen.getByText(/username is required/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'wronguser' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'wrongpass' } });
    fireEvent.click(submitBtn);

    act(() => {
      jest.advanceTimersByTime(500);
    });
    expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();

    jest.useRealTimers();
  });
});
