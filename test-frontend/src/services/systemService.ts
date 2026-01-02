import { defaultFetcher } from '../utils/defaultFetcher';
import type { SystemStats } from '../types/common';
import { ENDPOINTS } from '../data/constants';
import { mapDataHelper } from '../helper/mapDataHelper';

export const systemService = {
    getStats: async (): Promise<SystemStats> => {
        const data = await defaultFetcher<SystemStats>(ENDPOINTS.SYSTEM.STATS);
        return mapDataHelper.systemStats(data);
    },
};
