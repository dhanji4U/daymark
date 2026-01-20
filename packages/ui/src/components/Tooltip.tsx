import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { ReactNode } from "react";
import { cn } from "../lib/utils";

export interface TooltipProps {
    children: ReactNode;
    content: ReactNode;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    delayDuration?: number;
    className?: string;
}

/**
 * Simple Tooltip wrapper around Radix UI Tooltip.
 * 
 * Usage:
 * <Tooltip content="Helpful text">
 *   <button>Hover me</button>
 * </Tooltip>
 */
export const Tooltip = ({
    children,
    content,
    side = "top",
    align = "center",
    sideOffset = 4,
    delayDuration = 200,
    className,
}: TooltipProps) => {
    return (
        <TooltipPrimitive.Provider delayDuration={delayDuration}>
            <TooltipPrimitive.Root>
                <TooltipPrimitive.Trigger asChild>
                    {children}
                </TooltipPrimitive.Trigger>
                <TooltipPrimitive.Portal>
                    <TooltipPrimitive.Content
                        side={side}
                        align={align}
                        sideOffset={sideOffset}
                        className={cn(
                            "z-50 px-3 py-1.5 text-sm",
                            "bg-neutral-800 text-foreground",
                            "rounded-md shadow-md border border-border",
                            "animate-in fade-in-0 zoom-in-95",
                            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
                            "data-[side=bottom]:slide-in-from-top-2",
                            "data-[side=left]:slide-in-from-right-2",
                            "data-[side=right]:slide-in-from-left-2",
                            "data-[side=top]:slide-in-from-bottom-2",
                            className
                        )}
                    >
                        {content}
                        <TooltipPrimitive.Arrow className="fill-neutral-800" />
                    </TooltipPrimitive.Content>
                </TooltipPrimitive.Portal>
            </TooltipPrimitive.Root>
        </TooltipPrimitive.Provider>
    );
};

// Re-export primitives for advanced use cases
export {
    TooltipPrimitive as TooltipRoot,
};
