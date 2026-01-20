import { ActivityOverview, DailySnapshot, StatCard } from "./components";

const Dashboard = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* 1. Daily Snapshot (Hero) */}
            <DailySnapshot />

            {/* 2. Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    label="Current Streak"
                    value="12"
                    subtext="days"
                    className="md:col-span-1"
                />
                <StatCard
                    label="Total Days"
                    value="48"
                    className="md:col-span-1"
                />
                <StatCard
                    label="Completion Rate"
                    value="94%"
                    subtext="last 30 days"
                    className="md:col-span-1"
                />
                <StatCard
                    label="Tasks Completed"
                    value="142"
                    className="md:col-span-1"
                />
            </div>

            {/* 3. Consistency (Heatmap) */}
            <ActivityOverview />
        </div>
    );
};

export default Dashboard;