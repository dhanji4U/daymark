import * as React from "react";
import { useTranslation, activityRepository, type Activity } from "@daymark/core";
import {
    ResponsiveNav,
    Heatmap,
    Button,
    LanguageSwitcher,
    type NavItem,
    type HeatmapData,
} from "@daymark/ui";

// Icons as simple SVG components
const HomeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
);

const ActivityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
);

const SettingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const App: React.FC = () => {
    const { t } = useTranslation();
    const [activeItem, setActiveItem] = React.useState("home");
    const [heatmapData, setHeatmapData] = React.useState<HeatmapData[]>([]);

    // Load heatmap data on mount
    React.useEffect(() => {
        // Initialize DB and load data
        activityRepository.init().then(() => {
            loadHeatmap();
        });
    }, []);

    const loadHeatmap = async () => {
        try {
            const activities = await activityRepository.getHeatmapData();
            setHeatmapData(activities);
        } catch (error) {
            console.error("Failed to load heatmap:", error);
        }
    };

    const handleLogActivity = async () => {
        try {
            const today = new Date().toISOString().split("T")[0];
            if (!today) return;

            // Allow multiple logs per day (incrementing) or just set to 1 for MVP
            // For this MVP, we'll just log an activity count of 5 for today
            await activityRepository.save(today, 5);
            await loadHeatmap(); // Refresh data
        } catch (error) {
            console.error("Failed to log activity:", error);
        }
    };

    const navItems: NavItem[] = [
        { id: "home", label: t("nav.home"), icon: <HomeIcon /> },
        { id: "activity", label: t("nav.activity"), icon: <ActivityIcon /> },
        { id: "settings", label: t("nav.settings"), icon: <SettingsIcon /> },
    ];

    const header = (
        <h1 className="text-xl font-bold bg-linear-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
            Daymark
        </h1>
    );

    const footer = <LanguageSwitcher className="w-full" />;

    return (
        <ResponsiveNav
            items={navItems}
            activeItem={activeItem}
            onItemClick={setActiveItem}
            header={header}
            footer={footer}
        >
            <div className="p-6 lg:p-8">
                {activeItem === "home" && (
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">
                                {t("nav.dashboard")}
                            </h2>
                            <p className="mt-2 text-muted-foreground">
                                Track your daily progress and stay consistent.
                            </p>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                                <h3 className="text-sm font-medium text-muted-foreground">
                                    Total Days
                                </h3>
                                <p className="mt-2 text-3xl font-bold">{heatmapData.length}</p>
                            </div>
                            <div className="rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                                <h3 className="text-sm font-medium text-muted-foreground">
                                    Current Streak
                                </h3>
                                <p className="mt-2 text-3xl font-bold text-emerald-500">
                                    {/* Placeholder for streak calc logic */}
                                    {heatmapData.length > 0 ? "Active" : "0"}
                                </p>
                            </div>
                            <div className="rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                                <h3 className="text-sm font-medium text-muted-foreground">
                                    Best Streak
                                </h3>
                                <p className="mt-2 text-3xl font-bold">-</p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-3">
                            <Button size="lg" onClick={handleLogActivity}>Log Today's Activity</Button>
                            <Button variant="outline" size="lg" onClick={() => setActiveItem('activity')}>
                                View History
                            </Button>
                        </div>
                    </div>
                )}

                {activeItem === "activity" && (
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">
                                {t("activity.title")}
                            </h2>
                            <p className="mt-2 text-muted-foreground">
                                {t("activity.contributions", { count: heatmapData.reduce((sum, d) => sum + d.count, 0) })}
                            </p>
                        </div>

                        <div className="rounded-xl border bg-card p-6 shadow-sm overflow-x-auto">
                            {heatmapData.length > 0 ? (
                                <Heatmap data={heatmapData} />
                            ) : (
                                <div className="py-8 text-center text-muted-foreground">
                                    {t("activity.noData")}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeItem === "settings" && (
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight">
                                {t("settings.title")}
                            </h2>
                        </div>

                        <div className="max-w-md space-y-6">
                            <div className="rounded-xl border bg-card p-6 shadow-sm">
                                <h3 className="text-lg font-semibold">{t("settings.language")}</h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Choose your preferred language
                                </p>
                                <div className="mt-4">
                                    <LanguageSwitcher />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </ResponsiveNav>
    );
};

export default App;
