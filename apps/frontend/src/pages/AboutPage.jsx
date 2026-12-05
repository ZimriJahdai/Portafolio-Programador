import desarrollandoImage from '../assets/Desarrollando.png';
import { FaCode, FaMobileAlt, FaServer } from 'react-icons/fa';

const skills = [
  { label: 'React', percent: '85%' },
  { label: 'React Native', percent: '80%' },
  { label: 'JavaScript', percent: '85%' },
  { label: 'Node.js', percent: '85%' },
  { label: 'C#/.NET', percent: '85%' },
  { label: 'Java Spring Boot', percent: '85%' },
  { label: 'MySQL / SQL Server', percent: '85%' },
  { label: 'MongoDB / PostgreSQL', percent: '85%' },
  { label: 'HTML & CSS', percent: '90%' },
  { label: 'Docker', percent: '85%' },
  { label: 'Ionic', percent: '85%' },
  { label: 'Angular', percent: '85%' },
  { label: 'Flutter', percent: '85%' },
  { label: 'TypeScript', percent: '85%' },
  { label: 'Python', percent: '85%' },
];

export default function AboutPage() {
  return (
    <>
      <section className="card about-hero">
        <div className="about-hero-content">
          <p className="eyebrow">Acerca de mí</p>
          <h2>Construyo aplicaciones que resuelven problemas reales.</h2>
          <p>Soy desarrollador full-stack y creo aplicaciones web y móviles que simplifican tareas y apoyan los procesos de negocio. Trabajo desde la definición de requisitos hasta la implementación, combinando interfaces fáciles de usar, servicios que conectan sistemas y una estructura de código que facilita el mantenimiento. Más abajo, en <a href="#habilidades">Habilidades</a>, puedes consultar las tecnologías y herramientas que utilizo.</p>
        </div>
        <div className="about-hero-image">
          <img src={desarrollandoImage} alt="Desarrollando" />
        </div>
      </section>

      <section className="card">
        <p className="eyebrow">Perfil</p>
        <h3>Lo que ofrezco</h3>
        <p>Desarrollo aplicaciones web y móviles alineadas con los procesos de cada empresa. Convierto requisitos de negocio en interfaces claras, APIs e integraciones de datos, con una estructura de código que facilita el mantenimiento y la incorporación de nuevas funcionalidades.</p>
      </section>

      <section id="habilidades" className="card">
        <p className="eyebrow">Habilidades</p>
        <h2>Tecnologías y herramientas que manejo</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill.label} className="skill-card">
              <div className="skill-row"><strong>{skill.label}</strong><span>{skill.percent}</span></div>
              <div className="bar-track"><div className="bar-fill" style={{ width: skill.percent }} /></div>
            </div>
          ))}
          <div className="skill-card">
            <div className="skill-row"><strong>IDEs</strong></div>
            <p>Visual Studio Code, Android Studio, IntelliJ IDEA, Postman y NetBeans.</p>
          </div>
          <div className="skill-card">
            <div className="skill-row"><strong>Versionamiento</strong></div>
            <p>Git</p>
          </div>
        </div>
      </section>

      <section className="grid-3">
        <article className="card mini-card"><FaCode className="icon" /><h3>Frontend</h3><p>Diseño y desarrollo interfaces claras que se adaptan a distintos dispositivos y facilitan la navegación.</p></article>
        <article className="card mini-card"><FaServer className="icon" /><h3>Backend</h3><p>Desarrollo servicios que aplican reglas de negocio, validan datos e integran aplicaciones con otros sistemas.</p></article>
        <article className="card mini-card"><FaMobileAlt className="icon" /><h3>Mobile</h3><p>Desarrollo aplicaciones móviles con flujos sencillos, tiempos de respuesta ágiles e interfaces adaptadas al uso táctil.</p></article>
      </section>

      <section className="card">
        <p className="eyebrow">Currículum</p>
        <h2>Educación, práctica y trayectoria</h2>
        <p className="small-note">
          Mi recorrido combina una base sólida en informática, experiencia práctica en proyectos reales y una forma de trabajar orientada a resolver problemas con soluciones claras, funcionales y escalables.
        </p>
        <a className="button primary" href="/CV-Zimri-Lopez.pdf" download="CV-Zimri-Lopez.pdf">
          Descargar currículum
        </a>
        <div className="timeline-grid">
          <div>
            <h3>Educación</h3>
            <ul>
              <li>Técnico en Informática, Fundación Kinal, con formación enfocada en programación, lógica computacional y desarrollo de software.</li>
              <li>Base sólida en desarrollo web, aplicaciones móviles y manejo de datos para crear soluciones útiles.</li>
              <li>Enfoque continuo en aprender tecnologías modernas y aplicarlas de forma práctica en proyectos concretos.</li>
            </ul>
          </div>
          <div>
            <h3>Experiencia</h3>
            <ul>
              <li>Prácticas profesionales de tres meses en Fundación Génesis Empresarial como auxiliar de bases de datos. Realicé tareas de normalización de tablas y trabajé con índices, disparadores (triggers) y procedimientos almacenados.</li>
              <li>Desarrollo de aplicaciones con React, React Native, Node.js, .NET y Java Spring Boot.</li>
              <li>Participación en proyectos para restaurantes, banca y peluquería, con énfasis en funcionalidad, organización y experiencia de usuario.</li>
              <li>Práctica en integración de bases de datos, consumo de APIs, control de versiones con Git y uso de herramientas como Docker.</li>
              <li>Enfoque en construir soluciones bien estructuradas, fáciles de mantener y preparadas para crecer con el negocio.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
