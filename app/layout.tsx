import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "내 성격에 딱 맞는 IT 부캐 찾기 | IT 부캐 MBTI 테스트",
  description:
    "8개의 질문으로 알아보는 나의 IT 직장인 부캐. 협업 스타일부터 위기 대처법까지, 내 MBTI에 맞는 IT 직무 페르소나를 확인해보세요.",
  openGraph: {
    title: "내 성격에 딱 맞는 IT 부캐 찾기",
    description: "출근길 내 모습으로 알아보는 'IT 부캐' 테스트",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className="relative min-h-screen overflow-x-hidden font-sans text-slate-100 antialiased">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl animate-blob" />
          <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl animate-blob animation-delay-4000" />
        </div>
        {children}
      </body>
    </html>
  );
}
