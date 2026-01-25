import { motion, AnimatePresence } from "framer-motion";
import { CreateTaskModal, TaskHeader, TaskItem, DeleteTaskModal } from "./components";
import { useTasks } from "../../hooks/useTasks";

export const TaskList = () => {
    const {
        selectedDate,
        setSelectedDate,
        tasks,
        hoveredTaskId,
        setHoveredTaskId,
        editingTaskId,
        setEditingTaskId,
        taskToDelete,
        setTaskToDelete,
        fetchTasks,
        handlePreviousDay,
        handleNextDay,
        handleToggleStatus,
        confirmDeleteTask,
        handleUpdateTask
    } = useTasks();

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
                    {tasks.map((task, _index) => (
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

                {tasks.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-foreground-subtle italic font-serif text-xl mt-10 grid place-content-center h-40 opacity-40 text-center"
                    >
                        Nothing planned for this day.
                    </motion.div>
                )}
            </div>

            {/* Float/Fixed "Signature" Create Action */}
            <div className="fixed bottom-10 right-10 md:bottom-20 md:right-20">
                <CreateTaskModal onTaskCreated={fetchTasks} />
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
