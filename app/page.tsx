import IncomeAnalyzer from "@/components/IncomeAnalyzer";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      <section>
        <div className="mb-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          Public Data × Income Insight
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
          나의 월 소득이
          <br />
          같은 연령대에서 어디쯤인지
          <br />
          확인해보세요.
        </h1>

      </section>

      <section className="mt-10">
        <IncomeAnalyzer />
      </section>
    </main>
  );
}