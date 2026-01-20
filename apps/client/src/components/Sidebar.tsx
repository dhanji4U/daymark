import React from "react";
import { NavLink } from "react-router-dom";
import { cn, Icons } from "@daymark/ui";

interface SidebarItem {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
}

const items: SidebarItem[] = [
    {
        label: "Dashboard",
        href: "/",
        icon: Icons.DashboardIcon,
    },
    {
        label: "Tasks",
        href: "/tasks",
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
        <aside className="w-64 h-screen bg-surface-raised border-r border-border flex flex-col">
            <div className="p-6">
                <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                    <div className="w-6 h-6 bg-brand-500 rounded-sm" />
                    Daymark
                </h1>
            </div>

            <nav className="flex-1 px-4 py-2 space-y-1" aria-label="Main navigation">
                {items.map((item) => (
                    <NavLink
                        key={item.href}
                        to={item.href}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                                isActive
                                    ? "bg-brand-500/10 text-brand-500"
                                    : "text-foreground-muted hover:bg-surface-overlay hover:text-foreground"
                            )
                        }
                    >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                    </NavLink>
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
