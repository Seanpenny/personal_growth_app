import {
  createContext,
  PropsWithChildren,
  Dispatch,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState
} from "react";
import { createInitialState } from "@/models/seed";
import { AppState } from "@/models/types";
import { loadState, saveState } from "@/store/persistence";
import { AppAction, appReducer, getActiveItems, getComputedStats } from "@/store/reducer";

interface AppStoreValue {
  state: AppState;
  hydrated: boolean;
  dispatch: Dispatch<AppAction>;
  stats: ReturnType<typeof getComputedStats>;
  activeItems: ReturnType<typeof getActiveItems>;
}

const AppStoreContext = createContext<AppStoreValue | undefined>(undefined);

export function AppStoreProvider({ children }: PropsWithChildren) {
  const [hydrated, setHydrated] = useState(false);
  const [state, dispatch] = useReducer(appReducer, undefined, () => loadState());

  useEffect(() => {
    if (!state) return;
    saveState(state);
  }, [state]);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.theme === "dark");
  }, [state.theme]);

  const value = useMemo<AppStoreValue>(
    () => ({
      state: state ?? createInitialState(),
      hydrated,
      dispatch,
      stats: getComputedStats(state ?? createInitialState()),
      activeItems: getActiveItems(state ?? createInitialState())
    }),
    [state, hydrated]
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppStoreContext);
  if (!context) throw new Error("useAppStore must be used within AppStoreProvider");
  return context;
}
