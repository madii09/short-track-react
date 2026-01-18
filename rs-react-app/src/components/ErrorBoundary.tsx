import React, { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

type State = { hasError: boolean };
type Props = { children: ReactNode };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, info);
  }

  throwError = (): void => {
    throw new Error('Manually triggered error!');
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex justify-center min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black text-gray-100">
          <div className="text-center mt-10 text-red-500 ">
            <h2>Something went wrong.</h2>
            <button
              className="mt-4 bg-red-600 text-white px-4 py-2 rounded cursor-pointer"
              onClick={() => window.location.reload()}
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
