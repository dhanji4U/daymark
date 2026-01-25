import { Link } from "@daymark/ui";
import { NAVIGATION_ITEMS } from "../config/navigation";

export const Sidebar = () => {
    return (
        <aside className="w-64 h-full bg-surface flex flex-col">
            <div className="p-6">
                <h1 className="text-xl font-bold font-display tracking-tight flex items-center gap-2">
                    Daymark
                </h1>
            </div>

            <nav className="flex-1 px-4 py-2 space-y-1" aria-label="Main navigation">
                {NAVIGATION_ITEMS.map((item) => (
                    <Link
                        variant="muted"
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors"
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
