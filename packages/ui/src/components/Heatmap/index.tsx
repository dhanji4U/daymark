import * as React from "react";
import { cn } from "../../lib/utils";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "../../primitives/Tooltip";

export interface HeatmapData {
    date: string; // ISO date string YYYY-MM-DD
    count: number;
}

export interface HeatmapProps {
    data: HeatmapData[];
    startDate?: Date;
    endDate?: Date;
    colorScheme?: {
        empty: string;
        levels: [string, string, string, string];
    };
    className?: string;
}

const DEFAULT_COLORS = {
    empty: "bg-muted/30",
    levels: [
        "bg-emerald-200 dark:bg-emerald-900",
        "bg-emerald-400 dark:bg-emerald-700",
        "bg-emerald-500 dark:bg-emerald-500",
        "bg-emerald-600 dark:bg-emerald-300",
    ] as [string, string, string, string],
};

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getIntensityLevel(count: number, maxCount: number): number {
    if (count === 0) return -1;
    if (maxCount === 0) return 0;
    const ratio = count / maxCount;
    if (ratio <= 0.25) return 0;
    if (ratio <= 0.5) return 1;
    if (ratio <= 0.75) return 2;
    return 3;
}

function generateWeeks(startDate: Date, endDate: Date): Date[][] {
    const weeks: Date[][] = [];
    const current = new Date(startDate);

    // Align to Sunday
    current.setDate(current.getDate() - current.getDay());

    while (current <= endDate) {
        const week: Date[] = [];
        for (let i = 0; i < 7; i++) {
            week.push(new Date(current));
            current.setDate(current.getDate() + 1);
        }
        weeks.push(week);
    }

    return weeks;
}

function formatDate(date: Date): string {
    return date.toISOString().split("T")[0] ?? "";
}

export const Heatmap: React.FC<HeatmapProps> = ({
    data,
    startDate,
    endDate,
    colorScheme = DEFAULT_COLORS,
    className,
}) => {
    const end = endDate ?? new Date();
    const start = startDate ?? new Date(end.getFullYear(), end.getMonth() - 11, 1);

    const dataMap = React.useMemo(() => {
        const map = new Map<string, number>();
        for (const item of data) {
            map.set(item.date, item.count);
        }
        return map;
    }, [data]);

    const maxCount = React.useMemo(() => {
        return Math.max(0, ...data.map((d) => d.count));
    }, [data]);

    const weeks = React.useMemo(() => generateWeeks(start, end), [start, end]);

    const getCellColor = (date: Date): string => {
        const dateStr = formatDate(date);
        const count = dataMap.get(dateStr) ?? 0;
        const level = getIntensityLevel(count, maxCount);

        if (level === -1) return colorScheme.empty;
        return colorScheme.levels[level] ?? colorScheme.empty;
    };

    const isInRange = (date: Date): boolean => {
        return date >= start && date <= end;
    };

    return (
        <TooltipProvider delayDuration={100}>
            <div className={cn("flex flex-col gap-2", className)}>
                <div className="flex gap-1">
                    {/* Day labels */}
                    <div className="flex flex-col gap-[3px] pr-2 text-xs text-muted-foreground">
                        {DAYS_OF_WEEK.map((day, i) => (
                            <div
                                key={day}
                                className={cn(
                                    "h-3 flex items-center",
                                    i % 2 === 0 ? "opacity-0" : ""
                                )}
                            >
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="flex gap-[3px] overflow-x-auto">
                        {weeks.map((week, weekIndex) => (
                            <div key={weekIndex} className="flex flex-col gap-[3px]">
                                {week.map((date, dayIndex) => {
                                    const dateStr = formatDate(date);
                                    const count = dataMap.get(dateStr) ?? 0;
                                    const inRange = isInRange(date);

                                    return (
                                        <Tooltip key={dayIndex}>
                                            <TooltipTrigger asChild>
                                                <div
                                                    className={cn(
                                                        "h-3 w-3 rounded-sm transition-all duration-150",
                                                        inRange
                                                            ? cn(getCellColor(date), "hover:ring-2 hover:ring-primary/50")
                                                            : "opacity-0"
                                                    )}
                                                    aria-label={`${count} contributions on ${dateStr}`}
                                                />
                                            </TooltipTrigger>
                                            {inRange && (
                                                <TooltipContent>
                                                    <p className="font-medium">{count} contributions</p>
                                                    <p className="text-xs opacity-80">{dateStr}</p>
                                                </TooltipContent>
                                            )}
                                        </Tooltip>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Legend */}
                <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
                    <span>Less</span>
                    <div className="flex gap-[3px]">
                        <div className={cn("h-3 w-3 rounded-sm", colorScheme.empty)} />
                        {colorScheme.levels.map((color, i) => (
                            <div key={i} className={cn("h-3 w-3 rounded-sm", color)} />
                        ))}
                    </div>
                    <span>More</span>
                </div>
            </div>
        </TooltipProvider>
    );
};
