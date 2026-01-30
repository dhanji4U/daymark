import type { ITaskRepository } from "@/modules/tasks/task.interface.js";
import type { IConsistencyService, ConsistencyData } from "./consistency.interface.js";
import type { Task } from "@daymark/core";

export class ConsistencyService implements IConsistencyService {
    constructor(private taskRepository: ITaskRepository) { }

    async getConsistencyData(year: number): Promise<ConsistencyData[]> {
        const tasks = await this.taskRepository.findByYear(year);

        const tasksByDate: Record<string, { total: number; completed: number }> = {};

        // Aggregate tasks by date
        tasks.forEach((task: Task) => {
            const date = task.date;
            if (!tasksByDate[date]) {
                tasksByDate[date] = { total: 0, completed: 0 };
            }

            tasksByDate[date].total += 1;
            if (task.status === "completed") {
                tasksByDate[date].completed += 1;
            }
        });

        const result: ConsistencyData[] = [];
        const startDate = new Date(`${year}-01-01`);
        const endDate = new Date(`${year}-12-31`);

        for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
            const dateStr = d.toISOString().split("T")[0];
            const counts = tasksByDate[dateStr] || { total: 0, completed: 0 };
            const { total, completed } = counts;

            let level: 0 | 1 | 2 | 3 | 4 = 0;

            if (total > 0) {
                const ratio = completed / total;
                if (ratio === 0) {
                    level = 0;
                } else if (ratio <= 0.25) {
                    level = 1;
                } else if (ratio <= 0.50) {
                    level = 2;
                } else if (ratio <= 0.75) {
                    level = 3;
                } else {
                    level = 4;
                }
            }

            result.push({
                date: dateStr,
                count: completed,
                total,
                level,
            });
        }

        return result;
    }
}
