import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy",
    description: "Where Am I 개인정보 및 데이터 처리 안내",
};

export default function PrivacyPage() {
    return (
        <main className="mx-auto max-w-4xl px-6 py-10 md:py-14">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="mb-6 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                    Privacy notice
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-slate-950">
                    개인정보 및 데이터 처리 안내
                </h1>

                <div className="mt-8 space-y-4">
                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">서비스 성격</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            이 웹앱은 포트폴리오 및 데모 목적의 공개 서비스입니다. 회원가입이나
                            계정 기반 기능 없이, 입력값을 이용해 즉시 결과를 보여주는 형태를
                            기본 전제로 합니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">입력 정보</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            사용자는 연령대와 월 소득 값을 직접 입력합니다. 해당 값은 소득
                            위치 분석 결과를 계산하고 화면에 표시하는 데 사용됩니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">저장 및 활용</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            개인 정보는 입력 즉시 결과를 보여주는 용도로만 사용되며 저장되지 않습니다.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-slate-50 p-5">
                        <h2 className="text-lg font-semibold text-slate-900">데이터 출처</h2>
                        <p className="mt-3 text-sm leading-6 text-slate-600">
                            앱에서 활용하는 통계 데이터는 국가통계포털(KOSIS) 및 국민연금공단
                            공개 통계에 기반합니다. 개인 식별 정보가 포함된 데이터는 사용하지
                            않습니다.
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
}