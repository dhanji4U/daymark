export interface CreateTaskInput {
    title: string;
    date: string; // yyyy-mm-dd
    userId?: string;
}

export interface Task {
    id: string;
    title: string;
    date: string;
    userId: string;
    status: "pending" | "completed";
    isDeleted: boolean;
}

export interface TaskResponse {
    id: string;
    title: string;
    date: string;
    status: string;
}
