import React from 'react';
import { useSettings } from '../../context/SettingsContext';
import { ModalDialog } from './ModalDialog';

interface Props {
    show: boolean;
    onClose: () => void;
}

export const SettingsModal: React.FC<Props> = ({ show, onClose }) => {
    const {
        autoCollapse,
        setAutoCollapse,
        maxListItems,
        setMaxListItems,
        navWidth,
        setNavWidth,
        connectionTimeout,
        setConnectionTimeout,
        requestTimeout,
        setRequestTimeout,
        resetSettings
    } = useSettings();

    return (
        <ModalDialog show={show} onClose={onClose} closeOnBackdrop>
            <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">User Settings</h5>
                        <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        {/* Auto-Collapse Setting */}
                        <div className="mb-4">
                            <div className="form-check form-switch">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="autoCollapseSwitch"
                                    checked={autoCollapse}
                                    onChange={(e) => setAutoCollapse(e.target.checked)}
                                />
                                <label className="form-check-label fw-bold" htmlFor="autoCollapseSwitch">
                                    Auto-collapse Navigation
                                </label>
                            </div>
                            <div className="form-text">
                                When enabled, making a selection (like a Library) will automatically collapse that section and show the new section (like on the Mobile UI)
                            </div>
                        </div>

                        {/* Max List Items Setting */}
                        <div className="mb-3">
                            <label htmlFor="maxListItemsRange" className="form-label fw-bold">
                                Max List Items
                            </label>
                            <div className="d-flex align-items-center">
                                <input
                                    type="range"
                                    className="form-range flex-grow-1 me-3"
                                    min="1"
                                    max="30"
                                    step="1"
                                    id="maxListItemsRange"
                                    value={maxListItems}
                                    onChange={(e) => setMaxListItems(parseInt(e.target.value))}
                                />
                                <span className="badge bg-pasta-orange" style={{ minWidth: '40px' }}>
                                    {maxListItems}
                                </span>
                            </div>
                            <div className="form-text">
                                Controls how many items are visible in the selection lists before scrolling is required.
                            </div>
                        </div>

                        {/* Navigation Width Setting */}
                        <div className="mb-3">
                            <label htmlFor="navWidthRange" className="form-label fw-bold">
                                Navigation Width
                            </label>
                            <div className="d-flex align-items-center">
                                <input
                                    type="range"
                                    className="form-range flex-grow-1 me-3"
                                    min="15"
                                    max="50"
                                    step="1"
                                    id="navWidthRange"
                                    value={navWidth}
                                    onChange={(e) => setNavWidth(parseInt(e.target.value))}
                                />
                                <span className="badge bg-pasta-orange" style={{ minWidth: '40px' }}>
                                    {navWidth}%
                                </span>
                            </div>
                            <div className="form-text">
                                Adjust the width of the navigation sidebar (15% - 50%).
                            </div>
                        </div>

                        {/* Connection Timeout Setting */}
                        <div className="mb-3">
                            <label htmlFor="connectionTimeoutRange" className="form-label fw-bold">
                                Server Connection Timeout
                            </label>
                            <div className="d-flex align-items-center">
                                <input
                                    type="range"
                                    className="form-range flex-grow-1 me-3"
                                    min="2"
                                    max="15"
                                    step="1"
                                    id="connectionTimeoutRange"
                                    value={connectionTimeout}
                                    onChange={(e) => setConnectionTimeout(parseInt(e.target.value))}
                                />
                                <span className="badge bg-pasta-orange" style={{ minWidth: '40px' }}>
                                    {connectionTimeout}s
                                </span>
                            </div>
                            <div className="form-text">
                                Controls how long PASTA waits when attempting to connect or reconnect to your Plex server (2 - 15 seconds).
                            </div>
                        </div>

                        {/* Library Request Timeout Setting */}
                        <div className="mb-3">
                            <label htmlFor="requestTimeoutRange" className="form-label fw-bold">
                                Library Request Timeout
                            </label>
                            <div className="d-flex align-items-center">
                                <input
                                    type="range"
                                    className="form-range flex-grow-1 me-3"
                                    min="15"
                                    max="120"
                                    step="5"
                                    id="requestTimeoutRange"
                                    value={requestTimeout}
                                    onChange={(e) => setRequestTimeout(parseInt(e.target.value))}
                                />
                                <span className="badge bg-pasta-orange" style={{ minWidth: '45px' }}>
                                    {requestTimeout}s
                                </span>
                            </div>
                            <div className="form-text">
                                Controls how long PASTA waits for each page when loading large libraries (15 - 120 seconds).
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer justify-content-between">
                        <button type="button" className="btn btn-outline-secondary" onClick={resetSettings}>
                            Restore Defaults
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Close
                        </button>
                    </div>
                </div>
        </ModalDialog>
    );
};
