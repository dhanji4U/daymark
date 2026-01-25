import { Modal, Dialog, Heading, Button } from "@daymark/ui";

interface DeleteTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (closeModal: () => void) => void;
}

export const DeleteTaskModal = ({ isOpen, onClose, onConfirm }: DeleteTaskModalProps) => {
    if (!isOpen) return null;

    return (
        <Modal isOpen={true} onOpenChange={(open) => !open && onClose()}>
            <Dialog role="alertdialog" className="outline-none">
                {({ close }) => (
                    <div className="flex flex-col gap-6 font-body">
                        <Heading slot="title" className="text-2xl font-semibold font-display text-foreground">
                            Delete Task?
                        </Heading>
                        <p className="text-foreground-muted text-lg">
                            This will permanently remove this ritual from your history.
                        </p>
                        <div className="flex justify-end gap-4 mt-2">
                            <Button
                                variant="secondary"
                                onPress={close}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="destructive"
                                onPress={() => onConfirm(close)}
                                autoFocus
                            >
                                Delete
                            </Button>
                        </div>
                    </div>
                )}
            </Dialog>
        </Modal>
    );
};
