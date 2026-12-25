import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Uncaught application error:', error, info.componentStack);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-paper text-ink flex items-center justify-center px-6">
          <div className="max-w-md w-full border border-line bg-surface p-8 rounded-[3px] text-center">
            <p className="font-mono text-xs tracking-widest uppercase text-muted mb-3">
              Application Error
            </p>
            <h1 className="font-serif text-4xl mb-3">Something went wrong.</h1>
            <p className="text-sm text-muted mb-6">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-medium rounded-[3px] cursor-pointer transition-colors"
            >
              Reload CineQueue
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}