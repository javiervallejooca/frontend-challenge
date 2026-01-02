import { useState, useEffect, useRef } from 'react';
import { systemService } from '../services/systemService';
import type { SystemStats } from '../types/common';
import { FIVE_SECONDS } from '../data/constants';
import { toastHelper } from '../helper/toastHelper';
import { isApiError } from '../helper/isApiError';

export const useSystem = () => {
    const [stats, setStats] = useState<SystemStats | null>(null);
    const [loading, setLoading] = useState(false);

    const errorCountRef = useRef(0);
    const intervalRef = useRef<number | null>(null);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const data = await systemService.getStats();
            setStats(data);
            errorCountRef.current = 0;
        } catch (err: unknown) {
            errorCountRef.current += 1;
            toastHelper.error(
                isApiError(err) ? err.message : 'Failed to load system stats'
            );

            // Stop polling if it fails 3 times
            if (errorCountRef.current >= 3) {
                toastHelper.error('System stats disabled after 3 failures');
                if (intervalRef.current) {
                    clearInterval(intervalRef.current);
                }
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
        intervalRef.current = setInterval(fetchStats, FIVE_SECONDS);
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    return { stats, loading };
};
