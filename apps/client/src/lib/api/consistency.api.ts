import { invoke } from "@tauri-apps/api/core";
import type { HeatmapData } from "@daymark/ui";
import type { CommandResponse } from "./types";

type ConsistencyResponse = CommandResponse<HeatmapData[]>;

export const consistencyApi = {
    getConsistencyData: async (year: number): Promise<HeatmapData[]> => {
        const response = await invoke<ConsistencyResponse>("get_consistency_data", { year });
        return response.data ?? [];
    },
};
