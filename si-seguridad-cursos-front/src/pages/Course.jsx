import { Link, useParams } from "react-router-dom";
import styles from "../styles/Course.module.css";

export default function Course() {
  const { id } = useParams();

  const courseData = {
    1: {
      title: "Seguridad e Higiene",
      pdf: "https://drive.google.com/file/d/1UP8sAz7GGTY2lxykLCvQxbn6T533_jjB/view?usp=sharing",
      form: "https://forms.gle/LeM2wtGkY6njuVFB6",
    },
    2: { title: "Primeros Auxilios", pdf: "#", form: "#" },
    3: { title: "Manejo de Extintores", pdf: "#", form: "#" },
    4: { title: "Evacuación y Emergencias", pdf: "#", form: "#" },
  };

  const course = courseData[id];
  if (!course) return <p>Curso no encontrado.</p>;

  return (
    <main className={styles.courseContent}>
      <header className={styles.pageHeader}>
        <h1>Curso {id}: {course.title}</h1>
        <Link to="/" className={styles.btnBack}>← Volver a la Lista de Cursos</Link>
      </header>

      <section className={styles.sectionBox}>
        <h2>¿Por qué es necesario este curso?</h2>
        <p>Este curso te permitirá adquirir los conocimientos fundamentales sobre {course.title}.</p>
      </section>

      <section className={styles.sectionBox}>
        <h2>📚 Material de Estudio</h2>
        <a href={course.pdf} target="_blank" className={styles.btnPrimary}>Ver Material PDF</a>
      </section>

      <section className={styles.sectionBox}>
        <h2>📝 Examen Final</h2>
        <a href={course.form} target="_blank" className={`${styles.btnPrimary} ${styles.btnMorado}`}>Ir al Examen Final</a>
      </section>
    </main>
  );
}
