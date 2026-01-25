import { useState, useEffect } from "react";
import { getNextDay, getPreviousDay, getToday } from "@daymark/core";
import { tasksApi } from "../lib/api/tasks.api";
import { toast } from "@daymark/ui";

export interface Task {
    id: string;
    title: string;
    status: "pending" | "completed";
    date: string;
}

export const useTasks = () => {
    const [selectedDate, setSelectedDate] = useState(getToday());
    const [tasks, setTasks] = useState<Task[]>([]);

    // UI Logic States
    const [hoveredTaskId, setHoveredTaskId] = useState<string | null>(null);
    const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
    const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

    const fetchTasks = async () => {
        try {
            const data = await tasksApi.taskList();
            setTasks(data);
        } catch (e) {
            console.error("Failed to fetch tasks", e);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handlePreviousDay = () => setSelectedDate(prev => getPreviousDay(prev));
    const handleNextDay = () => setSelectedDate(prev => getNextDay(prev));

    const handleToggleStatus = async (taskId: string, currentStatus: string) => {
        const newStatus = currentStatus === "completed" ? "pending" : "completed";
        // Optimistic update
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus as "pending" | "completed" } : t));

        try {
            await tasksApi.updateTask(taskId, { status: newStatus });
        } catch (e) {
            // Revert
            setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: currentStatus as "pending" | "completed" } : t));
        }
    };

    const confirmDeleteTask = async (closeModal?: () => void) => {
        if (!taskToDelete) return;

        const taskId = taskToDelete;

        // Optimistic update
        setTasks(prev => prev.filter(t => t.id !== taskId));

        setTaskToDelete(null);
        closeModal?.();

        toast.success("Ritual removed successfully.");

        try {
            await tasksApi.deleteTask(taskId);
        } catch (e) {
            fetchTasks(); // Revert
        }
    };

    const handleUpdateTask = async (taskId: string, newTitle: string) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, title: newTitle } : t));
        setEditingTaskId(null);
        try {
            await tasksApi.updateTask(taskId, { title: newTitle });
        } catch (e) {
            fetchTasks();
        }
    };

    const filteredTasks = tasks.filter(t => t.date === selectedDate.toString());

    return {
        selectedDate,
        setSelectedDate,
        tasks: filteredTasks, // Expose filtered tasks directly
        allTasks: tasks,      // Expose raw if needed
        hoveredTaskId,
        setHoveredTaskId,
        editingTaskId,
        setEditingTaskId,
        taskToDelete,
        setTaskToDelete,

        // Actions
        fetchTasks,
        handlePreviousDay,
        handleNextDay,
        handleToggleStatus,
        confirmDeleteTask,
        handleUpdateTask
    };
};
