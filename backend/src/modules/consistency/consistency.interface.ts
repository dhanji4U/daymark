export interface ConsistencyData {
    date: string;
    count: number;
    total: number;
    level: 0 | 1 | 2 | 3 | 4;
}

export interface IConsistencyService {
    getConsistencyData(year: number): Promise<ConsistencyData[]>;
}
