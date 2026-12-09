import React, { useState, useEffect } from 'react';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';

interface Props {
    message?: string;
    progress?: { loaded: number; total?: number } | null;
    onChangeServer?: () => void;
    onCancel?: () => void;
}

export const LoadingOverlay: React.FC<Props> = ({ message, progress, onChangeServer, onCancel }) => {
    useLockBodyScroll(true);
    const [showCancel, setShowCancel] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowCancel(true);
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    const handleAction = onChangeServer || onCancel;

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999,
            }}
        >
            <div className="spinner-border text-warning" role="status" style={{ width: '3rem', height: '3rem' }}>
                <span className="visually-hidden">Loading...</span>
            </div>
            {message && (
                <p className="text-white mt-3 fs-5 mb-2">{message}</p>
            )}
            {progress && progress.total !== undefined && progress.total > 0 && (
                <div
                    className="progress mb-2"
                    style={{ width: '260px', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                    role="progressbar"
                    aria-valuenow={Math.min(progress.loaded, progress.total)}
                    aria-valuemin={0}
                    aria-valuemax={progress.total}
                >
                    <div
                        className="progress-bar bg-warning"
                        style={{
                            width: `${Math.min(100, Math.round((progress.loaded / progress.total) * 100))}%`,
                            transition: 'width 0.2s ease',
                        }}
                    />
                </div>
            )}
            {showCancel && handleAction && (
                <div className="mt-3">
                    <button
                        type="button"
                        className="btn btn-outline-light btn-sm"
                        onClick={handleAction}
                    >
                        <i className="fas fa-server me-2"></i>
                        {onChangeServer ? 'Change Server' : 'Cancel'}
                    </button>
                </div>
            )}
        </div>
    );
};
