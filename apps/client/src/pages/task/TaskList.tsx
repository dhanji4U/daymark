import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreateTaskModal, TaskHeader, TaskItem, DeleteTaskModal } from "./components";
import { useTasks, useUpdateTask, useDeleteTask } from "@/features/tasks/queries";
import { useNavigate } from "react-router-dom";
import { getNextDay, getPreviousDay, getToday, type Task } from "@daymark/core";

export const TaskList = () => {
    // 1. Local UI State
    const [selectedDate, setSelectedDate] = useState(getToday());
    const [hoveredTaskId, setHoveredTaskId] = useState<string | null>(null);
    const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
    const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
    const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
    const navigate = useNavigate();

    // 2. Query Hooks
    const { data: allTasks = [] } = useTasks();
    const updateTaskMutation = useUpdateTask();
    const deleteTaskMutation = useDeleteTask();

    // 3. Derived State
    // 3. Derived State
    const filteredTasks = allTasks.filter((task: Task) => task.date === selectedDate.toString());

    // 4. Handlers
    const handlePreviousDay = () => setSelectedDate(prev => getPreviousDay(prev));
    const handleNextDay = () => setSelectedDate(prev => getNextDay(prev));

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.defaultPrevented) return;

            const isMetaOrCtrl = event.metaKey || event.ctrlKey;
            const target = event.target as HTMLElement | null;
            const isTypingTarget =
                target?.tagName === "INPUT" ||
                target?.tagName === "TEXTAREA" ||
                target?.isContentEditable;

            if (isTypingTarget && !isMetaOrCtrl) {
                return;
            }

            if (isMetaOrCtrl && event.key.toLowerCase() === "n") {
                event.preventDefault();
                setIsCreateTaskOpen(true);
                return;
            }

            if (isMetaOrCtrl && event.key === "ArrowLeft") {
                event.preventDefault();
                handlePreviousDay();
                return;
            }

            if (isMetaOrCtrl && event.key === "ArrowRight") {
                event.preventDefault();
                handleNextDay();
                return;
            }

            if (isMetaOrCtrl && event.key === ",") {
                event.preventDefault();
                navigate("/settings");
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [navigate]);

    const handleToggleStatus = async (taskId: string, currentStatus: string) => {
        const newStatus = currentStatus === "completed" ? "pending" : "completed";
        updateTaskMutation.mutate({ id: taskId, updates: { status: newStatus } });
    };

    const handleUpdateTask = async (taskId: string, newTitle: string) => {
        updateTaskMutation.mutate(
            { id: taskId, updates: { title: newTitle } },
            {
                onSuccess: () => setEditingTaskId(null)
            }
        );
    };

    const confirmDeleteTask = async (closeModal?: () => void) => {
        if (!taskToDelete) return;

        deleteTaskMutation.mutate(taskToDelete, {
            onSuccess: () => {
                setTaskToDelete(null);
                closeModal?.();
            }
        });
    };

    return (
        <section className="h-full flex flex-col max-w-2xl mx-auto px-6 py-12 md:py-20 relative font-body">

            <TaskHeader
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                onPrevDay={handlePreviousDay}
                onNextDay={handleNextDay}
            />

            {/* Task List: Table of Contents Style */}
            <div className="flex-1 flex flex-col gap-8">
                <AnimatePresence mode="popLayout">
                    {filteredTasks.map((task: any) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            hoveredTaskId={hoveredTaskId}
                            isEditing={editingTaskId === task.id}
                            setHoveredTaskId={setHoveredTaskId}
                            onToggleStatus={handleToggleStatus}
                            onUpdate={handleUpdateTask}
                            onDeleteTrigger={setTaskToDelete}
                            onEditTrigger={setEditingTaskId}
                            onCancelEdit={() => setEditingTaskId(null)}
                        />
                    ))}
                </AnimatePresence>

                {filteredTasks.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-foreground-subtle italic font-serif text-xl mt-10 grid place-content-center h-40 opacity-40 text-center"
                    >
                        Your ritual begins here.
                    </motion.div>
                )}
            </div>

            {/* Float/Fixed "Signature" Create Action */}
            <div className="fixed bottom-10 right-10 md:bottom-20 md:right-20">
                <CreateTaskModal
                    isOpen={isCreateTaskOpen}
                    onOpenChange={setIsCreateTaskOpen}
                />
            </div>

            {/* Delete Confirmation Modal */}
            <DeleteTaskModal
                isOpen={!!taskToDelete}
                onClose={() => setTaskToDelete(null)}
                onConfirm={confirmDeleteTask}
            />
        </section>
    );
};
