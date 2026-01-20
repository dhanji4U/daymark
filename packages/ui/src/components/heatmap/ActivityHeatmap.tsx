import { ActivityCalendar, ThemeInput, Activity } from 'react-activity-calendar';
import { Tooltip } from '../Tooltip';

export interface HeatmapData {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
}

interface ActivityHeatmapProps {
    data: HeatmapData[];
    theme?: ThemeInput;
    loading?: boolean;
    showWeekdayLabels?: boolean;
    showMonthLabels?: boolean;
}

const defaultTheme: ThemeInput = {
    dark: ['#1a1a2e', '#2d4a3e', '#3d6b4f', '#4d8c5f', '#5dad6f'],
};

/**
 * Activity Heatmap component similar to GitHub's contribution graph.
 * Uses react-activity-calendar with custom tooltips.
 */
export const ActivityHeatmap = ({
    data,
    theme = defaultTheme,
    loading = false,
    showWeekdayLabels = true,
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
        <ActivityCalendar
            data={data}
            theme={theme}
            loading={loading}
            showWeekdayLabels={showWeekdayLabels}
            labels={{
                months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                legend: {
                    less: 'Less',
                    more: 'More',
                },
            }}
            renderBlock={(block, activity) => (
                <Tooltip content={formatTooltip(activity)} side="top" delayDuration={100}>
                    {block}
                </Tooltip>
            )}
            style={{
                color: 'var(--color-foreground-muted)',
                fontSize: '12px',
            }}
        />
    );
};