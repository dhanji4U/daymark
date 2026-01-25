import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { Link, Icons, Button } from "@daymark/ui";
import { NAVIGATION_ITEMS } from "../config/navigation";

interface MobileNavProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
}

export const MobileNav = ({ isOpen, onOpenChange }: MobileNavProps) => {
    return (
        <ModalOverlay
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            className={({ isEntering, isExiting }) => `
                fixed inset-0 z-50 bg-black/50 backdrop-blur-sm
                ${isEntering ? "animate-in fade-in duration-200" : ""}
                ${isExiting ? "animate-out fade-out duration-200" : ""}
            `}
        >
            <Modal
                className={({ isEntering, isExiting }) => `
                    fixed inset-y-0 left-0 w-3/4 max-w-sm bg-surface border-r border-border shadow-2xl p-6 flex flex-col h-full
                    ${isEntering ? "animate-in slide-in-from-left duration-300 ease-out" : ""}
                    ${isExiting ? "animate-out slide-out-to-left duration-200 ease-in" : ""}
                `}
            >
                <Dialog className="outline-none flex-1 flex flex-col">
                    {({ close }) => (
                        <>
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-xl font-bold font-display tracking-tight">Daymark</h2>
                                <Button variant="quiet" onPress={close}>
                                    <Icons.Cross2Icon className="w-6 h-6 text-foreground-muted hover:text-foreground" />
                                </Button>
                            </div>

                            <nav className="flex-1 space-y-2">
                                {NAVIGATION_ITEMS.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className="flex items-center gap-4 px-4 py-3 text-lg font-medium text-foreground-muted hover:text-foreground rounded-lg hover:bg-surface-raised transition-colors"
                                        onPress={close}
                                    >
                                        <item.icon className="w-6 h-6" />
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>

                            <div className="mt-auto pt-6 border-t border-border">
                                <p className="text-sm text-foreground-subtle">
                                    Daymark v0.1.0
                                </p>
                            </div>
                        </>
                    )}
                </Dialog>
            </Modal>
        </ModalOverlay>
    );
};
