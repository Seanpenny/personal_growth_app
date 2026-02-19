import transformationVideo from "@/assets/videos/transformation.mp4";

interface TransformationVideoProps {
  progressPercent: number;
  stageTitle: string;
}

export function TransformationVideo({ progressPercent, stageTitle }: TransformationVideoProps) {
  const progress = Math.max(0, Math.min(100, progressPercent));
  const clipTop = 100 - progress;

  return (
    <div className="rounded-2xl border border-cyan-300/20 bg-slate-950/70 p-3 shadow-[0_0_45px_rgba(59,130,246,0.16)]">
      <div className="relative h-[52vh] min-h-[320px] max-h-[520px] overflow-hidden rounded-xl border border-slate-200/10 bg-black sm:h-[520px] lg:h-[680px]">
        <video
          src={transformationVideo}
          className="h-full w-full object-cover opacity-25"
          autoPlay
          loop
          muted
          playsInline
        />

        <div
          className="absolute inset-0 transition-all duration-700"
          style={{ clipPath: `inset(${clipTop}% 0 0 0)` }}
        >
          <video
            src={transformationVideo}
            className="h-full w-full object-contain"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-3">
          <div className="flex items-center justify-between text-xs uppercase tracking-wide text-cyan-100">
            <span>{stageTitle}</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
