import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught error:', error, info);
  }

  private handleReload = () => {
    this.setState({ hasError: false, message: '' });
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F3F5F7] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#DCE3EA] rounded-lg p-8 space-y-4">
            <p className="text-xs font-mono text-[#627D98]">HarborLine Visuals</p>
            <h1 className="text-2xl font-bold text-[#102A43]">Something went wrong.</h1>
            <p className="text-sm text-[#202B35]/80 leading-relaxed">
              We ran into an unexpected error loading this view. Reloading usually resolves the
              issue.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
