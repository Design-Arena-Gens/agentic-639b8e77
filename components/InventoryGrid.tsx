import type { InventoryItem } from "@/lib/data";
import { rarityLabels, typeLabels } from "@/lib/data";

interface InventoryGridProps {
  items: InventoryItem[];
}

function rarityBadgeColor(rarity: InventoryItem["rarity"]) {
  switch (rarity) {
    case "legendario":
      return "from-[#ffd36c] to-[#ff8c42] text-[#261600]";
    case "epico":
      return "from-[#c77dff] to-[#7b2cbf] text-white";
    case "raro":
      return "from-[#74c0fc] to-[#4263eb] text-white";
    case "comun":
      return "from-[#ced4da] to-[#868e96] text-[#16191f]";
    default:
      return "from-white to-white text-black";
  }
}

export function InventoryGrid({ items }: InventoryGridProps) {
  return (
    <div className="mx-auto mt-2 flex w-full max-w-md flex-col gap-4 px-5 pb-20">
      {items.length === 0 ? (
        <div className="backdrop-glass rounded-3xl p-10 text-center text-white/60">
          No encontramos ítems con estos filtros. Ajusta tu búsqueda.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {items.map((item) => (
            <article
              key={item.id}
              className="backdrop-glass relative overflow-hidden rounded-3xl p-4"
            >
              <div className="flex items-start gap-4">
                <div className="relative h-14 w-14 shrink-0 rounded-2xl bg-white/5">
                  <div className="absolute inset-0 rounded-2xl bg-radial-grid opacity-80" />
                  <div className="absolute inset-1 rounded-[18px] bg-gradient-to-br from-white/10 to-black/50" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-white">{item.name}</h3>
                    <span
                      className={`rounded-full bg-gradient-to-r px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${rarityBadgeColor(
                        item.rarity
                      )}`}
                    >
                      {rarityLabels[item.rarity]}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-white/60">{item.description}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wide text-white/40">
                    <span className="rounded-full bg-white/5 px-2 py-1">
                      {typeLabels[item.type]}
                    </span>
                    <span className="rounded-full bg-white/5 px-2 py-1">
                      {new Date(item.acquiredAt).toLocaleDateString("es-ES", {
                        day: "2-digit",
                        month: "short"
                      })}
                    </span>
                    {item.tags?.map((tag) => (
                      <span key={tag} className="rounded-full bg-white/5 px-2 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
