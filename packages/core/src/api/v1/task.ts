export interface CreateTaskInput {
    title: string;
    date: string; // yyyy-mm-dd
    userId?: string;
}

export interface TaskResponse {
    id: string;
    title: string;
    date: string;
    status: string;
}
