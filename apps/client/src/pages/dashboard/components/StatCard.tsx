interface StatCardProps {
    label: string;
    value: string;
    subtext?: string;
}

export function StatCard({ label, value, subtext }: StatCardProps) {
    return (
        <section className="p-4 md:p-6 bg-surface-raised rounded-xl border border-border h-full">
            <p className="text-sm font-medium text-foreground-muted">{label}</p>
            <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">{value}</span>
                {subtext && <span className="text-sm text-foreground-muted">{subtext}</span>}
            </div>
        </section>
    )
}