import { Button } from "@daymark/ui";
import { Link } from "react-router-dom";

export const DailySnapshot = () => {
    // TODO: Connect to real data store later
    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    });

    return (
        <section className="bg-surface-raised rounded-xl p-6 border border-border shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">{formattedDate}</h2>
                    <p className="text-foreground-muted mt-1">Today is In Progress</p>
                </div>

                <Button asChild size="lg" className="shrink-0">
                    <Link to="/tasks">
                        Go to Tasks
                    </Link>
                </Button>
            </div>

            <div className="mt-6 p-4 bg-surface-overlay rounded-lg border border-border/50">
                <p className="text-sm text-foreground-muted">
                    Your day is open. Add tasks to get started.
                </p>
            </div>
        </section>
    );
};
