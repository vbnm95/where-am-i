import { NextResponse } from "next/server";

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

  return NextResponse.json(data);
}