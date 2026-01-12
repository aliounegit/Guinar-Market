/**
 * Error Boundary Component
 * Capture les erreurs React et affiche un fallback UI
 */

'use client';

import { Component, ReactNode } from 'react';
import { logger } from '@/lib/utils/logger';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
    onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface State {
    hasError: boolean;
    error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        // Log l'erreur
        logger.error('Error caught by boundary', error, {
            componentStack: errorInfo.componentStack,
        });

        // Callback personnalisé
        this.props.onError?.(error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            // UI de fallback personnalisé ou par défaut
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                    <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg
                                className="w-8 h-8 text-red-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                />
                            </svg>
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            Une erreur est survenue
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Nous sommes désolés, quelque chose s'est mal passé. Veuillez
                            rafraîchir la page ou réessayer plus tard.
                        </p>

                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <details className="text-left bg-gray-100 rounded-lg p-4 mb-4">
                                <summary className="cursor-pointer font-semibold text-sm text-gray-700 mb-2">
                                    Détails de l'erreur (dev only)
                                </summary>
                                <pre className="text-xs text-red-600 overflow-auto">
                                    {this.state.error.message}
                                    {'\n\n'}
                                    {this.state.error.stack}
                                </pre>
                            </details>
                        )}

                        <button
                            onClick={() => window.location.reload()}
                            className="w-full bg-brand-green text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-green/90 transition-colors"
                        >
                            Rafraîchir la page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
