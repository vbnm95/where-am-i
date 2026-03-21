export type IncomeRow = {
    year: number;
    age_group: string;
    income_min: number;
    income_max: number;
    subscriber_count: number;
};

export interface IncomeDataProvider {
    getDistribution(ageGroup: string): Promise<IncomeRow[]>;
    getPercentile(ageGroup: string, income: number): Promise<number | null>;
}