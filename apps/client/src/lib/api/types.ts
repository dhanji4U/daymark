export interface CommandResponse<T> {
    success: boolean;
    message: string;
    data?: T;
}

export interface TaskListData<T> {
    tasks: T[];
}
