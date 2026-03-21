import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import type { IncomeRow } from "@/lib/types";

function parseIncomeRange(range: string) {
    // 1) X이상~Y미만
    let match = range.match(/(\d+)이상~(\d+)미만/);
    if (match) {
        return {
            income_min: parseInt(match[1], 10),
            income_max: parseInt(match[2], 10),
        };
    }

    // 2) X미만
    match = range.match(/(\d+)미만/);
    if (match) {
        return {
            income_min: 0,
            income_max: parseInt(match[1], 10),
        };
    }

    // 3) X이상
    match = range.match(/(\d+)이상/);
    if (match) {
        return {
            income_min: parseInt(match[1], 10),
            income_max: 999999999,
        };
    }

    return null;
}

export async function GET() {
    try {
        const apiKey = process.env.KOSIS_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: "KOSIS_API_KEY is missing" },
                { status: 500 }
            );
        }

        const supabase = getSupabaseClient();

        const url =
            `https://kosis.kr/openapi/Param/statisticsParameterData.do?` +
            `method=getList` +
            `&apiKey=${apiKey}` +
            `&itmId=H001` +
            `&objL1=ALL` +
            `&objL2=ALL` +
            `&format=json` +
            `&jsonVD=Y` +
            `&prdSe=Y` +
            `&newEstPrdCnt=3` +
            `&orgId=322` +
            `&tblId=DT_32202_B019_1`;

        const res = await fetch(url);
        const data = await res.json();

        if (!Array.isArray(data)) {
            return NextResponse.json(
                { error: "Invalid API response" },
                { status: 500 }
            );
        }

        const rows: IncomeRow[] = [];

        for (const item of data) {
            if (item.C1_NM === "계" || item.C2_NM === "계") continue;

            const parsed = parseIncomeRange(item.C2_NM);
            if (!parsed) continue;

            rows.push({
                year: parseInt(item.PRD_DE, 10),
                age_group: item.C1_NM,
                income_min: parsed.income_min,
                income_max: parsed.income_max,
                subscriber_count: parseInt(item.DT, 10),
            });
        }

        if (rows.length === 0) {
            return NextResponse.json(
                { error: "No valid rows parsed" },
                { status: 500 }
            );
        }

        const { error } = await supabase
            .from("income_distribution")
            .upsert(rows as any[], {
                onConflict: "year,age_group,income_min,income_max",
            });

        if (error) {
            return NextResponse.json(
                { error: error.message },
                { status: 500 }
            );
        }

        return NextResponse.json({
            message: "Upsert successful",
            count: rows.length,
        });
    } catch (error) {
        console.error("KOSIS sync error:", error);

        const message =
            error instanceof Error ? error.message : "Internal server error";

        return NextResponse.json({ error: message }, { status: 500 });
    }
}