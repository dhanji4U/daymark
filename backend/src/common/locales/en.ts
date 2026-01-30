export const messages = {
    // Tasks
    "TASK.CREATED_SUCCESS": "Task created successfully.",
    "TASK.CREATE_FAILED": "Failed to create task.",
    "TASK.FETCH_SUCCESS": "Tasks fetched successfully.",
    "TASK.FETCH_FAILED": "Failed to fetch tasks.",
    "TASK.UPDATE_SUCCESS": "Task updated successfully.",
    "TASK.UPDATE_FAILED": "Failed to update task.",
    "TASK.DELETE_SUCCESS": "Task deleted successfully.",
    "TASK.DELETE_FAILED": "Failed to delete task.",

    // Validation
    "VALIDATION.ERROR": "Validation failed.",

    // Consistency
    "CONSISTENCY.FETCH_SUCCESS": "Consistency data fetched successfully",
    "CONSISTENCY.FETCH_FAILED": "Failed to fetch consistency data",
} as const;

export type MessageKey = keyof typeof messages;
