"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, easeOut } from "framer-motion";
import { FaXmark, FaMinus, FaPlus, FaCartShopping, FaArrowRight } from "react-icons/fa6";
import Button from "@/components/Button";
import { categoryLabel, type Product } from "@/data/businesses";
import { yen } from "@/lib/format";
import styles from "./QuickView.module.scss";

interface Props {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product, qty: number) => void;
}

export default function QuickView({ product, onClose, onAdd }: Props) {
  return (
    <AnimatePresence>
      {product && <Inner key={product.slug} product={product} onClose={onClose} onAdd={onAdd} />}
    </AnimatePresence>
  );
}

function Inner({ product, onClose, onAdd }: { product: Product; onClose: () => void; onAdd: Props["onAdd"] }) {
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const details: [string, string | undefined][] = [
    ["原材料", product.ingredients],
    ["生産者", product.producer],
    ["季節", product.seasonalNote],
  ];

  return (
    <motion.div
      className={styles.backdrop}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
    >
      <motion.div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        initial={{ opacity: 0, y: 28, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.99 }}
        transition={{ duration: 0.3, ease: easeOut }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.close} onClick={onClose} aria-label="閉じる">
          <FaXmark />
        </button>

        <div className={styles.media}>
          <img src={product.image} alt={product.name} />
          {product.badges && product.badges.length > 0 && (
            <div className={styles.badges}>
              {product.badges.map((b) => (
                <span key={b} className={styles.badge}>
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className={styles.body}>
          <div className={styles.scroll}>
            <p className={styles.cat}>{categoryLabel(product.category)}</p>
            <h2 className={styles.name}>{product.name}</h2>
            <p className={styles.price}>
              {yen(product.price)}
              <span>（税込）</span>
            </p>
            <p className={styles.desc}>{product.shortDesc}</p>

            <dl className={styles.details}>
              {details
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className={styles.details__row}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
            </dl>
          </div>

          <div className={styles.foot}>
            {product.available ? (
              <>
                <div className={styles.qtyRow}>
                  <span className={styles.qtyRow__label}>数量</span>
                  <div className={styles.qty}>
                    <button className={styles.qty__btn} onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="数量を減らす">
                      <FaMinus />
                    </button>
                    <span className={styles.qty__num} aria-live="polite">
                      {qty}
                    </span>
                    <button className={styles.qty__btn} onClick={() => setQty((q) => q + 1)} aria-label="数量を増やす">
                      <FaPlus />
                    </button>
                  </div>
                </div>

                <Button variant="primary" full onClick={() => onAdd(product, qty)}>
                  <FaCartShopping />
                  カートに追加
                </Button>
              </>
            ) : (
              <p className={styles.sold}>ただいま品切れ中です</p>
            )}

            <Button
              variant="outline"
              full
              onClick={() => {
                onClose();
                navigate(`/products/${product.slug}`);
              }}
            >
              商品詳細を見る
              <FaArrowRight />
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
