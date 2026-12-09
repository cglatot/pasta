/**
 * Page size for paginated Plex library requests (`/library/sections/:key/all`).
 */
export const LIBRARY_ITEMS_PAGE_SIZE = 500;

/**
 * Default per-request timeout (in seconds) for Plex media/library requests.
 */
export const DEFAULT_REQUEST_TIMEOUT_SECONDS = 30;

export type LibraryLoadProgressCallback = (loaded: number, total?: number) => void;
