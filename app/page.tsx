import Link from "next/link";
import CounterBanner from "@/components/home/CounterBanner";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md text-center">
        <CounterBanner />

        <h1 className="mt-8 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
          출근길 내 모습으로 알아보는
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
            &lsquo;IT 부캐&rsquo;
          </span>{" "}
          테스트
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-300">
          협업 스타일부터 위기 대처법까지,
          <br />내 MBTI 유형에 맞는 IT 직무 페르소나는?
        </p>

        <Link
          href="/quiz"
          className="group mt-10 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-lg font-bold text-white shadow-xl shadow-indigo-600/30 transition-all hover:scale-105 hover:bg-indigo-500 active:scale-95"
        >
          내 IT 부캐 확인하러 가기
          <span className="transition-transform group-hover:translate-x-1">
            ➔
          </span>
        </Link>

        <p className="mt-6 text-xs text-slate-500">
          8개의 질문 · 약 1분 소요 · 결과 공유 가능
        </p>
      </div>
    </main>
  );
}
