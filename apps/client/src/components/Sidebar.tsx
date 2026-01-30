import { Link, useLocation } from "react-router-dom";
import { NAVIGATION_ITEMS } from "../config/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Sidebar = () => {
    const location = useLocation();

    return (
        <aside className="w-64 h-full flex flex-col border-r border-white/5 bg-surface/30 backdrop-blur-2xl relative">
            {/* Subtle background gradient glow */}
            <div className="absolute top-0 left-0 w-full h-96 bg-primary/5 blur-3xl pointer-events-none" />

            <div className="p-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-3"
                >
                    <div className="h-8 w-8 rounded-lg bg-linear-to-br from-primary to-primary/50 flex items-center justify-center shadow-lg shadow-primary/20">
                        {/* Simple Logo Placeholder */}
                        <div className="h-4 w-4 bg-white rounded-sm" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">Daymark</span>
                </motion.div>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2 relative z-10">
                {NAVIGATION_ITEMS.map((item) => {
                    const isActive = location.pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className="block relative group"
                        >
                            <div className={cn(
                                "relative flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 overflow-hidden",
                                isActive
                                    ? "text-primary bg-primary/10 shadow-inner"
                                    : "text-foreground-muted hover:text-foreground hover:bg-white/5"
                            )}>
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute inset-0 bg-primary/10 rounded-xl"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}

                                <span className="relative z-10">
                                    <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-foreground-muted group-hover:text-foreground transition-colors")} />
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

            <div className="p-6 border-t border-white/5 relative z-10">
                <div className="text-xs font-mono text-foreground-muted/50 text-center">
                    v0.1.0-beta
                </div>
            </div>
        </aside>
    );
};
