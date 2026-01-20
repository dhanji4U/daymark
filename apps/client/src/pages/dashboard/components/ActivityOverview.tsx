import { useState, useMemo } from "react";
import {
    ActivityHeatmap,
    type HeatmapData,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@daymark/ui";

// Generate sample data for multiple years (2024-2026)
const generateSampleData = (): HeatmapData[] => {
    const data: HeatmapData[] = [];
    // Generate from Jan 1 2024 to today
    const start = new Date("2024-01-01");
    const end = new Date();

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const count = Math.floor(Math.random() * 10);
        const level = Math.min(4, Math.floor(count / 2.5)) as 0 | 1 | 2 | 3 | 4;

        data.push({
            date: d.toISOString().split("T")[0],
            count,
            level,
        });
    }

    return data;
};

const allData = generateSampleData();

export const ActivityOverview = () => {
    const currentYear = new Date().getFullYear();
    const [selectedYear, setSelectedYear] = useState<string>(currentYear.toString());

    // Generate year options (Mocking 2024-2026)
    // In real app, derived from min/max date in DB
    const years = [2026].sort((a, b) => a - b);

    const filteredData = useMemo(() => {
        const yearInt = parseInt(selectedYear);
        const start = new Date(yearInt, 0, 1); // Jan 1
        const end = new Date(yearInt, 11, 31); // Dec 31

        const fullYearData: HeatmapData[] = [];
        const dataMap = new Map(allData.map(d => [d.date, d]));

        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
            const dateStr = d.toISOString().split("T")[0];
            const existing = dataMap.get(dateStr);

            if (existing) {
                fullYearData.push(existing);
            } else {
                fullYearData.push({
                    date: dateStr,
                    count: 0,
                    level: 0,
                });
            }
        }
        return fullYearData;
    }, [selectedYear]);

    return (
        <section className="p-6 bg-surface-raised rounded-xl border border-border h-full">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold text-foreground">
                        Consistency
                    </h2>
                    <div className="text-sm text-foreground-muted">
                        Year {selectedYear}
                    </div>
                </div>

                <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger className="w-[100px]">
                        <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent align="end">
                        {years.map((year) => (
                            <SelectItem key={year} value={year.toString()}>
                                {year}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <ActivityHeatmap
                data={filteredData}
                showMonthLabels={true}
                showWeekdayLabels={true}
            />
        </section>
    );
};
