import { useState, useMemo } from "react";
import { ActivityHeatmap, Select, SelectItem, type HeatmapData } from "@daymark/ui";
import { useConsistency } from "@/features/consistency/queries";

export function ActivityOverview() {
    const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());

    const { data: apiData, isLoading } = useConsistency(selectedYear);

    // Generate valid empty data for the year to prevent "Activity data must not be empty" error during loading
    const displayData = useMemo(() => {
        if (apiData && apiData.length > 0) return apiData;

        const data: HeatmapData[] = [];
        const start = new Date(`${selectedYear}-01-01`);
        const end = new Date(`${selectedYear}-12-31`);

        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
            data.push({
                date: d.toISOString().split("T")[0],
                count: 0,
                total: 0,
                level: 0,
            });
        }
        return data;
    }, [apiData, selectedYear]);

    return (
        <section className="p-4 md:p-6 rounded-2xl border border-white/5 bg-surface/30 backdrop-blur-lg h-full">

            <div className="sm:grid sm:grid-cols-2 md:flex items-center md:justify-between justify-start mb-4 md:mb-6">
                <div className="flex items-center justify-start gap-2">
                    <h2 className="text-lg font-semibold text-foreground">
                        Consistency
                    </h2>
                    <div className="text-sm text-foreground-muted">
                        Year {selectedYear}
                    </div>
                </div>

                <Select
                    value={selectedYear}
                    onChange={(key) => setSelectedYear(Number(key))}
                    aria-label="Select Year"
                >
                    <SelectItem id={2026}>2026</SelectItem>
                    {/* <SelectItem id={2025}>2025</SelectItem>
                    <SelectItem id={2024}>2024</SelectItem> */}
                </Select>
            </div>

            <ActivityHeatmap
                data={displayData}
                loading={isLoading}
            />
        </section>
    );
}
