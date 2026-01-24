import React from 'react';
import { ActivityCalendar, ThemeInput, Activity } from 'react-activity-calendar';
import { Tooltip, tooltipProps } from '../Tooltip';

export interface HeatmapData {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
}

interface ActivityHeatmapProps {
    data: HeatmapData[];
    theme?: ThemeInput;
    loading?: boolean;
    showMonthLabels?: boolean;
}

// Theme using CSS variables from design system
// Level 0: surface-raised, Level 1-4: primary shades (success-like green tones)
const defaultTheme: ThemeInput = {
    dark: [
        'var(--color-surface-raised)',      // Level 0 - empty
        'var(--color-success-700)',          // Level 1
        'var(--color-success-600)',          // Level 2
        'var(--color-success-500)',          // Level 3
        'var(--color-success-400)',          // Level 4 - most active
    ],
};

const TOOLTIP_ID = 'activity-heatmap-tooltip';

/**
 * Activity Heatmap component similar to GitHub's contribution graph.
 * Uses react-activity-calendar with react-tooltip for tooltips.
 */
export const ActivityHeatmap = ({
    data,
    theme = defaultTheme,
    loading = false,
    showMonthLabels = true,
}: ActivityHeatmapProps) => {
    const formatTooltip = (activity: Activity): string => {
        const date = new Date(activity.date);
        const formattedDate = date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });

        if (activity.count === 0) {
            return `No activity on ${formattedDate}`;
        }

        const label = activity.count === 1 ? 'activity' : 'activities';
        return `${activity.count} ${label} on ${formattedDate}`;
    };

    return (
        <>
            <ActivityCalendar
                data={data}
                theme={theme}
                loading={loading}
                showWeekdayLabels={false}
                showMonthLabels={showMonthLabels}
                labels={{
                    months: showMonthLabels ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] : undefined,
                    legend: {
                        less: 'Less',
                        more: 'More',
                    },
                }}
                renderBlock={(block, activity) =>
                    React.cloneElement(block as React.ReactElement<Record<string, unknown>>, {
                        ...tooltipProps(TOOLTIP_ID, formatTooltip(activity)),
                    })
                }
                style={{
                    color: 'var(--color-foreground-muted)',
                    fontSize: '12px',
                    fontFamily: 'var(--font-body)',
                }}
            />
            <Tooltip id={TOOLTIP_ID} />
        </>
    );
};