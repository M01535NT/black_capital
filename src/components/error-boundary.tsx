"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/** Global error boundary for public pages. */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="flex min-h-[65dvh] flex-col items-center justify-center px-6 pb-20 pt-28 text-center">
          <div className="mb-6 flex size-14 items-center justify-center rounded-full border border-border-strong bg-surface text-primary">
            <AlertTriangle className="size-6" aria-hidden="true" />
          </div>
          <h2 className="text-display-3 text-foreground mb-3">Algo salió mal</h2>
          <p className="max-w-md text-body-sm text-muted-foreground mb-8">
            Ocurrió un error inesperado. Por favor, recarga la página o intenta más tarde.
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.97]"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Reintentar
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
