import React from 'react';

interface ErrorMessageProps {
    message: string;
    onDismiss?: () => void;
    onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onDismiss, onRetry }) => {
    return (
        <div className="alert alert-danger alert-dismissible fade show d-flex align-items-center justify-content-between gap-3" role="alert">
            <div>
                <i className="fas fa-exclamation-circle me-2"></i>
                <strong>Error:</strong> {message}
            </div>
            <div className="d-flex align-items-center gap-2 flex-shrink-0">
                {onRetry && (
                    <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={onRetry}
                    >
                        <i className="fas fa-redo me-1"></i>
                        Retry
                    </button>
                )}
                {onDismiss && (
                    <button
                        type="button"
                        className="btn-close position-static"
                        aria-label="Close"
                        onClick={onDismiss}
                    ></button>
                )}
            </div>
        </div>
    );
};
