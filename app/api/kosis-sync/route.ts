import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

function parseIncomeRange(range: string) {
    // 1️⃣ X이상~Y미만
    let match = range.match(/(\d+)이상~(\d+)미만/);
    if (match) {
        return {
            income_min: parseInt(match[1], 10),
            income_max: parseInt(match[2], 10),
        };
    }

    // 2️⃣ X미만
    match = range.match(/(\d+)미만/);
    if (match) {
        return {
            income_min: 0,
            income_max: parseInt(match[1], 10),
        };
    }

    // 3️⃣ X이상
    match = range.match(/(\d+)이상/);
    if (match) {
        return {
            income_min: parseInt(match[1], 10),
            income_max: 999999999, // 충분히 큰 값
        };
    }

    return null;
}

export async function GET() {
    const apiKey = process.env.KOSIS_API_KEY;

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
        return NextResponse.json({ error: "Invalid API response" });
    }

    const rows = [];

    for (const item of data) {
        // 총계 제외
        if (item.C1_NM === "계" || item.C2_NM === "계") continue;

        const parsed = parseIncomeRange(item.C2_NM);
        if (!parsed) continue; // 특수 케이스 스킵

        rows.push({
            year: parseInt(item.PRD_DE, 10),
            age_group: item.C1_NM,
            income_min: parsed.income_min,
            income_max: parsed.income_max,
            subscriber_count: parseInt(item.DT, 10),
        });
    }

    if (rows.length === 0) {
        return NextResponse.json({ error: "No valid rows parsed" });
    }

    const { error } = await supabase
        .from("income_distribution")
        .upsert(rows, {
            onConflict: "year,age_group,income_min,income_max",
        });

    if (error) {
        return NextResponse.json({ error });
    }

    return NextResponse.json({
        message: "Upsert successful",
        count: rows.length,
    });
}