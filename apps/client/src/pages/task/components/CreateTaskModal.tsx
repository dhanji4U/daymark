import { useState, useEffect } from "react";
import {
    Button,
    DateField,
    DatePicker,
    Dialog,
    Form,
    Heading,
    Icons,
    Modal,
    TextField
} from "@daymark/ui";
import { getToday } from "@daymark/core";
import { useCreateTask } from "@/features/tasks/queries";

interface CreateTaskModalProps {
    onTaskCreated?: () => void;
}

export function CreateTaskModal({ onTaskCreated }: CreateTaskModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const createTaskMutation = useCreateTask();
    const isLoading = createTaskMutation.isPending;

    // Close modal when mutation succeeds
    useEffect(() => {
        if (createTaskMutation.isSuccess) {
            setIsOpen(false);
            onTaskCreated?.();
            createTaskMutation.reset(); // Reset mutation state for next use
        }
    }, [createTaskMutation.isSuccess, onTaskCreated, createTaskMutation]);

    async function handleSubmit(data: any) {
        const title = data.title;
        const date = data.date;

        try {
            await createTaskMutation.mutateAsync({ title, date, userId: "local" });
            // Modal close is now handled by useEffect above
        } catch (error) {
            console.error("Task creation failed:", error);
        }
    }

    return (
        // <DialogTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
        //     {children}
        //     <Modal>
        //         <Form onSubmit={handleSubmit} className="flex flex-col gap-4">
        //             <div className="flex flex-col gap-1">
        //                 <h2 className="text-xl font-semibold leading-none tracking-tight">Create Task</h2>
        //                 <p className="text-sm text-foreground-muted">Add a new task to your day.</p>
        //             </div>

        //             <div className="space-y-4">
        //                 <TextField
        //                     name="title"
        //                     label="Task"
        //                     placeholder="What needs to be done?"
        //                     autoFocus
        //                     isRequired
        //                     className="w-full"
        //                 />
        //                 <DateField
        //                     name="date"
        //                     label="Date"
        //                     defaultValue={getToday()}
        //                     isRequired
        //                     className="w-full"
        //                 />
        //             </div>

        //             <div className="flex justify-end gap-2 mt-4">
        //                 <Button variant="secondary" onPress={() => setIsOpen(false)}>
        //                     Cancel
        //                 </Button>
        //                 <Button type="submit" variant="primary" isDisabled={isLoading}>
        //                     {isLoading ? "Creating..." : "Create Task"}
        //                 </Button>
        //             </div>
        //         </Form>
        //     </Modal>
        // </DialogTrigger>
        <>
            <Button variant="quiet" aria-label="New Task" onPress={() => setIsOpen(true)}>
                New Task
            </Button>
            <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
                <Dialog>
                    <Heading slot="title" className="text-xl mt-0 text-foreground">Create Task</Heading>
                    <p className="text-sm text-muted">Enter your information to create a new task.</p>
                    <Form
                        action={async (formData) => {
                            let data = Object.fromEntries(formData) as any;
                            await handleSubmit(data);
                        }}
                        className="py-4">

                        <TextField
                            autoFocus
                            name="title"
                            label="Title"
                            placeholder="What needs to be done?"
                            isRequired
                        />

                        <DatePicker
                            label="Date"
                            name="date"
                            minValue={getToday()}
                            defaultValue={getToday()}
                            isRequired
                        />

                        <div className="flex gap-2 self-end">
                            <Button type="reset" slot="close" variant="secondary" onPress={() => setIsOpen(false)}>Cancel</Button>
                            <Button type="submit" variant="primary" isDisabled={isLoading}>
                                {isLoading ? "Creating..." : "Submit"}
                            </Button>
                        </div>
                    </Form>
                </Dialog>
            </Modal>
        </>
    );
}
