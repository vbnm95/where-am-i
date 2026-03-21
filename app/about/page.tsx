import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description: "Where Am I 프로젝트 소개",
};

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-4xl px-6 py-10 md:py-14">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="mb-6 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                    About this project
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-slate-950">
                    Where Am I
                </h1>
                <p className="mt-4 text-base leading-7 text-slate-600">
                    Where Am I는 공공데이터를 기반으로 동일 연령대 대비 자신의 월 소득
                    위치를 분석해주는 포트폴리오형 웹 애플리케이션입니다.
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">무엇을 보여주나</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            사용자가 연령대와 월 소득을 입력하면, 같은 연령대 기준으로 현재
                            위치를 퍼센타일 형태로 보여주고 소득 구간 분포 차트도 함께 제공합니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">왜 만들었나</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            단순한 숫자 입력을 넘어서, 공공데이터 수집·정제·계산 로직·시각화까지
                            하나의 완성형 웹 경험으로 연결하는 포트폴리오를 만들기 위해
                            기획되었습니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">데이터 출처</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            「국민연금통계」 국민연금공단의 ‘기준소득월액 구간별·연령별 가입자
                            현황’을 바탕으로 하며, 국가통계포털(KOSIS) 공개 데이터를 활용합니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">구조</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            현재는 경량 배포를 위해 Local data mode를 기본으로 사용하며,
                            필요할 경우 Supabase 기반 구조로 다시 전환할 수 있도록 설계되어
                            있습니다.
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
}