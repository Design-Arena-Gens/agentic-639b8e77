import { type ItemType, type ItemRarity, type InventoryItem, typeLabels, rarityLabels } from "@/lib/data";
import { FilterIcon } from "./icons";
import { useMemo } from "react";

interface InventoryFiltersProps {
  types: ItemType[];
  rarities: ItemRarity[];
  selectedType: ItemType | "todos";
  selectedRarities: Set<ItemRarity>;
  sortBy: "recientes" | "rareza";
  search: string;
  onTypeChange: (type: ItemType | "todos") => void;
  onRarityToggle: (rarity: ItemRarity) => void;
  onSortChange: (sort: "recientes" | "rareza") => void;
  onSearchChange: (query: string) => void;
  items: InventoryItem[];
}

export function InventoryFilters({
  types,
  rarities,
  selectedType,
  selectedRarities,
  sortBy,
  search,
  onTypeChange,
  onRarityToggle,
  onSortChange,
  onSearchChange,
  items
}: InventoryFiltersProps) {
  const activeFilters = useMemo(() => {
    const filters: string[] = [];
    if (selectedType !== "todos") filters.push(typeLabels[selectedType]);
    if (selectedRarities.size > 0) {
      const raritiesList = Array.from(selectedRarities)
        .sort()
        .map((value) => rarityLabels[value]);
      filters.push(...raritiesList);
    }
    if (search.trim()) filters.push(`“${search.trim()}”`);
    filters.push(sortBy === "recientes" ? "Recientes" : "Rareza");
    return filters;
  }, [selectedRarities, selectedType, search, sortBy]);

  return (
    <section className="mx-auto flex w-full max-w-md flex-col gap-4 px-5">
      <div className="flex items-center justify-between text-white/70">
        <div>
          <h2 className="text-lg font-semibold text-white">Inventario</h2>
          <p className="text-sm text-white/50">
            Encuentra ítems al instante con filtros de precisión.
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5">
          <FilterIcon className="h-5 w-5 text-white/50" />
        </div>
      </div>

      <div className="backdrop-glass rounded-3xl p-4">
        <div className="grid grid-cols-4 gap-2 text-sm">
          <button
            type="button"
            onClick={() => onTypeChange("todos")}
            className={`rounded-2xl px-3 py-2 text-xs font-semibold transition ${
              selectedType === "todos"
                ? "bg-croody/90 text-white shadow-lg"
                : "bg-white/5 text-white/70"
            }`}
          >
            Todo
          </button>
          {types.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onTypeChange(type)}
              className={`rounded-2xl px-3 py-2 text-xs font-semibold capitalize transition ${
                selectedType === type
                  ? "bg-croody/90 text-white shadow-lg"
                  : "bg-white/5 text-white/70"
              }`}
            >
              {typeLabels[type]}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {rarities.map((rarity) => {
            const isActive = selectedRarities.has(rarity);
            return (
              <button
                key={rarity}
                type="button"
                onClick={() => onRarityToggle(rarity)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  isActive
                    ? "border-luks-400 bg-luks-400/20 text-luks-100"
                    : "border-white/10 bg-white/5 text-white/60"
                }`}
              >
                {rarityLabels[rarity]}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <button
            type="button"
            onClick={() => onSortChange("recientes")}
            className={`rounded-2xl px-3 py-2 font-semibold transition ${
              sortBy === "recientes"
                ? "bg-white/90 text-black shadow-lg"
                : "bg-white/5 text-white/70"
            }`}
          >
            Más recientes
          </button>
          <button
            type="button"
            onClick={() => onSortChange("rareza")}
            className={`rounded-2xl px-3 py-2 font-semibold transition ${
              sortBy === "rareza"
                ? "bg-white/90 text-black shadow-lg"
                : "bg-white/5 text-white/70"
            }`}
          >
            Por rareza
          </button>
        </div>

        <label className="mt-4 flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-2">
          <input
            type="search"
            placeholder="Buscar…"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="w-full bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-wide text-white/40">
        {activeFilters.map((filter) => (
          <span key={filter} className="rounded-full bg-white/5 px-3 py-1">
            {filter}
          </span>
        ))}
        <span className="rounded-full bg-white/5 px-3 py-1">
          Ítems: {items.length}
        </span>
      </div>
    </section>
  );
}
