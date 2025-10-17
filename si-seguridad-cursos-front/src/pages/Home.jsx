import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import styles from "../styles/Home.module.css"; // Importar CSS Module

export default function Home() {
  const courses = [
    { id: 1, title: "Curso 1: Seguridad e Higiene", description: "Accede al material de estudio y al examen final." },
    { id: 2, title: "Curso 2: Primeros Auxilios", description: "Accede al material de estudio y al examen final." },
    { id: 3, title: "Curso 3: Manejo de Extintores", description: "Accede al material de estudio y al examen final." },
    { id: 4, title: "Curso 4: Evacuación y Emergencias", description: "Accede al material de estudio y al examen final." },
  ];

  return (
    <div className={styles.coursesContainer}>
      {courses.map((course) => (
        <Link key={course.id} to={`/curso/${course.id}`} className={styles.courseCardLink}>
          <CourseCard title={course.title} description={course.description} />
        </Link>
      ))}
    </div>
  );
}
