import { useMemo, useState } from "react";
import { Card } from "@/components/Card";
import { useAppStore } from "@/store/AppStore";
import { Item } from "@/models/types";

export function SettingsPage() {
  const { state, dispatch } = useAppStore();
  const [confirmReset, setConfirmReset] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [newSubcategory, setNewSubcategory] = useState("");
  const [newItem, setNewItem] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(state.categories[0]?.id ?? "");
  const [selectedSubcategory, setSelectedSubcategory] = useState(
    state.categories[0]?.subcategories[0]?.id ?? ""
  );

  const flatItems = useMemo(
    () =>
      state.categories.flatMap((category) =>
        category.subcategories.flatMap((subcategory) =>
          subcategory.items.map((item) => ({
            category: category.name,
            subcategory: subcategory.name,
            item
          }))
        )
      ),
    [state.categories]
  );

  const subcategoryOptions = state.categories.find((c) => c.id === selectedCategory)?.subcategories ?? [];

  return (
    <div className="space-y-4 pb-20 lg:pb-0">
      <Card title="Theme + Day Lock Rules">
        <div className="grid gap-2 sm:grid-cols-3">
          {(["dark", "light"] as const).map((theme) => (
            <button
              key={theme}
              onClick={() => dispatch({ type: "SET_THEME", payload: theme })}
              className={`rounded-lg px-3 py-2 text-sm capitalize ${
                state.theme === theme ? "bg-cyan-300/20 text-cyan-200" : "bg-slate-800 text-slate-400"
              }`}
            >
              {theme}
            </button>
          ))}
          <label className="flex items-center justify-between rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-300">
            Allow edit after complete
            <input
              type="checkbox"
              checked={state.challenge.allowEditsAfterComplete}
              onChange={(e) => dispatch({ type: "SET_ALLOW_EDITS", payload: e.target.checked })}
            />
          </label>
        </div>
      </Card>

      <Card title="Edit Categories / Subcategories / Items">
        <div className="grid gap-2 sm:grid-cols-3">
          <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="New category" className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs" />
          <button
            onClick={() => {
              if (!newCategory.trim()) return;
              dispatch({ type: "ADD_CATEGORY", payload: { name: newCategory.trim() } });
              setNewCategory("");
            }}
            className="rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-200"
          >
            Add Category
          </button>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs">
            {state.categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
          <input value={newSubcategory} onChange={(e) => setNewSubcategory(e.target.value)} placeholder="New subcategory" className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs" />
          <button
            onClick={() => {
              if (!newSubcategory.trim() || !selectedCategory) return;
              dispatch({ type: "ADD_SUBCATEGORY", payload: { categoryId: selectedCategory, name: newSubcategory.trim() } });
              setNewSubcategory("");
            }}
            className="rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-200"
          >
            Add Subcategory
          </button>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs">
            {state.categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
          <select value={selectedSubcategory} onChange={(e) => setSelectedSubcategory(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs">
            {subcategoryOptions.map((subcategory) => (
              <option key={subcategory.id} value={subcategory.id}>{subcategory.name}</option>
            ))}
          </select>
          <input value={newItem} onChange={(e) => setNewItem(e.target.value)} placeholder="New item" className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs" />
          <button
            onClick={() => {
              if (!newItem.trim() || !selectedCategory || !selectedSubcategory) return;
              const item: Item = {
                id: `${newItem.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
                name: newItem.trim(),
                kind: "positive",
                active: true,
                weight: 10,
                penalty: 10,
                trackProgress: false,
                trackDuration: false,
                trackCount: false,
                milestones: [
                  { days: 7, title: "Stage I" },
                  { days: 21, title: "Stage II" },
                  { days: 45, title: "Stage III" },
                  { days: 90, title: "Final Form" }
                ]
              };
              dispatch({ type: "ADD_ITEM", payload: { categoryId: selectedCategory, subcategoryId: selectedSubcategory, item } });
              setNewItem("");
            }}
            className="rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-200"
          >
            Add Item
          </button>
        </div>
      </Card>

      <Card title="Weights / Penalties / Milestones">
        <div className="space-y-2">
          {flatItems.map((entry) => (
            <div key={entry.item.id} className="rounded-lg border border-slate-700/50 bg-slate-900/40 p-2">
              <p className="text-xs text-slate-400">{entry.category} / {entry.subcategory}</p>
              <p className="text-sm text-slate-100">{entry.item.name}</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                <input
                  type="number"
                  value={entry.item.weight}
                  onChange={(e) => dispatch({ type: "UPDATE_ITEM_CONFIG", payload: { itemId: entry.item.id, patch: { weight: Number(e.target.value) || 0 } } })}
                  className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"
                  placeholder="Weight"
                />
                <input
                  type="number"
                  value={entry.item.penalty}
                  onChange={(e) => dispatch({ type: "UPDATE_ITEM_CONFIG", payload: { itemId: entry.item.id, patch: { penalty: Number(e.target.value) || 0 } } })}
                  className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"
                  placeholder="Penalty"
                />
                <input
                  value={entry.item.milestones.map((m) => `${m.days}:${m.title}`).join(", ")}
                  onChange={(e) => {
                    const milestones = e.target.value
                      .split(",")
                      .map((part) => part.trim())
                      .filter(Boolean)
                      .map((part) => {
                        const [daysRaw, ...titleParts] = part.split(":");
                        return { days: Number(daysRaw) || 0, title: titleParts.join(":").trim() || "Stage" };
                      });
                    dispatch({ type: "UPDATE_ITEM_CONFIG", payload: { itemId: entry.item.id, patch: { milestones } } });
                  }}
                  className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"
                  placeholder="7:Giga Chad I, 21:Giga Chad II"
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Reset Data">
        {!confirmReset ? (
          <button onClick={() => setConfirmReset(true)} className="rounded-lg bg-rose-400/20 px-3 py-2 text-xs text-rose-200">
            Reset all local data
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => setConfirmReset(false)} className="rounded-lg bg-slate-800 px-3 py-2 text-xs text-slate-200">Cancel</button>
            <button
              onClick={() => {
                dispatch({ type: "RESET_ALL" });
                setConfirmReset(false);
              }}
              className="rounded-lg bg-rose-400/20 px-3 py-2 text-xs text-rose-200"
            >
              Confirm Reset
            </button>
          </div>
        )}
      </Card>
    </div>
  );
}
