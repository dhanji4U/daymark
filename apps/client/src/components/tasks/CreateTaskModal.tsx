import {
    Button,
    DateField,
    DatePicker,
    Dialog,
    DialogTrigger,
    Form,
    Heading,
    Icons,
    Modal,
    TextField
} from "@daymark/ui";
import { getToday } from "@daymark/core";
import { useState } from "react";
import { tasksApi } from "../../lib/api/tasks.api";

interface CreateTaskModalProps {
    onTaskCreated?: () => void;
}

export function CreateTaskModal({ onTaskCreated }: CreateTaskModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(data: any) {
        // e.preventDefault();
        setIsLoading(true);
        // const formData = new FormData(e.currentTarget);
        const title = data.title;
        const date = data.date;
        try {

            const response = await tasksApi.createTask({
                title,
                date,
                userId: "local"
            });
            console.log("response", response);

            if (response.ok) {
                setIsOpen(false);
                onTaskCreated?.();
            }
        } catch (error) {
            console.error("Failed to create task", error);
        } finally {
            setIsLoading(false);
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
        <DialogTrigger>
            <Button variant="quiet" aria-label="New Task">
                New Task
            </Button>
            <Modal>
                <Dialog>
                    <Heading slot="title" className="text-xl mt-0 text-foreground">Create Task</Heading>
                    <p className="text-sm text-muted">Enter your information to create a new task.</p>
                    <Form
                        action={formData => {
                            // console.log(formData);
                            let data = Object.fromEntries(formData) as any;
                            console.log(data);
                            handleSubmit(data);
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
                            <Button type="reset" slot="close" variant="secondary">Cancel</Button>
                            <Button type="submit" variant="primary">Submit</Button>
                        </div>
                    </Form>
                </Dialog>
            </Modal>
        </DialogTrigger>
    );
}
