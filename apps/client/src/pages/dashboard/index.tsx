import { ActivityOverview, DailySnapshot, StatCard } from "./components";

export default function Dashboard() {
    return (
        <div className="space-y-6 lg:space-y-8">

            <DailySnapshot />

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                <StatCard
                    label="Current Streak"
                    value="12"
                    subtext="days"
                />
                <StatCard
                    label="Total Days"
                    value="48"
                />
                <StatCard
                    label="Completion Rate"
                    value="94%"
                    subtext="last 30 days"
                />
                <StatCard
                    label="Tasks Completed"
                    value="142"
                />
            </div>
            
            <ActivityOverview />
        </div>
    )
}