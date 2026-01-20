import React, { useState } from 'react'
import {
    Button,
    Input,
    TaskItem,
    ScrollArea,
    Icons,
    Calendar,
    Popover,
    PopoverContent,
    PopoverTrigger,
    type Task
} from '@daymark/ui'

const TaskList = () => {
    // Mock Data
    const [tasks, setTasks] = useState<Task[]>([
        { id: '1', title: 'Implement task CRUD API', completed: true },
        { id: '2', title: 'Design task management UI', completed: false },
        { id: '3', title: 'Refactor backend structure', completed: false },
        { id: '4', title: 'Review authentication flow', completed: false },
        { id: '5', title: 'Write onboarding doc', completed: true },
        { id: '6', title: 'Fix login bug', completed: false },
        { id: '7', title: 'Update dependencies', completed: false },
    ])
    const [inputValue, setInputValue] = useState('')
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

    const formattedDate = selectedDate?.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    })

    const isToday = selectedDate?.toDateString() === new Date().toDateString()

    const handleToggle = (id: string, completed: boolean) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, completed } : t))
    }

    const handleDelete = (id: string) => {
        setTasks(prev => prev.filter(t => t.id !== id))
    }

    const handleEdit = (id: string) => {
        console.log('Edit task', id)
        // Placeholder for edit logic
    }

    const handleAddTask = () => {
        if (!inputValue.trim()) return
        const newTask: Task = {
            id: Date.now().toString(),
            title: inputValue,
            completed: false
        }
        setTasks(prev => [newTask, ...prev])
        setInputValue('')
    }

    const handlePreviousDay = () => {
        const newDate = new Date(selectedDate || new Date())
        newDate.setDate(newDate.getDate() - 1)
        setSelectedDate(newDate)
    }

    const handleNextDay = () => {
        const newDate = new Date(selectedDate || new Date())
        newDate.setDate(newDate.getDate() + 1)
        setSelectedDate(newDate)
    }

    return (
        <div className="min-h-screen bg-background flex flex-col items-center md:py-10 p-0">
            <div className="w-full md:max-w-2xl bg-surface md:rounded-xl shadow-none md:shadow-sm border-0 md:border md:border-border overflow-hidden min-h-screen md:min-h-0 flex flex-col">

                {/* Header / Date Navigation */}
                <div className="flex flex-col items-center py-6 border-b border-border relative shrink-0">
                    <div className="flex items-center gap-4 text-foreground">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-foreground-muted hover:text-foreground" onClick={handlePreviousDay}>
                            <Icons.ChevronLeftIcon className="w-5 h-5" />
                        </Button>

                        <Popover>
                            <PopoverTrigger asChild>
                                <div className="flex items-center gap-2 cursor-pointer group select-none">
                                    <span className="text-lg font-semibold tracking-tight">
                                        {isToday ? 'Today' : selectedDate?.toLocaleDateString('en-US', { weekday: 'long' })} · {formattedDate}
                                    </span>
                                    <Icons.ChevronRightIcon className="w-4 h-4 text-foreground-muted opacity-0 group-hover:opacity-100 transition-opacity rotate-90" />
                                </div>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="center">
                                <Calendar
                                    mode="single"
                                    selected={selectedDate}
                                    onSelect={setSelectedDate}
                                    initialFocus
                                />
                            </PopoverContent>
                        </Popover>

                        <Button variant="ghost" size="icon" className="h-8 w-8 text-foreground-muted hover:text-foreground" onClick={handleNextDay}>
                            <Icons.ChevronRightIcon className="w-5 h-5" />
                        </Button>

                        <div className="absolute right-6 hidden md:block">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" size="icon" className="h-9 w-9 text-foreground-muted border-border hover:bg-surface-raised">
                                        <Icons.CalendarIcon className="w-4 h-4" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="end">
                                    <Calendar
                                        mode="single"
                                        selected={selectedDate}
                                        onSelect={setSelectedDate}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>
                    <div className="flex items-center gap-6 mt-2 text-xs font-medium text-foreground-muted uppercase tracking-wider">
                        <span className="cursor-pointer hover:text-foreground-subtle transition-colors" onClick={handlePreviousDay}>Yesterday</span>
                        <span className="cursor-pointer hover:text-foreground-subtle transition-colors" onClick={handleNextDay}>Tomorrow</span>
                    </div>
                </div>

                {/* Task Input */}
                <div className="p-4 md:p-6 pb-2 shrink-0">
                    <div className="flex gap-3">
                        <Input
                            placeholder="Write a new task..."
                            className="h-12 md:h-11 text-base bg-background border-border focus:bg-surface transition-all shadow-sm placeholder:text-foreground-muted text-foreground"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                        />
                        <Button
                            className="h-12 md:h-11 px-6 bg-brand-500 hover:bg-brand-600 text-white font-medium shadow-sm active:scale-95 transition-all"
                            onClick={handleAddTask}
                        >
                            Add
                        </Button>
                    </div>
                </div>

                {/* Task List */}
                <div className="p-2 flex-1 relative">
                    <div className="absolute inset-0 p-2">
                        <ScrollArea className="h-full w-full pr-4">
                            <div className="flex flex-col gap-1 pb-20 md:pb-4">
                                {tasks.length === 0 ? (
                                    <div className="py-12 text-center text-foreground-muted text-sm">
                                        No tasks for today. Enjoy your calmness.
                                    </div>
                                ) : (
                                    tasks.map(task => (
                                        <TaskItem
                                            key={task.id}
                                            task={task}
                                            onToggle={handleToggle}
                                            onDelete={handleDelete}
                                            onEdit={handleEdit}
                                            className="py-4 md:py-3"
                                        />
                                    ))
                                )}
                            </div>
                        </ScrollArea>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default TaskList