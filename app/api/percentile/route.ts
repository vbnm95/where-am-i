import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const age_group = body.age_group;
        const income = Number(body.income); // 🔥 숫자 강제 변환

        if (!age_group || isNaN(income)) {
            return NextResponse.json(
                { error: "age_group and valid income are required" },
                { status: 400 }
            );
        }

        const { data, error } = await supabase.rpc(
            "calculate_percentile",
            {
                target_age: age_group,
                my_income: income,
            }
        );

        if (error) {
            console.error("Supabase RPC error:", error);
            return NextResponse.json(
                { error: error.message },
                { status: 500 }
            );
        }

        return NextResponse.json({ percentile: data });

    } catch (err) {
        console.error("API Error:", err);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}