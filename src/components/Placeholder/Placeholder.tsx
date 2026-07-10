import styles from "./Placeholder.module.scss";

interface PlaceholderProps {
  /** Small label inside the frame. Defaults to 商品写真. */
  label?: string;
  /** Caption under the label, e.g. the product category. */
  caption?: string;
  /** CSS aspect-ratio, e.g. "4 / 5". */
  ratio?: string;
  className?: string;
}

/**
 * A designed stand-in for photography we don't have yet.
 * Adapts to the surrounding theme via `currentColor`, so it reads correctly
 * on both the washi site and the dark gourmet template.
 */
export default function Placeholder({
  label = "商品写真",
  caption,
  ratio = "4 / 5",
  className = "",
}: PlaceholderProps) {
  return (
    <div
      className={`${styles.ph} ${className}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={caption ? `${label} — ${caption}` : label}
    >
      <span className={styles.ph__mark} aria-hidden="true" />
      <span className={styles.ph__label}>{label}</span>
      {caption && <span className={styles.ph__caption}>{caption}</span>}
    </div>
  );
}
