import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-router-dom';
import profileImage from '../assets/Foto2027.jpeg';

const technologies = [
  'HTML', 'CSS', 'JavaScript', 'React', 'React Native', 'Ionic', 'Angular', 'Flutter',
  'Node.js', '.NET', 'Java Spring Boot', 'Docker', 'TypeScript', 'Python',
  'SQL Server', 'MongoDB', 'PostgreSQL', 'Git',
  'Visual Studio Code', 'IntelliJ IDEA', 'Postman', 'NetBeans', 'Android Studio',
];

export default function HomePage() {
  return (
    <>
      <section className="hero card">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="eyebrow">Portafolio profesional</p>
          <h1>El trabajo bien hecho, desarrollador Full Stack.</h1>
          <TypeAnimation sequence={technologies.flatMap((technology) => [technology, 1200])} wrapper="span" speed={50} repeat={Infinity} className="typed-text" />
          <p className="lead">Soy Zimri López, técnico en informática y estudiante universitario, con tres años de experiencia práctica en desarrollo web y móvil. Desarrollo aplicaciones con enfoque en la usabilidad, la integración de servicios y la escritura de código claro y mantenible.</p>
          <div className="action-row">
            <Link className="button primary" to="/projects">Ver proyectos</Link>
            <Link className="button secondary" to="/contact">Contactar</Link>
          </div>
        </motion.div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}>
          <div className="profile-card">
            <img src={profileImage} alt="Zimri López" />
            <div className="profile-meta">
              <h2>Zimri López</h2>
              <p>Desarrollador Full Stack</p>
              <span>Guatemala · 21 años</span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="grid-2">
        <article className="card">
          <p className="eyebrow">Resumen</p>
          <h2>Soluciones reales, diseño moderno y enfoque profesional.</h2>
          <p>Esta sección funciona como puerta de entrada a mi perfil: presento mi visión, mi experiencia y el tipo de proyectos que desarrollo.</p>
        </article>
        <article className="card">
          <p className="eyebrow">Enfoque</p>
          <ul className="simple-list">
            <li>Diseño de interfaces adaptables a distintos tamaños de pantalla</li>
            <li>Desarrollo de APIs y validación de datos</li>
            <li>Integración de servicios en aplicaciones web y móviles</li>
          </ul>
        </article>
      </section>
    </>
  );
}
