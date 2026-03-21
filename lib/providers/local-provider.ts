import { calculatePercentileFromRows } from "@/lib/income-analysis";
import {
    getLatestLocalYear,
    incomeDistribution,
} from "@/lib/income-data";
import type { IncomeDataProvider, IncomeRow } from "@/lib/types";

function getLocalDistribution(ageGroup: string): IncomeRow[] {
    const latestYear = getLatestLocalYear();
    if (latestYear === null) return [];

    return incomeDistribution
        .filter(
            (row) => row.year === latestYear && row.age_group === ageGroup
        )
        .sort((a, b) => a.income_min - b.income_min);
}

export const localProvider: IncomeDataProvider = {
    async getDistribution(ageGroup) {
        return getLocalDistribution(ageGroup);
    },

    async getPercentile(ageGroup, income) {
        const rows = getLocalDistribution(ageGroup);
        return calculatePercentileFromRows(rows, income);
    },
};