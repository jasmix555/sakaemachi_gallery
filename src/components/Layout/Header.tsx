"use client";

import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaXmark, FaCartShopping } from "react-icons/fa6";
import { useCart } from "@/context/CartContext";
import { store } from "@/data/businesses";
import styles from "./Header.module.scss";

const links = [
  { to: "/products", label: "商品" },
  { to: "/news", label: "お知らせ" },
  { to: "/store", label: "店舗情報" },
  { to: "/store#access", label: "アクセス" },
  { to: "/contact", label: "お問い合わせ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { pathname } = useLocation();

  // close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link to="/" className={styles.logo} aria-label={`${store.name} トップへ`}>
          <span className={styles.logo__name}>{store.name}</span>
          <span className={styles.logo__reading}>{store.nameReading}</span>
        </Link>

        {/* Desktop navigation */}
        <nav className={styles.nav} aria-label="メインメニュー">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `${styles.nav__link} ${isActive && l.to === "/products" ? styles.isActive : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/cart" className={styles.cart} aria-label={`カート 商品${count}点`}>
            <FaCartShopping />
            {count > 0 && (
              <motion.span
                key={count}
                className={styles.cart__count}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 520, damping: 22 }}
              >
                {count}
              </motion.span>
            )}
          </Link>
          <Link to="/products" className={styles.orderCta}>
            ご注文
          </Link>
          <button
            className={styles.burger}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={open}
          >
            {open ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile full-screen menu — kept OUTSIDE <header> so it stays fixed to the
          viewport. backdrop-filter on the header would otherwise make the header the
          containing block, collapsing this menu to zero height. */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className={styles.menu}
            aria-label="モバイルメニュー"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l) => (
              <Link key={l.to} to={l.to} className={styles.menu__link}>
                {l.label}
              </Link>
            ))}
            <Link to="/products" className={styles.menu__cta}>
              商品を見る
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
