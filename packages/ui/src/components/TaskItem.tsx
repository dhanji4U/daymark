import * as React from "react"
import { Checkbox } from "./Checkbox"
import { cn } from "../lib/utils"
// @ts-ignore - Radix icons might not have types in this setup or generic import
import * as RadixIcons from "@radix-ui/react-icons"

// Helper for Icons since we are in strict mode and sometimes direct import varies
const DotsHorizontalIcon = RadixIcons.DotsHorizontalIcon || (() => <span>...</span>)
const Pencil1Icon = RadixIcons.Pencil1Icon || (() => <span>Edit</span>)
const TrashIcon = RadixIcons.TrashIcon || (() => <span>Del</span>)

export interface Task {
    id: string
    title: string
    completed: boolean
}

export interface TaskItemProps {
    task: Task
    onToggle: (id: string, completed: boolean) => void
    onDelete: (id: string) => void
    onEdit: (id: string) => void
    className?: string
}

export function TaskItem({ task, onToggle, onDelete, onEdit, className }: TaskItemProps) {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false)
    const menuRef = React.useRef<HTMLDivElement>(null)

    // Close menu when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false)
            }
        }
        if (isMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside)
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [isMenuOpen])

    return (
        <div className={cn(
            "group flex items-center justify-between py-3 px-2 rounded-lg transition-colors hover:bg-surface-raised",
            task.completed ? "opacity-60" : "opacity-100",
            className
        )}>
            <div className="flex items-center gap-3 flex-1 min-w-0">
                <Checkbox
                    checked={task.completed}
                    onChange={(e) => onToggle(task.id, e.target.checked)}
                />
                <span className={cn(
                    "text-sm font-medium text-foreground truncate select-none transition-all",
                    task.completed && "line-through text-foreground-muted"
                )}>
                    {task.title}
                </span>
            </div>

            <div className="relative" ref={menuRef}>
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="p-1.5 text-foreground-muted rounded-md hover:bg-surface-raised hover:text-foreground transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none"
                    aria-label="Task options"
                >
                    <DotsHorizontalIcon className="w-4 h-4" />
                </button>

                {isMenuOpen && (
                    <div className="absolute right-0 mt-1 w-32 bg-surface rounded-lg shadow-lg border border-border py-1 z-10 animate-in fade-in zoom-in-95 duration-100">
                        <button
                            onClick={() => { onEdit(task.id); setIsMenuOpen(false) }}
                            className="w-full text-left px-3 py-2 text-xs font-medium text-foreground hover:bg-surface-raised flex items-center gap-2"
                        >
                            <Pencil1Icon className="w-3.5 h-3.5" />
                            Edit
                        </button>
                        <button
                            onClick={() => { onDelete(task.id); setIsMenuOpen(false) }}
                            className="w-full text-left px-3 py-2 text-xs font-medium text-error-500 hover:bg-error-500/10 flex items-center gap-2"
                        >
                            <TrashIcon className="w-3.5 h-3.5" />
                            Delete
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
