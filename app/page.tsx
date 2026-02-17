"use client";

import { useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  LabelList
} from "recharts";

export default function Home() {
  const [started, setStarted] = useState(false);
  const [age, setAge] = useState("40~44세");
  const [incomeInput, setIncomeInput] = useState(4250000);
  const [analyzedIncome, setAnalyzedIncome] = useState<number | null>(null);
  const [data, setData] = useState<any[]>([]);
  const [percentile, setPercentile] = useState<number | null>(null);
  const [incomeDisplay, setIncomeDisplay] = useState("4,250,000");

  const formatNumber = (value: string) => {
    const numeric = value.replace(/,/g, "");
    if (isNaN(Number(numeric))) return "";
    return Number(numeric).toLocaleString();
  };

  const ageGroups = [
    "20~24세",
    "25~29세",
    "30~34세",
    "35~39세",
    "40~44세",
    "45~49세",
    "50~54세",
    "55~59세",
    "60세이상"
  ];

  const handleSubmit = async () => {

    const distRes = await fetch(
      `/api/distribution?age_group=${encodeURIComponent(age)}`
    );
    const distData = await distRes.json();

    setData(distData);

    const safeIncome = incomeInput;
    setAnalyzedIncome(safeIncome);

    const percRes = await fetch("/api/percentile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        age_group: age,
        income: safeIncome
      }),
    });

    const percData = await percRes.json();

    setPercentile(percData.percentile);
  };

  const chartData = [...data].reverse();

  const highestBucket =
    data.length > 0
      ? data.reduce((prev: any, curr: any) =>
        curr.income_max > prev.income_max ? curr : prev
      )
      : null;

  const highestBucketMin =
    highestBucket !== null ? highestBucket.income_min : null;

  const isTopBucket =
    analyzedIncome !== null &&
    highestBucketMin !== null &&
    analyzedIncome >= highestBucketMin;

  let displayPercentile = percentile;

  if (
    percentile !== null &&
    data.length > 0 &&
    isTopBucket &&
    highestBucket !== null
  ) {
    const lowerPeople = data
      .filter((d: any) => d.income_max < highestBucketMin!)
      .reduce((sum: number, d: any) => sum + d.subscriber_count, 0);

    const totalPeople = data.reduce(
      (sum: number, d: any) => sum + d.subscriber_count,
      0
    );

    displayPercentile = Number(
      ((lowerPeople / totalPeople) * 100).toFixed(2)
    );
  }

  const effectiveIncome =
    isTopBucket && highestBucketMin !== null
      ? highestBucketMin
      : analyzedIncome;

  return (
    <div className="app-wrapper">
      <div className="app-container">

        {!started ? (
          /* ----------------- Landing Screen ----------------- */

          <div
            style={{
              textAlign: "center",
              marginTop: "100px",
              padding: "0 10px"
            }}
          >
            <div
              style={{
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "2px",
                color: "#94a3b8",
                marginBottom: "18px"
              }}
            >
              LIFEMETRIC
            </div>
            {/* 작은 배지 */}
            <div
              style={{
                display: "inline-block",
                padding: "6px 12px",
                background: "#eef2ff",
                color: "#3730a3",
                fontSize: "12px",
                fontWeight: 600,
                borderRadius: "999px",
                marginBottom: "20px"
              }}
            >
              Data-Based Income Report
            </div>

            <h1
              style={{
                fontSize: "30px",
                fontWeight: 800,
                letterSpacing: "-0.5px",
                marginBottom: "14px",
                color: "#111827"
              }}
            >
              Where Am I
            </h1>

            <p
              style={{
                fontSize: "15px",
                color: "#6b7280",
                lineHeight: 1.6,
                marginBottom: "36px"
              }}
            >
              나의 월 소득이 같은 연령대에서<br />
              어느 위치에 있는지 확인해보세요.
            </p>

            <button
              onClick={() => setStarted(true)}
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #1f3a8a, #3b82f6)",
                color: "white",
                fontSize: "16px",
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
                boxShadow: "0 6px 18px rgba(31,58,138,0.18)",
                transition: "all 0.2s ease"
              }}
              onMouseDown={(e) =>
                (e.currentTarget.style.transform = "scale(0.98)")
              }
              onMouseUp={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              내 소득 위치 확인하기
            </button>

            <div
              style={{
                marginTop: "40px",
                fontSize: "12px",
                color: "#9ca3af",
                lineHeight: 1.6
              }}
            >
              통계 출처: 「국민연금통계」 국민연금공단 (2024)
            </div>
          </div>

        ) : (
          /* ----------------- Analysis Screen ----------------- */
          <>
            <button
              onClick={() => setStarted(false)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "white",
                border: "1px solid #e5e7eb",
                padding: "8px 12px",
                borderRadius: "12px",
                fontSize: "14px",
                color: "#374151",
                cursor: "pointer",
                boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                marginBottom: "24px"
              }}
            >
              ← 뒤로
            </button>
            {/* 여기 기존 분석 UI 전체를 넣으면 됨 */}
            <div className="app-wrapper">
              <div className="app-container">
                <div style={{ marginBottom: "28px" }}>
                  <h1
                    style={{
                      fontSize: "26px",
                      fontWeight: 800,
                      letterSpacing: "-0.5px",
                      color: "#111827",
                      marginBottom: "6px"
                    }}
                  >
                    Where Am I
                  </h1>

                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af"
                    }}
                  >
                    Income Position Analysis
                  </p>
                </div>
                <div>
                  <div style={{ marginBottom: "20px" }}>
                    <p style={{
                      fontSize: "14px",
                      color: "#6b7280",
                      marginBottom: "8px"
                    }}>
                      연령 선택
                    </p>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px"
                      }}
                    >
                      {ageGroups.map((group) => (
                        <button
                          key={group}
                          onClick={() => setAge(group)}
                          style={{
                            padding: "8px 12px",
                            borderRadius: "20px",
                            border: age === group ? "none" : "1px solid #d1d5db",
                            background: age === group ? "#1f3a8a" : "white",
                            color: age === group ? "white" : "#374151",
                            fontSize: "13px",
                            fontWeight: 500,
                            cursor: "pointer",
                            transition: "all 0.2s ease"
                          }}
                        >
                          {group}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ marginBottom: "20px" }}>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "#6b7280",
                        marginBottom: "6px"
                      }}
                    >
                      월 소득
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid #e5e7eb",
                        borderRadius: "12px",
                        padding: "12px",
                        background: "white"
                      }}
                    >
                      <input
                        type="text"
                        value={incomeDisplay}
                        onChange={(e) => {
                          const formatted = formatNumber(e.target.value);
                          setIncomeDisplay(formatted);
                          setIncomeInput(Number(formatted.replace(/,/g, "")));
                        }}
                        style={{
                          border: "none",
                          outline: "none",
                          flex: 1,
                          fontSize: "16px",
                          fontWeight: 500
                        }}
                      />
                      <span
                        style={{
                          marginLeft: "6px",
                          fontSize: "14px",
                          color: "#6b7280"
                        }}
                      >
                        원
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleSubmit}
                    style={{
                      width: "100%",
                      padding: "14px",
                      borderRadius: "14px",
                      background: "linear-gradient(135deg, #1f3a8a, #3b82f6)",
                      color: "white",
                      fontSize: "16px",
                      fontWeight: 600,
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 8px 20px rgba(31,58,138,0.25)",
                      transition: "all 0.2s ease"
                    }}
                    onMouseDown={(e) =>
                      (e.currentTarget.style.transform = "scale(0.98)")
                    }
                    onMouseUp={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  >
                    분석하기
                  </button>
                </div>
                {percentile !== null && (
                  <div
                    style={{
                      marginTop: "24px",
                      padding: "24px",
                      background: "white",
                      borderRadius: "18px",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                      border: "1px solid #f1f5f9"
                    }}
                  >
                    <h2
                      style={{
                        fontSize: "32px",
                        fontWeight: 800,
                        color: "#1f3a8a",
                        marginBottom: "6px"
                      }}
                    >
                      상위 {(100 - displayPercentile!).toFixed(1)}%{isTopBucket ? " 이내" : ""}
                    </h2>

                    {analyzedIncome !== null &&
                      data.length > 0 &&
                      isTopBucket && (
                        <p
                          style={{
                            fontSize: "13px",
                            color: "#2563eb",
                            fontWeight: 600,
                            marginBottom: "6px"
                          }}
                        >
                          당신의 월 소득은 최고구간 입니다.
                        </p>
                      )}
                    <p
                      style={{
                        fontSize: "14px",
                        color: "#6b7280"
                      }}
                    >
                      동일 연령대 기준 소득 분포 위치입니다.
                    </p>
                    <div
                      style={{
                        marginTop: "16px",
                        paddingTop: "12px",
                        borderTop: "1px solid #f3f4f6",
                        fontSize: "12px",
                        color: "#9ca3af",
                        lineHeight: 1.5
                      }}
                    >
                      출처: 「국민연금통계」 국민연금공단, 2024년
                    </div>
                  </div>
                )}

                {data.length > 0 && (
                  <div
                    style={{
                      marginTop: "24px",
                      padding: "20px",
                      background: "white",
                      borderRadius: "18px",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                      border: "1px solid #f1f5f9"
                    }}
                  >
                    <div style={{ width: "100%", height: data.length * 28 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          layout="vertical"
                          data={chartData}
                          margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" hide />
                          <YAxis
                            type="category"
                            dataKey="income_min"
                            width={60}
                            tickFormatter={(value) => `${(value / 10000).toFixed(0)}만`}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                          />
                          <Tooltip
                            formatter={(value) => {
                              if (typeof value !== "number") return value;
                              return value.toLocaleString() + "명";
                            }}
                          />
                          <Bar dataKey="subscriber_count" fill="#cfd6e4">
                            <LabelList
                              dataKey="subscriber_count"
                              position="right"
                              content={(props: any) => {
                                const { x, y, width, height, index } = props;
                                const entry = chartData[index];

                                const isMyRange =
                                  effectiveIncome !== null &&
                                  effectiveIncome >= entry.income_min &&
                                  effectiveIncome < entry.income_max;

                                if (!isMyRange) return null;

                                // 막대가 충분히 길면 안쪽에 표시
                                const isLongBar = width > 120;

                                return (
                                  <text
                                    x={isLongBar ? x + width - 75 : x + width + 6}
                                    y={y + height / 2 + 4}
                                    fill={isLongBar ? "#1f3a8a" : "#1f3a8a"}
                                    fontSize={13}
                                    fontWeight={600}
                                  >
                                    ← 내 위치
                                  </text>
                                );
                              }}
                            />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

}