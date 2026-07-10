import Button from "@/components/Button";
import styles from "./NotFound.module.scss";

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>ページが見つかりませんでした</h1>
      <p className={styles.msg}>
        お探しのページは移動または削除された可能性があります。
      </p>
      <Button to="/" variant="primary">
        トップへ戻る
      </Button>
    </div>
  );
}
