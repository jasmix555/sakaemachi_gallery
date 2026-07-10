"use client";

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaMinus, FaPlus } from "react-icons/fa6";
import Button from "@/components/Button";
import Seo from "@/components/Seo";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { getProduct, getRelated, categoryLabel } from "@/data/businesses";
import { yen } from "@/lib/format";
import styles from "./ProductDetail.module.scss";

export default function ProductDetail() {
  const { slug = "" } = useParams();
  const product = getProduct(slug);
  const { add } = useCart();
  const { notifyCart } = useUI();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className={styles.missing}>
        <Seo title="商品が見つかりません" />
        <p className={styles.missing__title}>商品が見つかりませんでした</p>
        <Button to="/products" variant="primary">
          商品一覧へ戻る
        </Button>
      </div>
    );
  }

  const related = getRelated(product, 3);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [product.image],
    description: product.shortDesc,
    category: categoryLabel(product.category),
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "JPY",
      availability: product.available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  const rows: [string, string | undefined][] = [
    ["原材料", product.ingredients],
    ["生産者", product.producer],
    ["季節", product.seasonalNote],
  ];

  return (
    <div className={styles.page}>
      <Seo title={product.name} description={product.shortDesc} jsonLd={productJsonLd} />

      <nav className={styles.crumb} aria-label="パンくず">
        <Link to="/products">商品一覧</Link>
        <span aria-hidden="true">›</span>
        <span>{product.name}</span>
      </nav>

      <div className={styles.top}>
        <div className={styles.media}>
          <img src={product.image} alt={product.name} />
          {!product.available && <span className={styles.media__sold}>品切れ</span>}
        </div>

        <div className={styles.info}>
          <p className={styles.info__cat}>{categoryLabel(product.category)}</p>
          <h1 className={styles.info__name}>{product.name}</h1>
          <p className={styles.info__price}>{yen(product.price)}<span>（税込）</span></p>

          <p
            className={`${styles.info__stock} ${
              product.available ? styles["info__stock--in"] : styles["info__stock--out"]
            }`}
          >
            {product.available ? "● 在庫あり" : "品切れ中"}
          </p>

          <p className={styles.info__desc}>{product.description}</p>

          {product.available && (
            <div className={styles.buy}>
              <div className={styles.qty}>
                <button
                  className={styles.qty__btn}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="数量を減らす"
                >
                  <FaMinus />
                </button>
                <span className={styles.qty__num} aria-live="polite">
                  {qty}
                </span>
                <button
                  className={styles.qty__btn}
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="数量を増やす"
                >
                  <FaPlus />
                </button>
              </div>

              <Button
                variant="primary"
                full
                onClick={() => {
                  add(product.slug, qty);
                  notifyCart(product, qty);
                }}
              >
                カートに入れる
              </Button>
            </div>
          )}

          <Button to="/contact" variant="ghost" full className={styles.contactBtn}>
            この商品について問い合わせる
          </Button>
        </div>
      </div>

      {/* Details */}
      <section className={styles.details}>
        <h2 className={styles.details__title}>商品情報</h2>
        <dl className={styles.details__list}>
          {rows
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k} className={styles.details__row}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
        </dl>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className={styles.related}>
          <h2 className={styles.related__title}>こちらもおすすめ</h2>
          <div className={styles.related__grid}>
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
