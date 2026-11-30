import { Component, type ErrorInfo, type ReactNode } from 'react';

interface SlideErrorBoundaryProps {
  children: ReactNode;
  onFallback?: () => void;
}

interface SlideErrorBoundaryState {
  hasError: boolean;
}

export class SlideErrorBoundary extends Component<
  SlideErrorBoundaryProps,
  SlideErrorBoundaryState
> {
  state: SlideErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SlideErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep stage display calm while a live edit finishes saving
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#0A0A09] px-24 text-center">
          <div className="mb-6 h-2.5 w-2.5 animate-pulse rounded-full bg-[#FFDE2E]" />
          <p className="font-display text-[42px] font-bold tracking-[-0.02em] text-[#F5F4EF]">
            Updating slide live…
          </p>
          <p className="mt-3 font-mono text-[14px] tracking-[0.12em] text-[#8F8D82] uppercase">
            Waiting for next clean save
          </p>
          <div className="mt-10 flex items-center gap-4">
            <button
              type="button"
              onClick={this.handleReset}
              className="rounded-full border border-[#F5F4EF]/20 bg-[#141412] px-6 py-2.5 font-mono text-[13px] font-semibold text-[#F5F4EF] transition hover:border-[#FFDE2E] hover:text-[#FFDE2E]"
            >
              RETRY RENDER
            </button>
            {this.props.onFallback && (
              <button
                type="button"
                onClick={() => {
                  this.props.onFallback?.();
                  this.setState({ hasError: false });
                }}
                className="rounded-full border border-[#FFDE2E]/45 bg-[#FFDE2E]/10 px-6 py-2.5 font-mono text-[13px] font-semibold text-[#FFDE2E] transition hover:bg-[#FFDE2E] hover:text-[#0A0A09]"
              >
                USE CLEAN FALLBACK
              </button>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
