"use client";

import { useMemo, useState } from "react";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Cell,
} from "recharts";

type IncomeRow = {
    year: number;
    age_group: string;
    income_min: number;
    income_max: number;
    subscriber_count: number;
};

const AGE_GROUPS = [
    "20~24세",
    "25~29세",
    "30~34세",
    "35~39세",
    "40~44세",
    "45~49세",
    "50~54세",
    "55~59세",
    "60세이상",
];

const TOP_BUCKET_NOTICE = "월 소득 610만원 이상은 최고 소득 구간 입니다.";

function formatNumberInput(value: string) {
    const numeric = value.replace(/\D/g, "");
    if (!numeric) return "";
    return Number(numeric).toLocaleString("ko-KR");
}

function parseNumberInput(value: string) {
    const numeric = value.replace(/,/g, "");
    return numeric ? Number(numeric) : 0;
}

function formatWon(value: number) {
    return `${value.toLocaleString("ko-KR")}원`;
}

function formatRangeLabel(row: IncomeRow) {
    const min = Math.round(row.income_min / 10000);

    if (row.income_max >= 999999999) {
        return `${min}만+`;
    }

    const max = Math.round(row.income_max / 10000);
    return `${min}~${max}만`;
}

export default function IncomeAnalyzer() {
    const [age, setAge] = useState("40~44세");
    const [incomeDisplay, setIncomeDisplay] = useState("4,250,000");
    const [analyzedIncome, setAnalyzedIncome] = useState<number | null>(null);
    const [data, setData] = useState<IncomeRow[]>([]);
    const [percentile, setPercentile] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const highestBucket = useMemo(() => {
        if (!data.length) return null;
        return data.reduce((prev, curr) =>
            curr.income_max > prev.income_max ? curr : prev
        );
    }, [data]);

    const isTopBucket =
        analyzedIncome !== null &&
        highestBucket !== null &&
        analyzedIncome >= highestBucket.income_min;

    const displayPercentile = useMemo(() => {
        if (percentile === null) return null;
        if (!highestBucket || !isTopBucket) return percentile;

        const lowerPeople = data
            .filter((d) => d.income_max < highestBucket.income_min)
            .reduce((sum, d) => sum + d.subscriber_count, 0);

        const totalPeople = data.reduce((sum, d) => sum + d.subscriber_count, 0);

        if (totalPeople === 0) return percentile;

        return Number(((lowerPeople / totalPeople) * 100).toFixed(2));
    }, [data, highestBucket, isTopBucket, percentile]);

    const effectiveIncome =
        isTopBucket && highestBucket ? highestBucket.income_min : analyzedIncome;

    const chartData = useMemo(() => {
        return [...data]
            .sort((a, b) => a.income_min - b.income_min)
            .map((row) => ({
                ...row,
                label: formatRangeLabel(row),
                isMine:
                    effectiveIncome !== null &&
                    effectiveIncome >= row.income_min &&
                    effectiveIncome < row.income_max,
            }))
            .reverse();
    }, [data, effectiveIncome]);

    const handleSubmit = async () => {
        try {
            setLoading(true);
            setError(null);

            const safeIncome = parseNumberInput(incomeDisplay);
            setAnalyzedIncome(safeIncome);

            const [distRes, percRes] = await Promise.all([
                fetch(`/api/distribution?age_group=${encodeURIComponent(age)}`),
                fetch("/api/percentile", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        age_group: age,
                        income: safeIncome,
                    }),
                }),
            ]);

            if (!distRes.ok) {
                throw new Error("소득 분포 데이터를 불러오지 못했습니다.");
            }

            if (!percRes.ok) {
                throw new Error("퍼센타일 계산에 실패했습니다.");
            }

            const distData = await distRes.json();
            const percData = await percRes.json();

            setData(distData);
            setPercentile(percData.percentile);
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "분석 중 오류가 발생했습니다.";
            setError(message);
            setData([]);
            setPercentile(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="grid items-start gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
                <div className="space-y-6">
                    <div>
                        <div className="mb-2 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                            Income Position Analysis
                        </div>
                        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                            Where Am I
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            동일 연령대 기준으로 월 소득 위치를 분석합니다.
                        </p>
                    </div>

                    <div>
                        <label className="mb-3 block text-sm font-semibold text-slate-800">
                            연령 선택
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {AGE_GROUPS.map((group) => (
                                <button
                                    key={group}
                                    type="button"
                                    onClick={() => setAge(group)}
                                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${age === group
                                            ? "bg-blue-700 text-white"
                                            : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                                        }`}
                                >
                                    {group}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="income"
                            className="mb-3 block text-sm font-semibold text-slate-800"
                        >
                            월 소득
                        </label>
                        <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                            <input
                                id="income"
                                inputMode="numeric"
                                value={incomeDisplay}
                                onChange={(e) => setIncomeDisplay(formatNumberInput(e.target.value))}
                                className="w-full bg-transparent text-3xl font-semibold tracking-tight text-slate-900 outline-none md:text-[2rem]"
                                placeholder="예: 4,250,000"
                            />
                            <span className="ml-3 shrink-0 text-sm font-medium text-slate-500">
                                원
                            </span>
                        </div>
                    </div>

                    <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
                        {TOP_BUCKET_NOTICE}
                    </p>

                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={loading}
                        className="w-full rounded-2xl bg-blue-700 px-4 py-4 text-lg font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                    >
                        {loading ? "분석 중..." : "분석하기"}
                    </button>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                        <p className="font-semibold text-slate-900">기준 데이터</p>
                        <p>「국민연금통계」 국민연금공단, 2024</p>
                        <p>국가통계포털(KOSIS) 공개 데이터를 기반으로 계산합니다.</p>
                    </div>
                </div>

                <div className="space-y-6">
                    {error && (
                        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    {displayPercentile !== null && analyzedIncome !== null && (
                        <div className="rounded-3xl bg-slate-900 p-6 text-white">
                            <p className="text-sm text-slate-300">분석 결과</p>
                            <h3 className="mt-2 text-3xl font-bold md:text-4xl">
                                상위 {(100 - displayPercentile).toFixed(1)}%
                                {isTopBucket ? " 이내" : ""}
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-300">
                                입력한 월 소득 {formatWon(analyzedIncome)}원 기준 결과입니다.
                            </p>

                            {isTopBucket && (
                                <p className="mt-4 rounded-2xl bg-white/10 px-4 py-3 text-sm text-slate-100">
                                    최고 소득 구간은 개방형 구간이므로, 해당 구간 내부의 세부 순위는
                                    별도로 추정하지 않고 하위 누적 비율까지만 표시합니다.
                                </p>
                            )}
                        </div>
                    )}

                    <div className="rounded-3xl border border-slate-200 p-5 md:p-6">
                        <div className="mb-4">
                            <h3 className="text-lg font-semibold text-slate-900">소득 분포</h3>
                            <p className="mt-1 text-sm text-slate-600">
                                선택한 연령대의 소득 구간별 가입자 수입니다.
                            </p>
                        </div>

                        {chartData.length > 0 ? (
                            <div className="h-[420px] md:h-[520px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={chartData}
                                        layout="vertical"
                                        margin={{ top: 8, right: 24, left: 8, bottom: 8 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                        <XAxis
                                            type="number"
                                            tickFormatter={(value) => Number(value).toLocaleString("ko-KR")}
                                            tick={{ fontSize: 12 }}
                                        />
                                        <YAxis
                                            type="category"
                                            dataKey="label"
                                            width={92}
                                            tick={{ fontSize: 12 }}
                                        />
                                        <Tooltip
                                            formatter={(value: number) => [
                                                `${Number(value).toLocaleString("ko-KR")}명`,
                                                "가입자 수",
                                            ]}
                                        />
                                        <Bar dataKey="subscriber_count" radius={[0, 999, 999, 0]}>
                                            {chartData.map((entry) => (
                                                <Cell
                                                    key={`${entry.label}-${entry.income_min}`}
                                                    fill={entry.isMine ? "#2563eb" : "#93c5fd"}
                                                />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        ) : (
                            <div className="rounded-2xl bg-slate-50 px-4 py-16 text-center text-sm text-slate-500">
                                연령대와 월 소득을 입력한 뒤 분석하기를 눌러 주세요.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}