"use client";

import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { InventoryFilters } from "@/components/InventoryFilters";
import { InventoryGrid } from "@/components/InventoryGrid";
import {
  inventory,
  rarityOrder,
  typeLabels,
  type InventoryItem,
  type ItemType,
  type ItemRarity
} from "@/lib/data";

export default function HomePage() {
  const [selectedType, setSelectedType] = useState<ItemType | "todos">("todos");
  const [selectedRarities, setSelectedRarities] = useState<Set<ItemRarity>>(new Set());
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"recientes" | "rareza">("recientes");

  const filteredItems = useMemo(() => {
    let items: InventoryItem[] = [...inventory];

    if (selectedType !== "todos") {
      items = items.filter((item) => item.type === selectedType);
    }

    if (selectedRarities.size > 0) {
      items = items.filter((item) => selectedRarities.has(item.rarity));
    }

    if (search.trim()) {
      const query = search.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    if (sortBy === "recientes") {
      items.sort((a, b) => (a.acquiredAt < b.acquiredAt ? 1 : -1));
    } else {
      items.sort((a, b) => rarityOrder[b.rarity] - rarityOrder[a.rarity]);
    }

    return items;
  }, [search, selectedRarities, selectedType, sortBy]);

  const toggleRarity = (rarity: ItemRarity) => {
    setSelectedRarities((prev) => {
      const next = new Set(prev);
      if (next.has(rarity)) {
        next.delete(rarity);
      } else {
        next.add(rarity);
      }
      return next;
    });
  };

  const inventoryTypes = useMemo(() => {
    return Array.from(new Set(inventory.map((item) => item.type)));
  }, []);

  const inventoryRarities = useMemo(() => {
    return Array.from(new Set(inventory.map((item) => item.rarity)));
  }, []);

  const luksBalance = 48250;

  return (
    <main className="relative flex min-h-screen flex-col items-center bg-[#06070a] pb-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(92,107,247,0.28),transparent_60%),radial-gradient(circle_at_bottom,rgba(157,215,25,0.18),transparent_55%)]" />
      <Header luks={luksBalance} />
      <section className="mx-auto mt-4 w-full max-w-md px-5 text-white/60">
        <div className="backdrop-glass flex flex-col gap-2 rounded-3xl px-5 py-6 text-sm">
          <p className="text-base font-semibold text-white">
            Ecosistema Buddy
          </p>
          <p>
            Todas tus cajas, sobres y cofres viven aquí. Organizados como en una
            bóveda, listos para equipar o compartir.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px] uppercase tracking-wider text-white/40">
            {inventoryTypes.map((type) => (
              <span key={type} className="rounded-full bg-white/5 px-3 py-1">
                {typeLabels[type]}
              </span>
            ))}
          </div>
        </div>
      </section>
      <InventoryFilters
        types={inventoryTypes}
        rarities={inventoryRarities}
        selectedType={selectedType}
        selectedRarities={selectedRarities}
        sortBy={sortBy}
        search={search}
        onTypeChange={setSelectedType}
        onRarityToggle={toggleRarity}
        onSortChange={setSortBy}
        onSearchChange={setSearch}
        items={filteredItems}
      />
      <InventoryGrid items={filteredItems} />
    </main>
  );
}
