"use client";

import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaCircleCheck } from "react-icons/fa6";
import styles from "./Toaster.module.scss";

export interface Toast {
  id: number;
  name: string;
  qty: number;
}

export default function Toaster({
  toasts,
  onDismiss,
}: {
  toasts: Toast[];
  onDismiss: (id: number) => void;
}) {
  return (
    <div className={styles.wrap} aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            className={styles.toast}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.28 }}
          >
            <FaCircleCheck className={styles.toast__icon} aria-hidden="true" />
            <div className={styles.toast__body}>
              <p className={styles.toast__title}>カートに追加しました</p>
              <p className={styles.toast__sub}>
                「{t.name}」を {t.qty}点
              </p>
              <Link to="/cart" className={styles.toast__link} onClick={() => onDismiss(t.id)}>
                カートを見る ▸
              </Link>
            </div>
            <button className={styles.toast__close} onClick={() => onDismiss(t.id)} aria-label="閉じる">
              ×
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
