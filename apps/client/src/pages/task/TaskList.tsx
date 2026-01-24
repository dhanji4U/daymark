import { useState } from "react";

import { Button, Calendar, Popover, Select, SelectItem, Icons, TextField, DialogTrigger, MenuTrigger, Menu, MenuItem } from "@daymark/ui";
import { formatDate, getNextDay, getPreviousDay, getStartOfYear, getToday, } from "@daymark/core";
import { CreateTaskModal } from "../../components/tasks/CreateTaskModal";

interface Task {
    id: string;
    title: string;
    status: "Pending" | "Complete" | "Cancelled" | "OnHold";
}

const STATUS_OPTIONS = [
    { id: "Pending", name: "Pending" },
    { id: "Complete", name: "Complete" },
    { id: "Cancelled", name: "Cancelled" },
    { id: "OnHold", name: "On Hold" },
];

const MOCK_TASKS: Task[] = [
    { id: "1", title: "Create page for Login", status: "Pending" },
    { id: "2", title: "Design Dashboard", status: "Complete" },
    { id: "3", title: "Fix Navigation Bug", status: "OnHold" },
];

export const TaskList = () => {
    const [selectedDate, setSelectedDate] = useState(getToday());
    const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    // Define the 1st of Jan for the current year (2026)
    const currentYearStart = getStartOfYear();

    const handlePreviousDay = () => {
        setSelectedDate(prev => getPreviousDay(prev));
    };

    const handleNextDay = () => {
        setSelectedDate(prev => getNextDay(prev));
    };

    const handleStatusChange = (taskId: string, newStatus: string) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus as Task['status'] } : t));
    };

    const handleDeleteTask = (taskId: string) => {
        setTasks(prev => prev.filter(t => t.id !== taskId));
    };

    const handleUpdateTask = (taskId: string, newTitle: string) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, title: newTitle } : t));
    };

    return (
        <section className="p-4 md:p-6 rounded-xl border border-border h-full flex flex-col">
            <h2 className="text-lg font-semibold text-foreground">
                Task List
            </h2>

            <div className="flex items-center gap-4 py-4">
                <Button variant="quiet" className="p-2" onPress={handlePreviousDay}>
                    <Icons.ChevronLeftIcon />
                </Button>
                <div className="flex-1 text-center border border-border rounded-xl p-2 text-md font-semibold">
                    {formatDate(selectedDate)}
                </div>
                <Button variant="quiet" className="p-2" onPress={handleNextDay}>
                    <Icons.ChevronRightIcon />
                </Button>

                <div className="flex items-center gap-2">
                    <CreateTaskModal/>
                
                    <div className="relative">
                        {/* <DialogTrigger>
                        <Button
                            variant="secondary"
                            aria-label="Open calendar"
                        >
                            <Icons.CalendarIcon />
                        </Button>
                        
                        <Popover placement="bottom end">
                            <Calendar
                                value={selectedDate}
                                onChange={(date) => {
                                    setSelectedDate(date);
                                    setIsDialogOpen(false);
                                }}
                            />
                        </Popover>
                    </DialogTrigger> */}

                        {/* <DatePicker /> */}
                        <DialogTrigger>
                            <Button aria-label="Open calendar" variant="quiet">
                                <Icons.CalendarIcon />
                            </Button>
                            <Popover>
                                <Calendar
                                    className="p-4 rounded-xl"
                                    value={selectedDate}
                                    minValue={currentYearStart}
                                    onChange={(date) => {
                                        setSelectedDate(date);
                                    }}
                                />
                            </Popover>
                        </DialogTrigger>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-3 mt-2">
                {tasks.map((task) => (
                    <TaskRow
                        key={task.id}
                        task={task}
                        onStatusChange={handleStatusChange}
                        onDelete={handleDeleteTask}
                        onUpdate={handleUpdateTask}
                    />
                ))}
            </div>

            {tasks.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-foreground-muted p-8">
                    <p>No tasks for this day</p>
                </div>
            )}
        </section>
    );
};

interface TaskRowProps {
    task: Task;
    onStatusChange: (id: string, status: string) => void;
    onDelete: (id: string) => void;
    onUpdate: (id: string, newTitle: string) => void;
}

