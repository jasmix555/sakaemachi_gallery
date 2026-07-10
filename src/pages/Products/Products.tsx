"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaMagnifyingGlass } from "react-icons/fa6";
import PageHead from "@/components/PageHead";
import Seo from "@/components/Seo";
import ProductCard from "@/components/ProductCard";
import { categories, products, type CategoryKey } from "@/data/businesses";
import styles from "./Products.module.scss";

type Filter = "all" | "popular" | CategoryKey;
type Sort = "recommended" | "price-asc" | "price-desc" | "name";

const chips: { key: Filter; label: string }[] = [
  { key: "all", label: "すべて" },
  { key: "popular", label: "人気商品" },
  ...categories.map((c) => ({ key: c.key as Filter, label: c.label })),
];

const sorts: { key: Sort; label: string }[] = [
  { key: "recommended", label: "おすすめ順" },
  { key: "price-asc", label: "価格が安い順" },
  { key: "price-desc", label: "価格が高い順" },
  { key: "name", label: "名前順" },
];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const filter = (params.get("cat") as Filter) || "all";
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("recommended");
  const searchRef = useRef<HTMLInputElement>(null);

  // Focus the search field when arriving via the 検索 shortcut.
  useEffect(() => {
    if (params.get("focus") === "search") searchRef.current?.focus();
  }, [params]);

  const setFilter = (key: Filter) => {
    if (key === "all") params.delete("cat");
    else params.set("cat", key);
    setParams(params, { replace: true });
  };

  // Drag-to-scroll the category pills with a mouse (touch swipes natively).
  const chipsRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: false });

  const onChipsPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = chipsRef.current;
    if (!el) return;
    drag.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
  };
  const onChipsPointerMove = (e: React.PointerEvent) => {
    const el = chipsRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.startLeft - dx;
  };
  const endChipsDrag = () => {
    drag.current.down = false;
  };

  const results = useMemo(() => {
    let list = products.filter((p) => {
      if (filter === "popular") return p.popular;
      if (filter !== "all") return p.category === filter;
      return true;
    });

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((p) =>
        [p.name, p.shortDesc, ...(p.tags ?? [])].join(" ").toLowerCase().includes(q)
      );
    }

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name, "ja"));
    else sorted.sort((a, b) => Number(b.popular ?? false) - Number(a.popular ?? false));
    return sorted;
  }, [filter, query, sort]);

  return (
    <>
      <Seo title="商品一覧" description="丹波の棚田米・有馬山椒ちりめん・淡路島の季節のジャムなど、兵庫の旬と作り手の手仕事をお届けします。" />
      <PageHead title="商品一覧" en="PRODUCTS" sub="六甲・淡路・丹波の旬と、作り手の手仕事をお届けします。" />

      <div className={styles.page}>
        {/* Search */}
        <div className={styles.search}>
          <FaMagnifyingGlass className={styles.search__icon} aria-hidden="true" />
          <input
            ref={searchRef}
            type="search"
            className={styles.search__input}
            placeholder="商品を検索"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="商品を検索"
          />
        </div>

        {/* Category pills (drag / swipe to scroll) */}
        <div
          className={styles.chips}
          role="group"
          aria-label="カテゴリー"
          ref={chipsRef}
          onPointerDown={onChipsPointerDown}
          onPointerMove={onChipsPointerMove}
          onPointerUp={endChipsDrag}
          onPointerLeave={endChipsDrag}
        >
          {chips.map((c) => (
            <button
              key={c.key}
              className={`${styles.chip} ${filter === c.key ? styles.isActive : ""}`}
              onClick={() => {
                if (drag.current.moved) return; // ignore click that ended a drag
                setFilter(c.key);
              }}
              aria-pressed={filter === c.key}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Result count + sort */}
        <div className={styles.toolbar}>
          <p className={styles.count}>{results.length}件の商品</p>
          <label className={styles.sort}>
            <span className={styles.sort__label}>並び替え</span>
            <select
              className={styles.sort__select}
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              {sorts.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {results.length > 0 ? (
          <div className={styles.grid}>
            {results.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <p className={styles.empty__title}>該当する商品が見つかりませんでした</p>
            <p className={styles.empty__sub}>
              検索キーワードやカテゴリーを変えてお試しください。
            </p>
            <button
              className={styles.empty__reset}
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
            >
              すべての商品を表示
            </button>
          </div>
        )}
      </div>
    </>
  );
}
