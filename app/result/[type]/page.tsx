import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { personas } from "@/lib/mbti/personas";
import type { MbtiType } from "@/lib/mbti/types";
import ShareActions from "@/components/result/ShareActions";

function isValidType(value: string): value is MbtiType {
  return (Object.keys(personas) as string[]).includes(value);
}

type Props = { params: Promise<{ type: string }> };

export async function generateStaticParams() {
  return Object.keys(personas).map((type) => ({ type }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  const upper = type.toUpperCase();
  if (!isValidType(upper)) return {};

  const persona = personas[upper];
  return {
    title: `${persona.title} (${persona.type}) | IT 부캐 테스트`,
    description: persona.tagline,
  };
}

export default async function ResultPage({ params }: Props) {
  const { type } = await params;
  const upper = type.toUpperCase();
  if (!isValidType(upper)) notFound();

  const persona = personas[upper];

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-xl backdrop-blur-sm animate-fade-in sm:p-8">
          <p className="text-sm font-semibold tracking-widest text-cyan-300">
            나의 IT 부캐는
          </p>
          <h1 className="mt-2 text-2xl font-black sm:text-3xl">
            {persona.title}
          </h1>
          <span className="mt-3 inline-block rounded-full bg-indigo-600/20 px-4 py-1 text-lg font-bold tracking-[0.2em] text-indigo-300">
            {persona.type}
          </span>
          <p className="mt-4 text-sm italic text-slate-300">
            &ldquo;{persona.tagline}&rdquo;
          </p>
        </div>

        <section className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <h2 className="text-sm font-bold text-cyan-300">✨ 나의 일상 특징</h2>
          <ul className="mt-3 space-y-3">
            {persona.traits.map((trait, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm leading-relaxed text-slate-200"
              >
                <span className="text-indigo-400">•</span>
                <span>{trait}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5 shadow-xl">
            <p className="text-xs font-bold text-emerald-300">💚 찰떡궁합 파트너</p>
            <p className="mt-2 text-base font-bold">{persona.bestMatch.title}</p>
            <p className="text-xs text-slate-400">({persona.bestMatch.type})</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {persona.bestMatch.reason}
            </p>
          </div>
          <div className="rounded-2xl border border-rose-400/20 bg-rose-400/5 p-5 shadow-xl">
            <p className="text-xs font-bold text-rose-300">🔥 서로 다른 케미</p>
            <p className="mt-2 text-base font-bold">{persona.worstMatch.title}</p>
            <p className="text-xs text-slate-400">({persona.worstMatch.type})</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {persona.worstMatch.reason}
            </p>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-3">
          <ShareActions type={persona.type} />
          <Link
            href="/quiz"
            className="w-full rounded-2xl border border-white/15 px-5 py-3 text-center text-sm font-bold text-slate-200 transition-all hover:scale-105 hover:bg-white/5 active:scale-95"
          >
            테스트 다시 하기
          </Link>
        </div>
      </div>
    </main>
  );
}
