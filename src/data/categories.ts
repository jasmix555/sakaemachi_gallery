// Product categories shown as filters in the listing.
import type { CategoryKey } from "./types";

export const categories: { key: CategoryKey; label: string }[] = [
  { key: "food", label: "食品" },
  { key: "drink", label: "飲料" },
  { key: "seasonal", label: "季節商品" },
  { key: "gift", label: "ギフト" },
];

export const categoryLabel = (key: CategoryKey) =>
  categories.find((c) => c.key === key)?.label ?? key;
