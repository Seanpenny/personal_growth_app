export function todayIso(): string {
  return toIsoDate(new Date());
}

export function toIsoDate(input: Date): string {
  const date = new Date(input);
  date.setHours(0, 0, 0, 0);
  return date.toISOString().split("T")[0];
}

export function parseIsoDate(iso: string): Date {
  return new Date(`${iso}T00:00:00`);
}

export function addDays(iso: string, amount: number): string {
  const d = parseIsoDate(iso);
  d.setDate(d.getDate() + amount);
  return toIsoDate(d);
}

export function diffDays(fromIso: string, toIso: string): number {
  const from = parseIsoDate(fromIso).getTime();
  const to = parseIsoDate(toIso).getTime();
  return Math.floor((to - from) / (1000 * 60 * 60 * 24));
}

export function formatLongDate(iso: string): string {
  return parseIsoDate(iso).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

export function formatShortMonth(iso: string): string {
  return parseIsoDate(iso).toLocaleDateString(undefined, {
    month: "long",
    year: "numeric"
  });
}

export function dayOfYear(iso: string): number {
  const date = parseIsoDate(iso);
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}
