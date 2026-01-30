interface StatCardProps {
    label: string;
    value: string;
    subtext?: string;
}

export function StatCard({ label, value, subtext }: StatCardProps) {
    return (
        <section className="group p-4 md:p-6 rounded-2xl border border-white/5 bg-surface/30 backdrop-blur-lg hover:bg-surface/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 h-full">
            <p className="text-sm font-medium text-foreground-muted uppercase tracking-wider">{label}</p>
            <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-bold text-white tracking-tight group-hover:text-primary transition-colors duration-300">{value}</span>
                {subtext && <span className="text-sm text-foreground-muted font-light">{subtext}</span>}
            </div>
        </section>
    )
}