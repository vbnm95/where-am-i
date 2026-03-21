import type { IncomeRow } from "@/lib/types";

export function calculatePercentileFromRows(
    rows: IncomeRow[],
    income: number
): number | null {
    if (!rows.length) return null;

    const sorted = [...rows].sort((a, b) => a.income_min - b.income_min);
    const totalPeople = sorted.reduce(
        (sum, row) => sum + row.subscriber_count,
        0
    );

    if (totalPeople === 0) return null;

    if (income < sorted[0].income_min) {
        return 0;
    }

    for (let i = 0; i < sorted.length; i++) {
        const row = sorted[i];
        const lowerPeople = sorted
            .slice(0, i)
            .reduce((sum, r) => sum + r.subscriber_count, 0);

        const isLast = i === sorted.length - 1;

        // 최고 구간은 open-ended 성격이라 현재 UI 정책과 맞추기 위해
        // 해당 구간 시작점 이상이면 "하위 누적 비율"만 반환
        if (isLast && income >= row.income_min) {
            return Number(((lowerPeople / totalPeople) * 100).toFixed(2));
        }

        if (income >= row.income_min && income < row.income_max) {
            const span = row.income_max - row.income_min;
            const ratio = span > 0 ? (income - row.income_min) / span : 0;

            const percentile =
                ((lowerPeople + row.subscriber_count * ratio) / totalPeople) * 100;

            return Number(percentile.toFixed(2));
        }
    }

    return 100;
}