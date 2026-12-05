import styles from "./UserCard.module.css";
export default function UserCard({ name }: { name: string }) {
  return <div className={styles.card}>{name}</div>;
}
