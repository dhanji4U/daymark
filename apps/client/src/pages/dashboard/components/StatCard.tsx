import { cn } from "@daymark/ui";

interface StatCardProps {
    label: string;
    value: string | number;
    subtext?: string;
    className?: string;
}

export const StatCard = ({ label, value, subtext, className }: StatCardProps) => {
    return (
        <div className={cn("bg-surface-raised p-6 rounded-xl border border-border", className)}>
            <p className="text-sm font-medium text-foreground-muted">{label}</p>
            <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">{value}</span>
                {subtext && <span className="text-sm text-foreground-muted">{subtext}</span>}
            </div>
        </div>
    );
};
