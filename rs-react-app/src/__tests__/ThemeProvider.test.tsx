import { act, render, renderHook } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ThemeContext } from '../context/ThemeContext';
import { ThemeProvider } from '../context/ThemeProvider';
import { THEME_KEY } from '../utils/theme.constants';
import { useTheme } from '../context/useTheme';

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = '';
  });

  it('provides default theme from localStorage or "dark"', () => {
    localStorage.setItem(THEME_KEY, 'light');

    render(
      <ThemeProvider>
        <ThemeContext.Consumer>
          {(value) => {
            expect(value?.theme).toBe('light');
            return null;
          }}
        </ThemeContext.Consumer>
      </ThemeProvider>
    );

    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('falls back to dark theme if localStorage is empty', () => {
    render(
      <ThemeProvider>
        <ThemeContext.Consumer>
          {(value) => {
            expect(value?.theme).toBe('dark');
            return null;
          }}
        </ThemeContext.Consumer>
      </ThemeProvider>
    );

    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('toggleTheme switches theme and updates localStorage', () => {
    let toggleFunc: (() => void) | undefined;

    render(
      <ThemeProvider>
        <ThemeContext.Consumer>
          {(value) => {
            toggleFunc = value?.toggleTheme;
            expect(value?.theme).toBeDefined();
            return null;
          }}
        </ThemeContext.Consumer>
      </ThemeProvider>
    );

    expect(localStorage.getItem(THEME_KEY)).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');

    act(() => toggleFunc?.());
    expect(localStorage.getItem(THEME_KEY)).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');

    act(() => toggleFunc?.());
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
  it('useTheme returns context value and toggles theme', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider,
    });

    expect(result.current.theme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');

    act(() => result.current.toggleTheme());
    expect(result.current.theme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(THEME_KEY)).toBe('light');

    act(() => result.current.toggleTheme());
    expect(result.current.theme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');
  });

  it('throws error if useTheme is used outside ThemeProvider', () => {
    const consoleErrorMock = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    expect(() => renderHook(() => useTheme())).toThrow(
      'useTheme must be used within ThemeProvider'
    );

    consoleErrorMock.mockRestore();
  });
});
