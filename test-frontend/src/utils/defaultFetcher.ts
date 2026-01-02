import { API_BASE_URL } from '../data/constants';
import { ApiError } from '../errors/ApiError';

/**
 * Fetches data from the API endpoint with default headers and error handling.
 * @param endpoint The API endpoint to fetch data from
 * @param options Optional fetch options
 * @returns Promise<T> The fetched data
 */
export const defaultFetcher = async <T>(endpoint: string, options?: RequestInit): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
        },
        ...options,
    });

    if (!response.ok) {
        let message = response.statusText;
        let payload: any | undefined;

        try {
            payload = await response.json();
            message = payload?.error || payload?.message || message;
        } catch {
            // ignore JSON parse errors
        }

        throw new ApiError(message, response.status, payload);
    }

    // Handle empty responses (e.g. 204 No Content) or cases where we don't expect JSON
    if (response.status === 204) {
        return {} as T;
    }

    return response.json();
};
