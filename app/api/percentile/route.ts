import { NextResponse } from "next/server";
import { getIncomeDataProvider } from "@/lib/data-source";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const age_group = body.age_group;
        const income = Number(body.income);

        if (!age_group || Number.isNaN(income)) {
            return NextResponse.json(
                { error: "age_group and valid income are required" },
                { status: 400 }
            );
        }

        const provider = getIncomeDataProvider();
        const percentile = await provider.getPercentile(age_group, income);

        return NextResponse.json({ percentile });
    } catch (error) {
        console.error("Percentile API error:", error);

        const message =
            error instanceof Error
                ? error.message
                : "Internal server error";

        return NextResponse.json({ error: message }, { status: 500 });
    }
}