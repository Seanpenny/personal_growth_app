import { AppState, DailyItemLog, Item, LogStatus, SessionLog, ThemeMode } from "@/models/types";
import { addDays, diffDays, todayIso } from "@/utils/date";

export type AppAction =
  | { type: "SET_THEME"; payload: ThemeMode }
  | { type: "SET_CHALLENGE_LENGTH"; payload: 21 | 90 }
  | { type: "SET_ALLOW_EDITS"; payload: boolean }
  | { type: "TOGGLE_ACTIVE_ITEM"; payload: { itemId: string } }
  | { type: "UPDATE_ITEM_LOG"; payload: { date: string; itemId: string; patch: Partial<DailyItemLog> } }
  | { type: "COMPLETE_DAY"; payload: { date: string } }
  | { type: "UPDATE_ITEM_CONFIG"; payload: { itemId: string; patch: Partial<Item> } }
  | { type: "ADD_ITEM"; payload: { categoryId: string; subcategoryId: string; item: Item } }
  | { type: "ADD_SUBCATEGORY"; payload: { categoryId: string; name: string } }
  | { type: "ADD_CATEGORY"; payload: { name: string } }
  | { type: "ADD_SESSION"; payload: SessionLog }
  | { type: "TOGGLE_YEAR_GOAL_CHECK"; payload: { goalId: string; label: string } }
  | { type: "UPDATE_YEAR_GOAL_PROGRESS"; payload: { goalId: string; progress: number } }
  | { type: "RESET_ALL" };

function allItems(state: AppState): Item[] {
  return state.categories.flatMap((c) => c.subcategories.flatMap((s) => s.items));
}

function findItem(state: AppState, itemId: string): Item | undefined {
  return allItems(state).find((item) => item.id === itemId);
}

function getOrCreateDayLog(state: AppState, date: string) {
  const existing = state.dailyLogs[date];
  if (existing) return existing;
  return { date, itemLogs: {}, completed: false, score: 0 };
}

function computeDayScore(state: AppState, date: string): number {
  const day = state.dailyLogs[date];
  if (!day) return 0;
  let score = 0;
  Object.values(day.itemLogs).forEach((log) => {
    const item = findItem(state, log.itemId);
    if (!item) return;
    if (item.kind === "positive" && log.status === "done") score += item.weight;
    if (item.kind === "vice" && log.status === "done") score += item.weight;
    if (item.kind === "vice" && log.status === "used") score -= item.penalty;
  });
  return score;
}

function isDayLocked(state: AppState, date: string): boolean {
  const day = state.dailyLogs[date];
  if (!day?.completed) return false;
  return !state.challenge.allowEditsAfterComplete;
}

function mapCategories(state: AppState, updater: (item: Item) => Item): AppState {
  return {
    ...state,
    categories: state.categories.map((category) => ({
      ...category,
      subcategories: category.subcategories.map((subcategory) => ({
        ...subcategory,
        items: subcategory.items.map((item) => updater(item))
      }))
    }))
  };
}

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_THEME":
      return { ...state, theme: action.payload };
    case "SET_CHALLENGE_LENGTH":
      return { ...state, challenge: { ...state.challenge, length: action.payload } };
    case "SET_ALLOW_EDITS":
      return { ...state, challenge: { ...state.challenge, allowEditsAfterComplete: action.payload } };
    case "TOGGLE_ACTIVE_ITEM": {
      const exists = state.challenge.activeItemIds.includes(action.payload.itemId);
      return {
        ...state,
        challenge: {
          ...state.challenge,
          activeItemIds: exists
            ? state.challenge.activeItemIds.filter((id) => id !== action.payload.itemId)
            : [...state.challenge.activeItemIds, action.payload.itemId]
        }
      };
    }
    case "UPDATE_ITEM_LOG": {
      if (isDayLocked(state, action.payload.date)) return state;
      const day = getOrCreateDayLog(state, action.payload.date);
      const nextLog = {
        ...day.itemLogs[action.payload.itemId],
        itemId: action.payload.itemId,
        status: day.itemLogs[action.payload.itemId]?.status ?? "pending",
        ...action.payload.patch
      } as DailyItemLog;
      const next = {
        ...state,
        dailyLogs: {
          ...state.dailyLogs,
          [action.payload.date]: {
            ...day,
            itemLogs: { ...day.itemLogs, [action.payload.itemId]: nextLog }
          }
        }
      };
      return {
        ...next,
        dailyLogs: {
          ...next.dailyLogs,
          [action.payload.date]: {
            ...next.dailyLogs[action.payload.date],
            score: computeDayScore(next, action.payload.date)
          }
        }
      };
    }
    case "COMPLETE_DAY": {
      const day = getOrCreateDayLog(state, action.payload.date);
      const next = {
        ...state,
        dailyLogs: {
          ...state.dailyLogs,
          [action.payload.date]: {
            ...day,
            completed: true,
            completedAt: new Date().toISOString(),
            score: computeDayScore(state, action.payload.date)
          }
        }
      };
      return next;
    }
    case "UPDATE_ITEM_CONFIG":
      return mapCategories(state, (item) =>
        item.id === action.payload.itemId ? { ...item, ...action.payload.patch } : item
      );
    case "ADD_ITEM":
      return {
        ...state,
        categories: state.categories.map((category) => {
          if (category.id !== action.payload.categoryId) return category;
          return {
            ...category,
            subcategories: category.subcategories.map((subcategory) =>
              subcategory.id === action.payload.subcategoryId
                ? { ...subcategory, items: [...subcategory.items, action.payload.item] }
                : subcategory
            )
          };
        })
      };
    case "ADD_SUBCATEGORY":
      return {
        ...state,
        categories: state.categories.map((category) =>
          category.id === action.payload.categoryId
            ? {
                ...category,
                subcategories: [
                  ...category.subcategories,
                  { id: `sub-${Date.now()}`, name: action.payload.name, items: [] }
                ]
              }
            : category
        )
      };
    case "ADD_CATEGORY":
      return {
        ...state,
        categories: [
          ...state.categories,
          { id: `cat-${Date.now()}`, name: action.payload.name, color: "#64748b", subcategories: [] }
        ]
      };
    case "ADD_SESSION":
      return { ...state, sessions: [action.payload, ...state.sessions] };
    case "TOGGLE_YEAR_GOAL_CHECK":
      return {
        ...state,
        yearGoals: state.yearGoals.map((goal) => {
          if (goal.id !== action.payload.goalId) return goal;
          const has = goal.checked.includes(action.payload.label);
          return {
            ...goal,
            checked: has
              ? goal.checked.filter((label) => label !== action.payload.label)
              : [...goal.checked, action.payload.label]
          };
        })
      };
    case "UPDATE_YEAR_GOAL_PROGRESS":
      return {
        ...state,
        yearGoals: state.yearGoals.map((goal) =>
          goal.id === action.payload.goalId ? { ...goal, progress: action.payload.progress } : goal
        )
      };
    case "RESET_ALL":
      return {
        ...state,
        dailyLogs: {},
        sessions: [],
        challenge: { ...state.challenge, startDate: todayIso() }
      };
    default:
      return state;
  }
}

