import styles from "./PageHead.module.scss";

export default function PageHead({ title, en, sub }: { title: string; en?: string; sub?: string }) {
  return (
    <div className={styles.head}>
      <div className={styles.head__inner}>
        {en && <p className={styles.head__en}>{en}</p>}
        <h1 className={styles.head__title}>{title}</h1>
        {sub && <p className={styles.head__sub}>{sub}</p>}
      </div>
    </div>
  );
}
