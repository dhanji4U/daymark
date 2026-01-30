import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import { Icons, Button } from "@daymark/ui";
import { Link, useLocation } from "react-router-dom";
import { NAVIGATION_ITEMS } from "../config/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MobileNavProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
}

export const MobileNav = ({ isOpen, onOpenChange }: MobileNavProps) => {
    const location = useLocation();

    return (
        <ModalOverlay
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            className={({ isEntering, isExiting }) => `
                fixed inset-0 z-50 bg-black/60 backdrop-blur-sm
                ${isEntering ? "animate-in fade-in duration-300" : ""}
                ${isExiting ? "animate-out fade-out duration-200" : ""}
            `}
        >
            <Modal
                className={({ isEntering, isExiting }) => `
                    fixed inset-y-0 left-0 w-[85%] max-w-sm bg-surface/80 backdrop-blur-3xl border-r border-white/10 shadow-2xl p-6 flex flex-col h-full
                    ${isEntering ? "animate-in slide-in-from-left duration-300 ease-out" : ""}
                    ${isExiting ? "animate-out slide-out-to-left duration-200 ease-in" : ""}
                `}
            >
                <Dialog className="outline-none flex-1 flex flex-col focus:outline-none">
                    {({ close }) => (
                        <>
                            <div className="flex items-center justify-between mb-8 pl-2">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded-lg bg-linear-to-br from-primary to-primary/50 flex items-center justify-center shadow-lg shadow-primary/20">
                                        <div className="h-4 w-4 bg-white rounded-sm" />
                                    </div>
                                    <h2 className="text-xl font-bold font-display tracking-tight text-white">Daymark</h2>
                                </div>
                                <Button variant="quiet" onPress={close} className="p-2 -mr-2 text-foreground-muted hover:text-foreground hover:bg-white/5 rounded-lg transition-colors">
                                    <Icons.Cross2Icon className="w-6 h-6" />
                                </Button>
                            </div>

                            <nav className="flex-1 space-y-2">
                                {NAVIGATION_ITEMS.map((item) => {
                                    const isActive = location.pathname === item.href;
                                    return (
                                        <Link
                                            key={item.href}
                                            to={item.href}
                                            onClick={close}
                                            className="block relative group"
                                        >
                                            <div className={cn(
                                                "relative flex items-center gap-4 px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 overflow-hidden",
                                                isActive
                                                    ? "text-primary bg-primary/10 shadow-inner"
                                                    : "text-foreground-muted hover:text-foreground hover:bg-white/5"
                                            )}>
                                                {isActive && (
                                                    <motion.div
                                                        layoutId="mobile-nav-active"
                                                        className="absolute inset-0 bg-primary/10 rounded-xl"
                                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                                    />
                                                )}

                                                <span className="relative z-10">
                                                    <item.icon className={cn("w-6 h-6", isActive ? "text-primary" : "text-foreground-muted group-hover:text-foreground transition-colors")} />
                                                </span>
                                                <span className="relative z-10">{item.label}</span>

                                                {isActive && (
                                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full shadow-[0_0_10px_purple]" />
                                                )}
                                            </div>
                                        </Link>
                                    );
                                })}
                            </nav>

                            <div className="mt-auto pt-6 border-t border-white/5">
                                <p className="text-sm text-foreground-muted/50 font-mono text-center">
                                    Daymark Mobile v0.1.0
                                </p>
                            </div>
                        </>
                    )}
                </Dialog>
            </Modal>
        </ModalOverlay>
    );
};
