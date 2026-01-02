export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const CURRENT_VERSION = "v1";

if (!API_BASE_URL) {
    throw new Error('VITE_API_URL is not defined');
}

export const ENDPOINTS = Object.freeze({
    USERS: {
        LIST: `/users/${CURRENT_VERSION}`,
        CREATE: `/users/${CURRENT_VERSION}`,
        UPDATE: (username: string) => `/users/${CURRENT_VERSION}/${username}`,
        DELETE: (username: string) => `/users/${CURRENT_VERSION}/${username}`,
    },
    SYSTEM: {
        STATS: `/system/${CURRENT_VERSION}`,
    }
});

export const FIVE_SECONDS = 5_000; // Used for poll system stats