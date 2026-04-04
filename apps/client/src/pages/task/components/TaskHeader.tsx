import { motion } from "framer-motion";
import { Button, Calendar, Popover, Icons, DialogTrigger, Dialog } from "@daymark/ui";
import { getToday, CalendarDate, formatMonth } from "@daymark/core";

interface TaskHeaderProps {
    selectedDate: CalendarDate;
    onDateChange: (date: CalendarDate) => void;
    onPrevDay: () => void;
    onNextDay: () => void;
}

export const TaskHeader = ({ selectedDate, onDateChange, onPrevDay, onNextDay }: TaskHeaderProps) => {
    const day = selectedDate.day;
    const month = formatMonth(selectedDate);

    const today = getToday();
    const isToday = selectedDate.toString() === today.toString();

    return (
        <header className="mb-16 flex items-baseline justify-between select-none">
            <div className="flex flex-col">
                <div className="flex items-baseline gap-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-8xl md:text-9xl font-display font-bold tracking-tighter text-foreground leading-[0.8]"
                    >
                        <span className="block">{day}</span>
                    </motion.h1>
                    <span className="text-4xl md:text-5xl font-display font-medium tracking-normal opacity-50 self-end mb-2 md:mb-4">{month}</span>
                </div>
                {isToday && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-foreground-muted uppercase tracking-[0.2em] text-sm mt-4 ml-1 font-medium"
                    >
                        Today's Rituals
                    </motion.div>
                )}
                <p className="mt-3 ml-1 text-xs text-foreground-muted">
                    Shortcuts: Cmd/Ctrl+N new task, Cmd/Ctrl+Arrow keys change day, Cmd/Ctrl+, settings
                </p>
            </div>

            {/* Navigation: Minimal Arrows */}
            <div className="flex items-center gap-4 relative top-2">
                <button
                    onClick={onPrevDay}
                    className="p-2 text-foreground-muted hover:text-primary transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded-full"
                    aria-label="Previous day"
                >
                    <Icons.ChevronLeftIcon className="w-6 h-6" />
                </button>
                <button
                    onClick={onNextDay}
                    className="p-2 text-foreground-muted hover:text-primary transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded-full"
                    aria-label="Next day"
                >
                    <Icons.ChevronRightIcon className="w-6 h-6" />
                </button>

                {/* Calendar Trigger */}
                <DialogTrigger>
                    <Button aria-label="Open calendar" variant="quiet" className="text-foreground-muted hover:text-primary p-2">
                        <Icons.CalendarIcon className="w-5 h-5" />
                    </Button>
                    <Popover>
                        <Dialog className="p-0 outline-none">
                            {({ close }) => (
                                <Calendar
                                    className="p-4"
                                    value={selectedDate}
                                    onChange={(date) => {
                                        onDateChange(date);
                                        close();
                                    }}
                                />
                            )}
                        </Dialog>
                    </Popover>
                </DialogTrigger>
            </div>
        </header>
    );
};
