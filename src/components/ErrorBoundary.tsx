import { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface Props { children: ReactNode }
interface State { hasError: boolean; error?: Error }

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // In production this would be sent to an error tracking service
    console.error("[ErrorBoundary]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen grid place-items-center px-6">
          <div className="max-w-md text-center glass-card !p-10">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 grid place-items-center mb-5">
              <AlertTriangle className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Something went wrong</h1>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              We've encountered an unexpected error. Our team has been notified.
            </p>
            {this.state.error && (
              <pre className="mt-4 text-xs text-left bg-white/5 p-3 rounded-xl overflow-auto max-h-32">
                {this.state.error.message}
              </pre>
            )}
            <button
              onClick={() => { this.setState({ hasError: false }); window.location.reload(); }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow"
            >
              <RefreshCw className="h-4 w-4" /> Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
