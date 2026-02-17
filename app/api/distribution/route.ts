import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const age_group = searchParams.get("age_group");

    if (!age_group) {
        return NextResponse.json(
            { error: "age_group is required" },
            { status: 400 }
        );
    }

    const { data, error } = await supabase
        .from("income_distribution")
        .select("income_min, income_max, subscriber_count")
        .eq("year", (await supabase
            .from("income_distribution")
            .select("year")
            .order("year", { ascending: false })
            .limit(1)
            .single()).data?.year
        )
        .eq("age_group", age_group)
        .order("income_min", { ascending: true });

    if (error) {
        return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json(data);
}