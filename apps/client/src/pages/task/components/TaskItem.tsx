import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button, Icons, MenuTrigger, Menu, MenuItem } from "@daymark/ui";

interface Task {
    id: string;
    title: string;
    status: "pending" | "completed";
    date: string;
}

interface TaskItemProps {
    task: Task;
    hoveredTaskId: string | null;
    isEditing: boolean;
    setHoveredTaskId: (id: string | null) => void;
    onToggleStatus: (id: string, status: string) => void;
    onUpdate: (id: string, title: string) => void;
    onDeleteTrigger: (id: string) => void;
    onEditTrigger: (id: string) => void;
    onCancelEdit: () => void;
}

export const TaskItem = ({
    task,
    hoveredTaskId,
    isEditing,
    setHoveredTaskId,
    onToggleStatus,
    onUpdate,
    onDeleteTrigger,
    onEditTrigger,
    onCancelEdit
}: TaskItemProps) => {

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            onMouseEnter={() => setHoveredTaskId(task.id)}
            onMouseLeave={() => setHoveredTaskId(null)}
            className="group relative flex items-baseline gap-6"
        >
            {/* Status Indicator */}
            <button
                onClick={() => onToggleStatus(task.id, task.status)}
                className={`w-3 h-3 rounded-full mt-2.5 transition-all duration-300 flex-shrink-0 cursor-pointer focus:outline-none ${task.status === "completed"
                        ? "bg-primary"
                        : "bg-surface-raised group-hover:bg-primary/50"
                    }`}
                aria-label={task.status === "completed" ? "Mark as pending" : "Mark as complete"}
            />

            {/* Task Content */}
            <div className="flex-1 relative pb-2">
                <InlineEdit
                    task={task}
                    isEditing={isEditing}
                    onUpdate={onUpdate}
                    onCancel={onCancelEdit}
                    onStartEdit={() => onEditTrigger(task.id)}
                />

                {/* Decorator Line */}
                {task.status !== "completed" && (
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-border opacity-0 group-hover:opacity-100 transition-opacity duration-500 origin-left" />
                )}
            </div>

            {/* Actions Menu */}
            <div className={`flex items-center gap-2 transition-opacity duration-300 ${hoveredTaskId === task.id ? 'opacity-100' : 'opacity-0'}`}>
                <MenuTrigger>
                    <Button variant="quiet" className="text-foreground-muted hover:text-primary p-2">
                        <Icons.DotsHorizontalIcon className="w-5 h-5" />
                    </Button>
                    <Menu onAction={(key) => {
                        if (key === 'delete') onDeleteTrigger(task.id);
                        if (key === 'edit') onEditTrigger(task.id);
                    }}>
                        <MenuItem id="edit">Edit</MenuItem>
                        <MenuItem id="delete" className="text-destructive hover:bg-destructive/10">Delete</MenuItem>
                    </Menu>
                </MenuTrigger>
            </div>
        </motion.div>
    );
};

// Inner component for text/input logic
const InlineEdit = ({ task, isEditing, onUpdate, onCancel, onStartEdit }: { task: Task, isEditing: boolean, onUpdate: (id: string, t: string) => void, onCancel: () => void, onStartEdit: () => void }) => {
    const [val, setVal] = useState(task.title);

    useEffect(() => {
        if (isEditing) {
            setVal(task.title);
        }
    }, [isEditing, task.title]);

    const save = () => {
        if (val.trim()) onUpdate(task.id, val);
        else setVal(task.title);
        onCancel();
    };

    if (isEditing) {
        return (
            <input
                value={val}
                onChange={e => setVal(e.target.value)}
                onBlur={save}
                onKeyDown={e => e.key === 'Enter' && save()}
                autoFocus
                className="w-full bg-transparent border-b border-primary text-2xl font-normal text-foreground focus:outline-none pb-1 font-body"
            />
        );
    }

    return (
        <span
            onDoubleClick={onStartEdit}
            className={`cursor-text text-2xl font-normal transition-all duration-500 font-body block leading-relaxed ${task.status === "completed"
                    ? "text-foreground-muted line-through decoration-primary/50 decoration-1"
                    : "text-foreground"
                }`}
        >
            {task.title}
        </span>
    );
};
