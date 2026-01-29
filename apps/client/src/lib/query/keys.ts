export const queryKeys = {
    tasks: {
        all: ["tasks"] as const,
        byDate: (date: string) => ["tasks", date] as const,
    },
    consistency: {
        year: (year: number) => ["consistency", year] as const,
    },
};
