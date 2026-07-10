"use client";

import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import styles from "./Button.module.scss";

type Variant = "primary" | "light" | "outline" | "ghost";

interface Common {
  variant?: Variant;
  full?: boolean;
  className?: string;
  children: ReactNode;
}

type Props =
  | (Common & { to: string; href?: never; onClick?: never; type?: never; disabled?: never })
  | (Common & { href: string; to?: never; onClick?: never; type?: never; disabled?: never })
  | (Common & {
      to?: never;
      href?: never;
      onClick?: () => void;
      type?: "button" | "submit";
      disabled?: boolean;
    });

export default function Button(props: Props) {
  const { variant = "primary", full, className = "", children } = props;
  const cls = `${styles.btn} ${styles[`btn--${variant}`]} ${full ? styles["btn--full"] : ""} ${className}`;

  if ("to" in props && props.to) {
    return (
      <Link to={props.to} className={cls}>
        {children}
      </Link>
    );
  }
  if ("href" in props && props.href) {
    return (
      <a href={props.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={cls}
    >
      {children}
    </button>
  );
}