function getProgressPercent(state: AppState): number {
  const completedDays = Object.values(state.dailyLogs).filter((day) => day.completed).length;
  return Math.min(100, Math.round((completedDays / state.challenge.length) * 100));
}

function getCurrentStreak(state: AppState): number {
  let streak = 0;
  const today = todayIso();
  for (let i = 0; i < state.challenge.length; i += 1) {
    const date = addDays(today, -i);
    const log = state.dailyLogs[date];
    if (log?.completed) streak += 1;
    else break;
  }
  return streak;
}

function getStageForItem(state: AppState, itemId: string): string {
  const item = findItem(state, itemId);
  if (!item?.milestones.length) return "Base";
  let streak = 0;
  const today = todayIso();
  for (let i = 0; i < state.challenge.length; i += 1) {
    const date = addDays(today, -i);
    const log = state.dailyLogs[date]?.itemLogs[itemId];
    if (!log) break;
    if (item.kind === "vice" && log.status === "done") streak += 1;
    else if (item.kind === "positive" && log.status === "done") streak += 1;
    else break;
  }
  const reached = item.milestones.filter((milestone) => streak >= milestone.days);
  return reached.length ? reached[reached.length - 1].title : "Base";
}

export function getComputedStats(state: AppState) {
  const today = todayIso();
  const dayNumber = Math.max(1, diffDays(state.challenge.startDate, today) + 1);
  const progressPercent = getProgressPercent(state);
  const dailyScore = state.dailyLogs[today]?.score ?? 0;

  const recentDates = Array.from({ length: 7 }, (_, index) => addDays(today, -index));
  const weeklyScore = recentDates.reduce((acc, date) => acc + (state.dailyLogs[date]?.score ?? 0), 0);
  const monthlyDates = Array.from({ length: 30 }, (_, index) => addDays(today, -index));
  const monthlyScore = monthlyDates.reduce((acc, date) => acc + (state.dailyLogs[date]?.score ?? 0), 0);
  const tracked = Object.values(state.dailyLogs).filter((day) => day.completed).length;
  const completionRate = Math.round((tracked / Math.max(dayNumber, 1)) * 100);
  const primaryStage = getStageForItem(state, "no-porn");

  return {
    dayLabel: `Day ${Math.min(dayNumber, state.challenge.length)} of ${state.challenge.length}`,
    progressPercent,
    currentStreak: getCurrentStreak(state),
    completionRate,
    dailyScore,
    weeklyScore,
    monthlyScore,
    stageTitle: primaryStage
  };
}

export function getActiveItems(state: AppState): Array<{ category: string; subcategory: string; item: Item }> {
  const active = new Set(state.challenge.activeItemIds);
  const items: Array<{ category: string; subcategory: string; item: Item }> = [];
  state.categories.forEach((category) => {
    category.subcategories.forEach((subcategory) => {
      subcategory.items.forEach((item) => {
        if (active.has(item.id)) items.push({ category: category.name, subcategory: subcategory.name, item });
      });
    });
  });
  return items;
}
