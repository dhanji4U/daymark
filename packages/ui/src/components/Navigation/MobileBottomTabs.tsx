import * as React from "react";
import { cn } from "../../lib/utils";
import type { NavItem } from "./ResponsiveNav";

interface MobileBottomTabsProps {
    items: NavItem[];
    activeItem?: string;
    onItemClick: (id: string) => void;
    className?: string;
}

export const MobileBottomTabs: React.FC<MobileBottomTabsProps> = ({
    items,
    activeItem,
    onItemClick,
    className,
}) => {
    // Limit to 5 items for mobile UX best practices
    const visibleItems = items.slice(0, 5);

    return (
        <nav
            className={cn(
                "fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-md safe-area-pb",
                className
            )}
        >
            <ul className="flex h-16 items-center justify-around px-2">
                {visibleItems.map((item) => {
                    const isActive = activeItem === item.id;
                    return (
                        <li key={item.id} className="flex-1">
                            <button
                                onClick={() => onItemClick(item.id)}
                                className={cn(
                                    "flex w-full flex-col items-center justify-center gap-1 py-2 transition-all duration-200",
                                    isActive
                                        ? "text-primary"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {item.icon && (
                                    <span
                                        className={cn(
                                            "h-6 w-6 transition-transform duration-200",
                                            isActive && "scale-110"
                                        )}
                                    >
                                        {item.icon}
                                    </span>
                                )}
                                <span
                                    className={cn(
                                        "text-xs font-medium",
                                        isActive && "font-semibold"
                                    )}
                                >
                                    {item.label}
                                </span>
                                {item.badge && (
                                    <span className="absolute -top-1 right-1/4 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                                        {item.badge}
                                    </span>
                                )}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};
