import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="container" style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-panel p-8" style={{ textAlign: 'center', maxWidth: '500px' }}>
                        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                            <AlertTriangle size={64} className="text-secondary" color="#ef4444" />
                        </div>
                        <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
                        <p className="text-secondary mb-6">
                            An unexpected error has occurred. Please contact support if the issue persists.
                        </p>
                        {this.state.error && (
                            <div className="glass-panel p-4 mb-6 text-sm text-left font-mono" style={{ background: 'rgba(0,0,0,0.3)', overflow: 'auto', maxHeight: '200px' }}>
                                {this.state.error.toString()}
                            </div>
                        )}
                        <button
                            className="glass-btn"
                            onClick={() => window.location.reload()}
                        >
                            Reload Application
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
