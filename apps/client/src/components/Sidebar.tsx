import React from "react";
import { Icons, Link } from "@daymark/ui";

interface SidebarItem {
    label: string;
    href: string;
    icon: React.ComponentType;
}

const items: SidebarItem[] = [
    {
        label: "Dashboard",
        href: "/",
        icon: Icons.DashboardIcon,
    },
    {
        label: "Tasks",
        href: "/task",
        icon: Icons.ListBulletIcon,
    },
    {
        label: "Settings",
        href: "/settings",
        icon: Icons.GearIcon,
    },
];

export const Sidebar = () => {
    return (
        <aside className="w-64 h-full bg-surface-raised border-r border-border flex flex-col">
            <div className="p-6">
                <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                    Daymark
                </h1>
            </div>

            <nav className="flex-1 px-4 py-2 space-y-1" aria-label="Main navigation">
                {items.map((item) => (
                    <Link
                        variant="muted"
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors"
                    // className={({ isActive }) =>
                    //     cn(
                    //         "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    //         isActive
                    //             ? "bg-brand-500/10 text-brand-500"
                    //             : "text-foreground-muted hover:bg-surface-overlay hover:text-foreground"
                    //     )
                    // }
                    >
                        <item.icon />
                        {item.label}
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-border">
                <div className="text-xs text-foreground-muted">
                    Daymark v0.1.0
                </div>
            </div>
        </aside>
    );
};
