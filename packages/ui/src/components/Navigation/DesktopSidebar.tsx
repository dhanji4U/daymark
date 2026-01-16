import * as React from "react";
import { cn } from "../../lib/utils";
import type { NavItem } from "./ResponsiveNav";

interface DesktopSidebarProps {
    items: NavItem[];
    activeItem?: string;
    onItemClick: (id: string) => void;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
    items,
    activeItem,
    onItemClick,
    header,
    footer,
    className,
}) => {
    return (
        <aside
            className={cn(
                "flex h-full w-64 flex-col border-r bg-background/95 backdrop-blur-sm",
                className
            )}
        >
            {/* Header */}
            {header && (
                <div className="flex h-16 items-center border-b px-6">
                    {header}
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4">
                <ul className="space-y-1">
                    {items.map((item) => {
                        const isActive = activeItem === item.id;
                        return (
                            <li key={item.id}>
                                <button
                                    onClick={() => onItemClick(item.id)}
                                    className={cn(
                                        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                                        isActive
                                            ? "bg-primary text-primary-foreground shadow-md"
                                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                    )}
                                >
                                    {item.icon && (
                                        <span className="h-5 w-5 shrink-0">{item.icon}</span>
                                    )}
                                    <span>{item.label}</span>
                                    {item.badge && (
                                        <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                                            {item.badge}
                                        </span>
                                    )}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer */}
            {footer && (
                <div className="border-t p-4">
                    {footer}
                </div>
            )}
        </aside>
    );
};
