"use client";

import { Link } from "react-router-dom";
import { store } from "@/data/businesses";
import styles from "./Footer.module.scss";

const cols = [
  {
    heading: "商品",
    links: [
      { to: "/products", label: "商品一覧" },
      { to: "/products?cat=seasonal", label: "季節商品" },
      { to: "/products?cat=gift", label: "ギフト" },
    ],
  },
  {
    heading: "ご案内",
    links: [
      { to: "/news", label: "お知らせ" },
      { to: "/store", label: "店舗情報" },
      { to: "/contact", label: "お問い合わせ" },
    ],
  },
  {
    heading: "ご利用案内",
    links: [
      { to: "/info/guide", label: "ご利用ガイド" },
      { to: "/info/faq", label: "よくあるご質問" },
      { to: "/info/tokushoho", label: "特定商取引法" },
      { to: "/info/privacy", label: "プライバシー" },
    ],
  },
];

const telHref = `tel:${store.location.tel.replace(/[^0-9+]/g, "")}`;

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <div className={styles.brand}>
          <p className={styles.brand__name}>{store.name}</p>
          <p className={styles.brand__reading}>{store.nameReading}</p>
          <p className={styles.brand__addr}>{store.location.address}</p>
          <p className={styles.brand__addr}>
            TEL <a href={telHref} className={styles.brand__tel}>{store.location.tel}</a> / {store.location.hours}
          </p>
          <p className={styles.brand__addr}>{store.location.closed}</p>
        </div>

        <div className={styles.links}>
          {cols.map((col) => (
            <nav key={col.heading} className={styles.links__col} aria-label={col.heading}>
              <p className={styles.links__heading}>{col.heading}</p>
              {col.links.map((l) => (
                <Link key={l.label} to={l.to} className={styles.links__link}>
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
      </div>

      <p className={styles.copy}>© {store.name}</p>
    </footer>
  );
}
