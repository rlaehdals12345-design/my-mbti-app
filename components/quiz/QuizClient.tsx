"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "./ProgressBar";
import LoadingAnalysis from "./LoadingAnalysis";
import { questions } from "@/lib/mbti/questions";
import { calculateMbti } from "@/lib/mbti/scoring";
import { supabase } from "@/lib/supabase";
import type { AnswerRecord, Letter } from "@/lib/mbti/types";

type Phase = "question" | "transitioning" | "loading";

export default function QuizClient() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [phase, setPhase] = useState<Phase>("question");

  const question = questions[index];
  const isLast = index === questions.length - 1;

  const handleSelect = useCallback(
    (value: Letter, label: string) => {
      if (phase !== "question") return;
      setPhase("transitioning");

      const nextAnswers: AnswerRecord[] = [
        ...answers,
        { questionId: question.id, question: question.text, answer: label, value },
      ];

      window.setTimeout(async () => {
        setAnswers(nextAnswers);

        if (!isLast) {
          setIndex((i) => i + 1);
          setPhase("question");
          return;
        }

        setPhase("loading");
        const mbtiType = calculateMbti(nextAnswers.map((a) => a.value));

        try {
          await supabase.from("mbti_results").insert({
            mbti_type: mbtiType,
            answers: nextAnswers,
          });
        } catch {
          // 저장에 실패해도 결과 확인 흐름은 막지 않는다.
        }

        window.setTimeout(() => {
          router.push(`/result/${mbtiType}`);
        }, 1400);
      }, 250);
    },
    [answers, isLast, phase, question, router]
  );

  if (phase === "loading") {
    return <LoadingAnalysis />;
  }

  return (
    <div className="w-full max-w-md">
      <ProgressBar current={index + 1} total={questions.length} />

      <div
        key={question.id}
        className={`mt-10 ${
          phase === "transitioning" ? "animate-fade-out" : "animate-fade-in"
        }`}
      >
        <h2 className="text-center text-xl font-bold leading-snug sm:text-2xl">
          {question.text}
        </h2>

        <div className="mt-8 flex flex-col gap-4">
          {question.options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value, option.label)}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left text-sm leading-relaxed text-slate-100 shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:border-indigo-400/60 hover:bg-indigo-500/10 active:scale-95 sm:text-base"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
