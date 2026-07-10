"use client";

import { Link } from "react-router-dom";
import { useUI } from "@/context/UIContext";
import { categoryLabel, type Product } from "@/data/businesses";
import { yen } from "@/lib/format";
import styles from "./ProductCard.module.scss";

export default function ProductCard({ product }: { product: Product }) {
  const { openQuickView } = useUI();

  return (
    <article className={styles.card}>
      <Link to={`/products/${product.slug}`} className={styles.card__link}>
        <div className={styles.card__media}>
          <img src={product.image} alt={product.name} loading="lazy" />
          {product.badges && product.badges.length > 0 && (
            <div className={styles.card__badges}>
              {product.badges.map((b) => (
                <span key={b} className={styles.card__badge}>
                  {b}
                </span>
              ))}
            </div>
          )}
          {!product.available && <span className={styles.card__sold}>品切れ</span>}
        </div>

        <div className={styles.card__info}>
          <p className={styles.card__cat}>{categoryLabel(product.category)}</p>
          <h3 className={styles.card__name}>{product.name}</h3>
          <p className={styles.card__desc}>{product.shortDesc}</p>
          <div className={styles.card__foot}>
            <span className={styles.card__price}>{yen(product.price)}</span>
            <span
              className={`${styles.card__stock} ${
                product.available ? styles["card__stock--in"] : styles["card__stock--out"]
              }`}
            >
              {product.available ? "在庫あり" : "品切れ"}
            </span>
          </div>
        </div>
      </Link>

      <button
        className={styles.card__add}
        onClick={() => openQuickView(product)}
        disabled={!product.available}
      >
        {product.available ? "カートに追加" : "品切れ"}
      </button>
    </article>
  );
}
