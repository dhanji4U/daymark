import { Button, Link } from "@daymark/ui";
import { useTasks } from "@/features/tasks/queries";

export const DailySnapshot = () => {
    const { data: allTasks = [] } = useTasks();
    const today = new Date().toISOString().split("T")[0];

    const todaysTasks = allTasks.filter((t: any) => t.date === today);
    const total = todaysTasks.length;
    const completed = todaysTasks.filter((t: any) => t.status === "completed").length;
    const remaining = total - completed;

    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    });

    const hasTasks = total > 0;
    const allCompleted = hasTasks && remaining === 0;

    return (
        <section className="bg-surface rounded-xl p-4 md:p-6 border border-border shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">{formattedDate}</h2>
                    <p className="text-foreground-muted mt-1">
                        {hasTasks
                            ? allCompleted
                                ? "All rituals completed."
                                : `${remaining} ${remaining === 1 ? 'task' : 'tasks'} remaining today.`
                            : "No rituals set for today."}
                    </p>
                </div>

                <Link href="/task">
                    Go to Tasks
                </Link>
            </div>

            <div className="mt-6 p-4 rounded-lg border border-border/50">
                <div className="flex gap-8">
                    <div>
                        <p className="text-sm text-foreground-muted uppercase tracking-wider font-medium">Total</p>
                        <p className="text-2xl font-light text-foreground">{total}</p>
                    </div>
                    <div>
                        <p className="text-sm text-foreground-muted uppercase tracking-wider font-medium">Completed</p>
                        <p className="text-2xl font-light text-foreground">{completed}</p>
                    </div>
                    <div>
                        <p className="text-sm text-foreground-muted uppercase tracking-wider font-medium">Remaining</p>
                        <p className="text-2xl font-light text-foreground">{remaining}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
