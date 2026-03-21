import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://where-am-i-phi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Where Am I | Lifemetric",
    template: "%s | Where Am I",
  },
  description:
    "공공데이터를 기반으로 동일 연령대 대비 자신의 월 소득 위치를 분석하는 웹 애플리케이션.",
  openGraph: {
    title: "Where Am I | Lifemetric",
    description:
      "국민연금 통계를 바탕으로 내 월 소득이 같은 연령대에서 어느 위치인지 확인해보세요.",
    url: siteUrl,
    siteName: "Where Am I",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Where Am I - Income Position Analysis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Where Am I | Lifemetric",
    description:
      "공공데이터 기반 월 소득 위치 분석 웹앱",
    images: ["/opengraph-image"],
  },
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/methodology", label: "Method" },
  { href: "/privacy", label: "Privacy" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-50 text-slate-900 antialiased`}
      >
        <div className="min-h-screen">
          <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="mx-auto max-w-6xl px-6 py-4">
              <div className="hidden items-center justify-between md:flex">
                <Link href="/" className="flex items-center gap-3">
                  <div className="rounded-2xl bg-blue-700 px-3 py-2 text-sm font-bold text-white">
                    LIFEMETRIC
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Where Am I</p>
                    <p className="text-xs text-slate-500">Data-Based Income Report</p>
                  </div>
                </Link>

                <nav className="flex flex-wrap items-center gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <nav className="grid grid-cols-2 gap-x-4 gap-y-3 text-center md:hidden">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-3 py-2 text-base font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>

          {children}

          <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
              <p>© 2026 Lifemetric. Public-data based demo application.</p>
              <div className="flex flex-wrap gap-4">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href} className="hover:text-slate-900">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}