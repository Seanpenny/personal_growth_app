import transformationVideo from "@/assets/videos/transformation.mp4";

interface SplashScreenProps {
  compact?: boolean;
}

export function SplashScreen({ compact = false }: SplashScreenProps) {
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-[radial-gradient(circle_at_top,_#0b2a4f_0%,_#06142B_55%,_#020617_100%)] ${compact ? "bg-opacity-70 backdrop-blur-sm" : ""}`}>
      <div className="mx-3 w-full max-w-3xl rounded-3xl border border-cyan-300/20 bg-slate-950/70 p-4 shadow-[0_0_55px_rgba(56,189,248,0.2)] sm:p-6">
        <h1 className="text-center text-2xl font-bold text-cyan-200 [text-shadow:0_0_14px_rgba(56,189,248,0.5)] sm:text-4xl">
          My Personal Growth
        </h1>
        <p className="mt-1 text-center text-xs uppercase tracking-[0.25em] text-slate-400">Reinvention Wheel</p>
        <div className="mx-auto mt-6 max-w-xl overflow-hidden rounded-2xl border border-cyan-300/25 shadow-[0_0_45px_rgba(34,211,238,0.18)]">
          <video src={transformationVideo} autoPlay muted loop playsInline className="h-48 w-full object-cover sm:h-72" />
        </div>
        <div className="mx-auto mt-5 h-1.5 w-56 overflow-hidden rounded-full bg-slate-800 sm:w-64">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
        </div>
      </div>
    </div>
  );
}
