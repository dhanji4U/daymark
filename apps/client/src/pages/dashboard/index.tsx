import { ActivityOverview, DailySnapshot, StatCard } from "./components";
import { useConsistency } from "@/features/consistency/queries";
import { useMemo } from "react";
import { motion } from "framer-motion";

export default function Dashboard() {
    const currentYear = new Date().getFullYear();
    const { data: consistencyData = [] } = useConsistency(currentYear);

    const stats = useMemo(() => {
        const today = new Date();
        const todayStr = today.toISOString().split("T")[0];

        // Sort descending by date
        const sortedData = [...consistencyData].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        const tasksCompleted = consistencyData.reduce((acc, curr) => acc + curr.count, 0);
        const activeDays = consistencyData.filter(d => d.count > 0).length;

        // Completion Rate (Last 30 Days)
        const past30Days = sortedData.filter(d => d.date <= todayStr).slice(0, 30);
        const last30Completed = past30Days.reduce((acc, curr) => acc + curr.count, 0);
        const last30Total = past30Days.reduce((acc, curr) => acc + (curr.total || 0), 0);
        const completionRate = last30Total > 0 ? Math.round((last30Completed / last30Total) * 100) : 0;

        // Current Streak
        let streak = 0;
        let startIndex = sortedData.findIndex(d => d.date === todayStr);

        if (startIndex === -1) {
            startIndex = sortedData.findIndex(d => d.date <= todayStr);
        }

        if (startIndex !== -1) {
            // If today has no activity, checking yesterday for streak continuation
            if (sortedData[startIndex].count === 0) {
                // If today is 0, we check if the streak is "alive" from yesterday
                // But generally streak counts consecutive active days.
                // If today is 0, the current streak *ending today* is 0.
                // But usually apps show "Current Streak" meaning "Streak leading up to today", 
                // which often implies if you haven't done today's yet, it shows yesterday's streak.
                // Let's implement: if today 0, check yesterday. If yesterday > 0, streak starts from yesterday.
                const yesterday = new Date(today);
                yesterday.setDate(yesterday.getDate() - 1);
                const yesterdayStr = yesterday.toISOString().split("T")[0];

                // If the data matches yesterday, move index
                if (sortedData[startIndex + 1] && sortedData[startIndex + 1].date === yesterdayStr) {
                    startIndex++;
                }
            }

            for (let i = startIndex; i < sortedData.length; i++) {
                if (sortedData[i].count > 0) {
                    streak++;
                } else {
                    // Break on first zero day
                    break;
                }
            }
        }

        return {
            tasksCompleted,
            activeDays,
            completionRate,
            streak
        };
    }, [consistencyData]);

    return (
        <motion.div
            className="space-y-6 lg:space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
        >

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <DailySnapshot />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
                    <StatCard
                        label="Current Streak"
                        value={stats.streak.toString()}
                        subtext="days"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
                    <StatCard
                        label="Active Days"
                        value={stats.activeDays.toString()}
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
                    <StatCard
                        label="Completion Rate"
                        value={`${stats.completionRate}%`}
                        subtext="last 30 days"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }}>
                    <StatCard
                        label="Tasks Completed"
                        value={stats.tasksCompleted.toString()}
                    />
                </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                <ActivityOverview />
            </motion.div>
        </motion.div>
    )
}