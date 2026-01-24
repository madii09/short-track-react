import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from '../components/ErrorBoundary';

const ThrowError = () => {
  throw new Error('Test error');
};

describe('ErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <div>Normal content</div>
      </ErrorBoundary>
    );

    expect(screen.getByText('Normal content')).toBeInTheDocument();
  });

  it('renders fallback UI when a child throws an error', () => {
    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    );

    expect(screen.getByText('Something went wrong.')).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /reload app/i })
    ).toBeInTheDocument();
  });
  it('throwError method throws an error', () => {
    const boundary = new ErrorBoundary({ children: <div /> });
    expect(() => boundary.throwError()).toThrow('Manually triggered error!');
  });
  it('getDerivedStateFromError returns correct state', () => {
    const state: { hasError: boolean } =
      ErrorBoundary.getDerivedStateFromError();
    expect(state).toEqual({ hasError: true });
  });
});
