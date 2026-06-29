const DEFAULT_PRODUCTION_ORIGIN = 'https://ticketsphereapi.jtsonline.shop';
const env = import.meta.env || {};

const isLocalHost = (value) =>
    value?.includes('localhost') || value?.includes('127.0.0.1');

const normalizeUrl = (value) => value?.replace(/\/+$/, '');

// Synchronously check if local backend is active
const isLocalBackendActive = () => {
    try {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'http://localhost:5000/api/health', false); // Sync request
        xhr.send();
        return xhr.status === 200;
    } catch (e) {
        return false;
    }
};

// Determine active origin
const getActiveOrigin = () => {
    const envUrl = normalizeUrl(env.VITE_SOCKET_URL || env.VITE_API_URL);
    if (envUrl) {
        if (envUrl.endsWith('/api')) return envUrl.slice(0, -4);
        return envUrl;
    }

    // Ping local backend. If active, use local. Else, use production.
    if (isLocalBackendActive()) {
        console.log("⚡ JTS-TicketSphere: Connected to Local Backend (http://localhost:5000)");
        return 'http://localhost:5000';
    } else {
        console.log("⚡ JTS-TicketSphere: Connected to Production Backend (https://ticketsphereapi.jtsonline.shop)");
        return DEFAULT_PRODUCTION_ORIGIN;
    }
};

const ACTIVE_ORIGIN = getActiveOrigin();

export const SOCKET_URL = ACTIVE_ORIGIN;
export const API_URL = `${ACTIVE_ORIGIN}/api`;
export const API_ORIGIN = ACTIVE_ORIGIN;
