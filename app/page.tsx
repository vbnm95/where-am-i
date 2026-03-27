import IncomeAnalyzer from "@/components/IncomeAnalyzer";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      <section>
        <div className="mb-4 inline-flex rounded-full bg-[#EAF1FB] px-3 py-1 text-sm font-medium text-[#163A70]">
          Public Data × Income Insight
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
          내 월소득,
          <br />
          같은 연령대에서는 어디쯤일까?
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
          국민연금 가입자 현황 데이터를 바탕으로
          <br className="hidden sm:block" />
          1,900만 명이 넘는 가입자 통계 속에서
          내 위치를 직관적으로 확인해보세요.
        </p>
      </section>

      <section className="mt-10">
        <IncomeAnalyzer />
      </section>
    </main>
  );
}