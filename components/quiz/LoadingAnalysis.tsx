export default function LoadingAnalysis() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 text-center animate-fade-in">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 rounded-full border-4 border-white/10" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-indigo-400 border-r-cyan-400" />
      </div>
      <p className="text-lg font-bold">당신의 IT 부캐를 분석하고 있어요...</p>
      <p className="text-sm text-slate-400">8가지 답변을 조합하는 중입니다</p>
    </div>
  );
}
