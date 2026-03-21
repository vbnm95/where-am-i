import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Methodology",
    description: "Where Am I 계산 방법과 해석 기준",
};

export default function MethodologyPage() {
    return (
        <main className="mx-auto max-w-4xl px-6 py-10 md:py-14">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="mb-6 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                    Calculation methodology
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-slate-950">
                    계산 방법
                </h1>
                <p className="mt-4 text-base leading-7 text-slate-600">
                    이 앱은 연령대별 소득 구간 분포 데이터를 기준으로 사용자의 월 소득이
                    어느 퍼센타일에 위치하는지 계산합니다.
                </p>

                <div className="mt-8 space-y-4">
                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">1. 연령대 선택</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            사용자가 선택한 연령대에 해당하는 소득 구간 분포만 추출합니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">2. 구간 분포 확인</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            예를 들어 40~44세 구간에 대해 0~100만원, 100~200만원처럼 정리된
                            각 소득 구간별 가입자 수를 사용합니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">3. 선형 보간</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            입력한 값이 특정 구간 안에 있으면, 해당 구간 내부에서는 소득이
                            균등하게 분포한다고 가정하고 선형 보간으로 위치를 추정합니다.
                        </p>
                        <div className="mt-4 rounded-2xl bg-slate-900 p-4 text-sm leading-7 text-slate-100 break-keep">
                            <p className="font-mono text-base md:text-lg">percentile</p>
                            <p className="mt-2">
                                = (하위 구간 누적 인원 + 현재 구간 인원 × 구간 내 비율)
                            </p>
                            <p>÷ 전체 인원 × 100</p>
                        </div>
                    </section>

                    <section className="rounded-2xl bg-amber-50 p-5">
                        <h2 className="text-lg font-semibold text-amber-900">
                            4. 최고 소득 구간 처리
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-amber-800">
                            월 소득 610만원 이상은 최고 소득 구간으로 처리합니다. 이 구간은
                            상한이 없는 개방형 구간이기 때문에, 구간 내부의 세부 순위를
                            세밀하게 추정하지 않고 하위 누적 비율까지만 표시합니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">5. 결과 해석</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            결과가 상위 20%라면, 같은 연령대 사람들 중 해당 소득보다 낮은
                            사람이 더 많다는 뜻입니다. 다만 이 앱은 공공 통계 기반의 구간
                            추정치이므로 개인의 실제 세전·세후 소득, 자산, 가구 구성 등은
                            반영하지 않습니다.
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
}