import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description: "Where Am I 프로젝트 소개",
};

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-4xl px-6 py-10 md:py-14">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="mb-6 inline-flex rounded-full bg-[#EAF1FB] px-3 py-1 text-sm font-medium text-[#163A70]">
                    About this project
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-slate-950">
                    Where Am I
                </h1>

                <p className="mt-4 text-base leading-7 text-slate-600">
                    Where Am I는 국민연금 가입자 현황 통계를 바탕으로,
                    내 월소득이 같은 연령대 안에서 어느 위치에 있는지 보여주는 웹 애플리케이션입니다.
                </p>

                <p className="mt-4 text-base leading-7 text-slate-600">
                    이 서비스는 1,900만 명이 넘는 가입자 통계를 바탕으로
                    막연한 체감이 아니라 실제 분포에 기반한 비교 결과를 제공합니다.
                    결과는 절대적인 평가가 아니라,
                    같은 연령대 집단 안에서의 상대적 위치를 이해하기 위한 참고 정보입니다.
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">무엇을 보여주나</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            사용자가 연령대와 월 소득을 입력하면,
                            같은 연령대 기준으로 현재 위치를 퍼센타일 형태로 보여주고
                            소득 구간 분포 차트도 함께 제공합니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">왜 믿을 수 있나</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            개인의 감각이나 임의 기준이 아니라,
                            공공 통계에 공개된 국민연금 가입자 현황 데이터를 바탕으로
                            비교 결과를 계산하기 때문에 기준이 명확합니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">데이터 출처</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            「국민연금통계」 국민연금공단의
                            ‘기준소득월액 구간별·연령별 가입자 현황’을 바탕으로 하며,
                            국가통계포털(KOSIS) 공개 데이터를 활용합니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">구조</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            사용자가 입력한 연령대와 월 소득을 기준으로
                            소득 분포와 퍼센타일을 계산해 보여주며,
                            공공데이터 수집·계산 로직·시각화를 하나의 흐름으로 연결한 구조입니다.
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
}