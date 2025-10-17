// CourseCard.jsx
import styles from "../styles/CourseCard.module.css";

export default function CourseCard({ title, description }) {
  return (
    <div className={styles.card}>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
