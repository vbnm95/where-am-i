import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Where Am I | Lifemetric";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    background:
                        "linear-gradient(135deg, #0f172a 0%, #1d4ed8 55%, #60a5fa 100%)",
                    color: "white",
                    padding: "56px",
                    fontFamily: "sans-serif",
                    position: "relative",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        width: "100%",
                        height: "100%",
                        border: "1px solid rgba(255,255,255,0.18)",
                        borderRadius: "28px",
                        padding: "42px",
                        background: "rgba(255,255,255,0.08)",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "18px",
                        }}
                    >
                        <div
                            style={{
                                display: "inline-flex",
                                alignSelf: "flex-start",
                                padding: "10px 18px",
                                borderRadius: "999px",
                                background: "rgba(255,255,255,0.12)",
                                fontSize: 26,
                                fontWeight: 600,
                            }}
                        >
                            LIFEMETRIC
                        </div>

                        <div
                            style={{
                                fontSize: 78,
                                fontWeight: 800,
                                lineHeight: 1.05,
                                letterSpacing: "-0.04em",
                            }}
                        >
                            Where Am I
                        </div>

                        <div
                            style={{
                                fontSize: 34,
                                lineHeight: 1.35,
                                color: "rgba(255,255,255,0.92)",
                                maxWidth: "860px",
                            }}
                        >
                            공공데이터를 기반으로
                            <br />
                            동일 연령대 대비 월 소득 위치를 분석하는 웹 애플리케이션
                        </div>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            fontSize: 26,
                            color: "rgba(255,255,255,0.82)",
                        }}
                    >
                        <div>Income Position Analysis</div>
                        <div>where-am-i-phi.vercel.app</div>
                    </div>
                </div>
            </div>
        ),
        size
    );
}