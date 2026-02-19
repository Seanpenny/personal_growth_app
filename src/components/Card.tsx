import { PropsWithChildren, ReactNode } from "react";

interface CardProps {
  title?: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  className?: string;
}

export function Card({ title, subtitle, rightSlot, className = "", children }: PropsWithChildren<CardProps>) {
  return (
    <section className={`rounded-2xl border border-slate-700/60 bg-slate-900/50 p-4 shadow-[0_10px_35px_-22px_rgba(0,0,0,0.8)] ${className}`}>
      {(title || subtitle || rightSlot) && (
        <header className="mb-3 flex items-start justify-between gap-2">
          <div>
            {title && <h3 className="text-sm font-semibold text-slate-100">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
          </div>
          {rightSlot}
        </header>
      )}
      {children}
    </section>
  );
}
