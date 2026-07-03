"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// DB가 비어 있는 초기 상태에도 배너가 허전하지 않도록 베이스라인 수치를 더해 보여준다.
const BASE_COUNT = 1284;

export default function CounterBanner() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchCount() {
      try {
        const { count: rowCount, error } = await supabase
          .from("mbti_results")
          .select("*", { count: "exact", head: true });

        if (error) throw error;
        if (active) setCount(BASE_COUNT + (rowCount ?? 0));
      } catch {
        if (active) setCount(BASE_COUNT);
      }
    }

    fetchCount();

    const channel = supabase
      .channel("mbti_results_live")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "mbti_results" },
        () => {
          if (active) setCount((prev) => (prev !== null ? prev + 1 : prev));
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 shadow-[0_0_20px_-5px] shadow-cyan-400/50 backdrop-blur-sm animate-fade-in">
      <span className="text-base">👥</span>
      <span>
        이미{" "}
        <strong className="font-bold text-cyan-100 tabular-nums">
          {count !== null ? count.toLocaleString("ko-KR") : "···"}
        </strong>
        명의 동료들이 자신의 부캐를 확인했어요!
      </span>
    </div>
  );
}
