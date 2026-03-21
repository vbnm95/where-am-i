import { getSupabaseClient } from "@/lib/supabase";
import type { IncomeDataProvider, IncomeRow } from "@/lib/types";

async function getLatestSupabaseYear(): Promise<number | null> {
    const supabase = getSupabaseClient();
    const table = (supabase as any).from("income_distribution");

    const { data, error } = await table
        .select("year")
        .order("year", { ascending: false })
        .limit(1)
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return (data as { year?: number } | null)?.year ?? null;
}

export const supabaseProvider: IncomeDataProvider = {
    async getDistribution(ageGroup) {
        const supabase = getSupabaseClient();
        const table = (supabase as any).from("income_distribution");
        const latestYear = await getLatestSupabaseYear();

        if (latestYear === null) return [];

        const { data, error } = await table
            .select("year, age_group, income_min, income_max, subscriber_count")
            .eq("year", latestYear)
            .eq("age_group", ageGroup)
            .order("income_min", { ascending: true });

        if (error) {
            throw new Error(error.message);
        }

        return ((data ?? []) as IncomeRow[]);
    },

    async getPercentile(ageGroup, income) {
        const supabase = getSupabaseClient();

        const { data, error } = await (supabase as any).rpc("calculate_percentile", {
            target_age: ageGroup,
            my_income: income,
        });

        if (error) {
            throw new Error(error.message);
        }

        if (data === null || data === undefined) {
            return null;
        }

        return typeof data === "number" ? data : Number(data);
    },
};