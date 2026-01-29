import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreateTaskModal, TaskHeader, TaskItem, DeleteTaskModal } from "./components";
import { useTasks, useUpdateTask, useDeleteTask } from "@/features/tasks/queries";
import { getNextDay, getPreviousDay, getToday } from "@daymark/core";

export const TaskList = () => {
    // 1. Local UI State
    const [selectedDate, setSelectedDate] = useState(getToday());
    const [hoveredTaskId, setHoveredTaskId] = useState<string | null>(null);
    const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
    const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

    // 2. Query Hooks
    const { data: allTasks = [] } = useTasks();
    const updateTaskMutation = useUpdateTask();
    const deleteTaskMutation = useDeleteTask();

    // 3. Derived State
    // 3. Derived State
    const filteredTasks = allTasks.filter((t: any) => t.date === selectedDate.toString());

    // 4. Handlers
    const handlePreviousDay = () => setSelectedDate(prev => getPreviousDay(prev));
    const handleNextDay = () => setSelectedDate(prev => getNextDay(prev));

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
                <CreateTaskModal />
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
