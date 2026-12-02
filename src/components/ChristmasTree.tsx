import styles from "./ChristmasTree.module.css";

export function ChristmasTree() {
  return (
    <span aria-hidden="true" className={styles.tree}>
      <span className={styles.star} />
      <span className={styles.branches} />
      <span className={styles.ornaments} />
    </span>
  );
}
