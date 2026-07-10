"use client";

import { useState } from "react";
import PageHead from "@/components/PageHead";
import Seo from "@/components/Seo";
import { news, type NewsItem } from "@/data/businesses";
import styles from "./News.module.scss";

type Cat = "all" | NewsItem["category"];
const cats: { key: Cat; label: string }[] = [
  { key: "all", label: "すべて" },
  { key: "お知らせ", label: "お知らせ" },
  { key: "新商品", label: "新商品" },
  { key: "季節", label: "季節" },
];

export default function News() {
  const [cat, setCat] = useState<Cat>("all");
  const list = cat === "all" ? news : news.filter((n) => n.category === cat);

  return (
    <>
      <Seo title="お知らせ" description="新商品や季節の便り、営業のご案内をお届けします。" />
      <PageHead title="お知らせ" en="NEWS" sub="新商品や季節の便り、営業のご案内をお届けします。" />

      <div className={styles.page}>
        <div className={styles.filter} role="group" aria-label="お知らせの種類">
          {cats.map((c) => (
            <button
              key={c.key}
              className={`${styles.filter__chip} ${cat === c.key ? styles.isActive : ""}`}
              onClick={() => setCat(c.key)}
              aria-pressed={cat === c.key}
            >
              {c.label}
            </button>
          ))}
        </div>

        <ul className={styles.list}>
          {list.map((n) => (
            <li key={n.id} className={styles.item}>
              <div className={styles.item__meta}>
                <span className={styles.item__date}>{n.date}</span>
                <span className={styles.item__tag}>{n.category}</span>
              </div>
              <h2 className={styles.item__title}>{n.title}</h2>
              <p className={styles.item__body}>{n.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
