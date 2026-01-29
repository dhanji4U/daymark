import { api } from './axios';
import type { HeatmapData } from '@daymark/ui';

export const consistencyApi = {
    getConsistencyData: async (year: number): Promise<HeatmapData[]> => {
        const response = await api.get(`/consistency?year=${year}`);
        // Now the actual data is wrapped in the response.data.data
        return response.data.data;
    },
};
