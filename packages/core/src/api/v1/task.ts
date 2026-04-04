export interface CreateTaskInput {
    title: string;
    date: string; // yyyy-mm-dd
    userId?: string;
}

export type TaskStatus = "pending" | "completed";

export interface Task {
    id: string;
    title: string;
    date: string;
    userId: string;
    status: TaskStatus;
    isDeleted: boolean;
}

export interface UpdateTaskInput {
    title?: string;
    status?: TaskStatus;
    isDeleted?: boolean;
}
