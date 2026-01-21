import { ActivityHeatmap, Select, SelectItem, type HeatmapData } from "@daymark/ui";
import { useState } from "react";

// Generate sample data for the current year
const generateSampleData = (): HeatmapData[] => {
    const data: HeatmapData[] = [];
    const start = new Date("2026-01-01");
    const end = new Date("2026-12-31");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const currentDate = new Date(d);
        currentDate.setHours(0, 0, 0, 0);

        const isFuture = currentDate > today;
        const count = isFuture ? 0 : Math.floor(Math.random() * 10);
        const level = count === 0 ? 0 : (Math.min(4, Math.floor(count / 2.5)) as 0 | 1 | 2 | 3 | 4);

        data.push({
            date: d.toISOString().split("T")[0],
            count,
            level,
        });
    }

    return data;
};

const allData = generateSampleData();

export function ActivityOverview() {

    const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
    return (
        <section className="p-4 md:p-6 bg-surface-raised rounded-xl border border-border h-full">

            <div className="sm:grid sm:grid-cols-2 md:flex items-center md:justify-between justify-start mb-4 md:mb-6">
                <div className="flex items-center justify-start gap-2">
                    <h2 className="text-lg font-semibold text-foreground">
                        Consistency
                    </h2>
                    <div className="text-sm text-foreground-muted">
                        Year {selectedYear}
                    </div>
                </div>
                
                <Select>
                    <SelectItem>2026</SelectItem>
                    <SelectItem>2025</SelectItem>
                    <SelectItem>2024</SelectItem>
                </Select>
            </div>

            <ActivityHeatmap data={allData} />
        </section>
    );
}
