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
        <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-surface to-surface/50 p-6 md:p-8 border border-white/5 shadow-2xl backdrop-blur-xl">
            {/* Decorative background glow */}
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-bold tracking-tight text-white drop-shadow-sm leading-tight">
                        {formattedDate}
                    </h2>
                    <p className="text-lg text-foreground-muted mt-2 font-light tracking-wide">
                        {hasTasks
                            ? allCompleted
                                ? "All rituals completed."
                                : `${remaining} ${remaining === 1 ? 'task' : 'tasks'} remaining today.`
                            : "No rituals set for today."}
                    </p>
                </div>

                <Link href="/task">
                    <Button variant="primary" className="px-6 py-3 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300">
                        Go to Tasks
                    </Button>
                </Link>
            </div>

            <div className="relative z-10 mt-8 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
                <div className="group transition-all hover:-translate-y-0.5">
                    <p className="text-xs uppercase tracking-[0.2em] text-foreground-muted font-medium mb-1">Total</p>
                    <p className="text-3xl font-light text-foreground group-hover:text-primary transition-colors">{total}</p>
                </div>
                <div className="group transition-all hover:-translate-y-0.5">
                    <p className="text-xs uppercase tracking-[0.2em] text-foreground-muted font-medium mb-1">Completed</p>
                    <p className="text-3xl font-light text-foreground group-hover:text-green-400 transition-colors">{completed}</p>
                </div>
                <div className="group transition-all hover:-translate-y-0.5">
                    <p className="text-xs uppercase tracking-[0.2em] text-foreground-muted font-medium mb-1">Remaining</p>
                    <p className="text-3xl font-light text-foreground group-hover:text-orange-400 transition-colors">{remaining}</p>
                </div>
            </div>
        </section>
    );
};
