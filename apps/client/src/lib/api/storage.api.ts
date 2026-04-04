import { invoke } from "@tauri-apps/api/core";
import type { CommandResponse } from "./types";

type ImportResponse = CommandResponse<null>;

export const storageApi = {
    exportData: async () => {
        return await invoke<number[]>("export_data");
    },

    importData: async (bytes: number[]) => {
        return await invoke<ImportResponse>("import_data", { bytes });
    },
};
