import { NextResponse } from "next/server";
import { getIncomeDataProvider } from "@/lib/data-source";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const age_group = searchParams.get("age_group");

    if (!age_group) {
        return NextResponse.json(
            { error: "age_group is required" },
            { status: 400 }
        );
    }

    try {
        const provider = getIncomeDataProvider();
        const data = await provider.getDistribution(age_group);

        return NextResponse.json(data);
    } catch (error) {
        console.error("Distribution API error:", error);

        const message =
            error instanceof Error
                ? error.message
                : "Failed to load distribution";

        return NextResponse.json({ error: message }, { status: 500 });
    }
}