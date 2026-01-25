import { TaskList } from "./TaskList";

export default function Task() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-foreground">Tasks</h1>
            <TaskList />
        </div>
    );
}