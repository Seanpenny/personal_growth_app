import { createInitialState, SCHEMA_VERSION } from "@/models/seed";
import { AppState } from "@/models/types";

const STORAGE_KEY = "reinvention-wheel-state";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function migrate(raw: unknown): AppState {
  const initial = createInitialState();
  if (!isObject(raw)) return initial;

  const maybeState = raw as Partial<AppState>;
  if (!maybeState.schemaVersion) return initial;

  if (maybeState.schemaVersion === SCHEMA_VERSION) {
    return {
      ...initial,
      ...maybeState,
      schemaVersion: SCHEMA_VERSION
    };
  }

  return {
    ...initial,
    schemaVersion: SCHEMA_VERSION
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    return migrate(JSON.parse(raw));
  } catch {
    return createInitialState();
  }
}

export function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
