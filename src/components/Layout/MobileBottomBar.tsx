"use client";

import { Link, NavLink } from "react-router-dom";
import { FaBagShopping, FaMagnifyingGlass, FaPhone } from "react-icons/fa6";
import styles from "./MobileBottomBar.module.scss";

export default function MobileBottomBar() {
  const itemClass = ({ isActive }: { isActive: boolean }) =>
    `${styles.item} ${isActive ? styles.isActive : ""}`;

  return (
    <nav className={styles.bar} aria-label="クイックメニュー">
      <NavLink to="/products" end className={itemClass}>
        <FaBagShopping />
        <span>商品</span>
      </NavLink>

      {/* 検索 is an action (jump to search), not a section — plain link */}
      <Link to="/products?focus=search" className={styles.item}>
        <FaMagnifyingGlass />
        <span>検索</span>
      </Link>

      <NavLink to="/contact" className={itemClass}>
        <FaPhone />
        <span>問い合わせ</span>
      </NavLink>
    </nav>
  );
}