const TaskRow = ({ task, onStatusChange, onDelete, onUpdate }: TaskRowProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(task.title);

    const handleSave = () => {
        if (editValue.trim()) {
            onUpdate(task.id, editValue);
        } else {
            setEditValue(task.title); // Revert if empty
        }
        setIsEditing(false);
    };

    return (
        <div className="flex items-center gap-3 p-3 rounded-lg border border-border group hover:border-brand-500/50 transition-colors">
            {/* Task Title or Edit Input */}
            <div className="flex-1 font-medium text-foreground">
                {isEditing ? (
                    <TextField
                        value={editValue}
                        onChange={setEditValue}
                        onKeyDown={(e: any) => {
                            if (e.key === 'Enter') handleSave();
                            if (e.key === 'Escape') {
                                setEditValue(task.title);
                                setIsEditing(false);
                            }
                        }}
                        autoFocus
                        onBlur={handleSave}
                        aria-label="Edit task title"
                    />
                ) : (
                    <span onDoubleClick={() => setIsEditing(true)}>{task.title}</span>
                )}
            </div>

            {/* Status Select */}
            <div className="">
                <Select aria-label="Task Status">
                    {STATUS_OPTIONS.map((status) => (
                        <SelectItem key={status.id}>{status.name}</SelectItem>
                    ))}
                </Select>

                {/* <Select
                    aria-label="Task Status"
                    items={STATUS_OPTIONS}
                    selectedKey={task.status}
                    onSelectionChange={(key) => onStatusChange(task.id, key as string)}
                    className="w-full"
                >
                    {(item) => <SelectItem id={item.id}>{item.name}</SelectItem>}
                </Select> */}
            </div>

            {/* Action Menu */}
            <div className="relative flex items-center z-50">
                {/* <DialogTrigger>
                    <Button
                        variant="quiet"
                        className="p-1.5 text-foreground-muted hover:text-foreground"
                    >
                        <Icons.DotsHorizontalIcon className="w-5 h-5" />
                    </Button>
                    <Popover placement="bottom end">
                        {({ close }) => (
                            <div className="flex flex-col p-1 min-w-[120px]">
                                <Button
                                    variant="quiet"
                                    className="justify-start gap-2 h-auto py-1.5 px-2 text-sm font-normal text-foreground hover:bg-surface-raised"
                                    onPress={() => {
                                        setIsEditing(true);
                                        close();
                                    }}
                                >
                                    <Icons.Pencil1Icon className="w-4 h-4" />
                                    Edit
                                </Button>
                                <Button
                                    variant="quiet"
                                    className="justify-start gap-2 h-auto py-1.5 px-2 text-sm font-normal text-destructive hover:bg-destructive/10 hover:text-destructive"
                                    onPress={() => {
                                        onDelete(task.id);
                                        close();
                                    }}
                                >
                                    <Icons.TrashIcon className="w-4 h-4" />
                                    Delete
                                </Button>
                            </div>
                        )}
                    </Popover>
                </DialogTrigger> */}

                {/* <DialogTrigger>
                    <Button aria-label="Settings" variant="secondary">
                        <Icons.DotsHorizontalIcon className="w-5 h-5" />
                    </Button>
                    <Popover className="flex flex-col gap-2 p-4">
                        <Button className="bg-surface border-border flex items-center gap-2 justify-center">
                            <Icons.Pencil1Icon className="w-4 h-4" />
                            <span>Edit</span>
                        </Button>
                        <Button className="bg-surface border-border flex items-center gap-2 justify-center">
                            <Icons.TrashIcon className="w-4 h-4" />
                            <span>Delete</span>
                        </Button>
                    </Popover>
                </DialogTrigger> */}

                <MenuTrigger>
                    <Button aria-label="Actions" variant="quiet">
                        <Icons.DotsHorizontalIcon className="w-5 h-5" />
                    </Button>
                    <Menu>
                        <MenuItem onAction={() => alert('Edit')}>Edit</MenuItem>
                        <MenuItem onAction={() => alert('Delete')}>Delete</MenuItem>
                    </Menu>
                </MenuTrigger>
            </div>
        </div>
    );
};
