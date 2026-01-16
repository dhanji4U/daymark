import * as React from "react";
import { DesktopSidebar } from "./DesktopSidebar";
import { MobileBottomTabs } from "./MobileBottomTabs";

export interface NavItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    badge?: string | number;
}

interface ResponsiveNavProps {
    items: NavItem[];
    activeItem?: string;
    onItemClick: (id: string) => void;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    children: React.ReactNode;
    mobileBreakpoint?: number;
}

/**
 * Responsive navigation wrapper that switches between
 * desktop sidebar and mobile bottom tabs based on viewport.
 */
export const ResponsiveNav: React.FC<ResponsiveNavProps> = ({
    items,
    activeItem,
    onItemClick,
    header,
    footer,
    children,
    mobileBreakpoint = 768,
}) => {
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < mobileBreakpoint);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, [mobileBreakpoint]);

    if (isMobile) {
        return (
            <div className="flex min-h-screen flex-col">
                <main className="flex-1 pb-16">{children}</main>
                <MobileBottomTabs
                    items={items}
                    activeItem={activeItem}
                    onItemClick={onItemClick}
                />
            </div>
        );
    }

    return (
        <div className="flex h-screen">
            <DesktopSidebar
                items={items}
                activeItem={activeItem}
                onItemClick={onItemClick}
                header={header}
                footer={footer}
            />
            <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
    );
};
