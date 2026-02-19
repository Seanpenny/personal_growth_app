import { Category } from "@/models/types";

interface CategoryListProps {
  categories: Category[];
  activeItemIds: string[];
  onToggleItem: (itemId: string) => void;
}

export function CategoryList({ categories, activeItemIds, onToggleItem }: CategoryListProps) {
  const active = new Set(activeItemIds);
  return (
    <div className="space-y-3">
      {categories.map((category) => (
        <div key={category.id} className="rounded-xl border border-slate-700/60 bg-slate-900/40 p-3">
          <h4 className="text-sm font-semibold text-slate-100">{category.name}</h4>
          <div className="mt-2 space-y-2">
            {category.subcategories.map((subcategory) => (
              <div key={subcategory.id}>
                <p className="text-xs uppercase tracking-wide text-slate-400">{subcategory.name}</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {subcategory.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => onToggleItem(item.id)}
                      className={`rounded-full border px-2 py-1 text-xs transition ${
                        active.has(item.id)
                          ? "border-emerald-300/40 bg-emerald-300/15 text-emerald-300"
                          : "border-slate-700 text-slate-400"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
