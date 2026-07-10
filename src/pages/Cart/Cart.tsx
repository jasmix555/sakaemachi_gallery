"use client";

import { Link } from "react-router-dom";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa6";
import Button from "@/components/Button";
import { useCart } from "@/context/CartContext";
import { yen, shippingFor, SHIPPING_FREE_OVER } from "@/lib/format";
import styles from "./Cart.module.scss";

export default function Cart() {
  const { lines, count, subtotal, setQty, remove } = useCart();
  const shipping = shippingFor(subtotal);

  if (lines.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.empty__title}>カートに商品がありません</p>
        <p className={styles.empty__sub}>気になる商品をカートに入れてみてください。</p>
        <Button to="/products" variant="primary">
          商品を見る
        </Button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>カート</h1>

      <div className={styles.layout}>
        <ul className={styles.lines}>
          {lines.map(({ product, qty, lineTotal }) => (
            <li key={product.slug} className={styles.line}>
              <Link to={`/products/${product.slug}`} className={styles.line__media}>
                <img src={product.image} alt={product.name} />
              </Link>

              <div className={styles.line__body}>
                <Link to={`/products/${product.slug}`} className={styles.line__name}>
                  {product.name}
                </Link>
                <p className={styles.line__total}>{yen(lineTotal)}</p>
              </div>

              <div className={styles.line__controls}>
                <div className={styles.qty}>
                  <button
                    className={styles.qty__btn}
                    onClick={() => setQty(product.slug, qty - 1)}
                    aria-label={`${product.name}の数量を減らす`}
                  >
                    <FaMinus />
                  </button>
                  <span className={styles.qty__num}>{qty}</span>
                  <button
                    className={styles.qty__btn}
                    onClick={() => setQty(product.slug, qty + 1)}
                    aria-label={`${product.name}の数量を増やす`}
                  >
                    <FaPlus />
                  </button>
                </div>

                <button
                  className={styles.line__remove}
                  onClick={() => remove(product.slug)}
                  aria-label={`${product.name}を削除`}
                >
                  <FaTrash />
                  <span>削除</span>
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className={styles.summary}>
          <h2 className={styles.summary__title}>ご注文内容</h2>
          <dl className={styles.summary__rows}>
            <div>
              <dt>商品点数</dt>
              <dd>{count}点</dd>
            </div>
            <div>
              <dt>小計</dt>
              <dd>{yen(subtotal)}</dd>
            </div>
            <div>
              <dt>送料</dt>
              <dd>{shipping === 0 ? "無料" : yen(shipping)}</dd>
            </div>
          </dl>
          {shipping > 0 && (
            <p className={styles.summary__note}>
              あと{yen(SHIPPING_FREE_OVER - subtotal)}のお買い上げで送料無料になります。
            </p>
          )}
          <div className={styles.summary__total}>
            <span>合計</span>
            <span className={styles.summary__totalVal}>{yen(subtotal + shipping)}</span>
          </div>
          <Button to="/checkout" variant="primary" full>
            購入手続きへ進む
          </Button>
          <Link to="/products" className={styles.summary__cont}>
            買い物を続ける
          </Link>
        </aside>
      </div>
    </div>
  );
}
