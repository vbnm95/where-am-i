import { localProvider } from "@/lib/providers/local-provider";
import { supabaseProvider } from "@/lib/providers/supabase-provider";
import type { IncomeDataProvider } from "@/lib/types";

export type DataSource = "local" | "supabase";

export function getDataSource(): DataSource {
    const value = process.env.DATA_SOURCE?.toLowerCase();

    if (value === "supabase") {
        return "supabase";
    }

    return "local";
}

export function getIncomeDataProvider(): IncomeDataProvider {
    return getDataSource() === "supabase"
        ? supabaseProvider
        : localProvider;
}