import { FaLaptopCode } from 'react-icons/fa';
import { MdContactMail, MdSchool, MdWork } from 'react-icons/md';

export default function ContactPage() {
  return (
    <section className="card contact-card">
      <p className="eyebrow">Contacto</p>
      <h2>Conectemos para nuevas oportunidades</h2>
      <p>Estoy abierto a proyectos, prácticas y oportunidades de crecimiento profesional en desarrollo web y móvil.</p>

      <div className="info-grid">
        <div className="info-pill"><MdContactMail /> <strong>Teléfono:</strong> 3845-8615</div>
        <div className="info-pill"><MdContactMail /> <strong>Correo:</strong> <a href="mailto:zimrilopez2006@gmail.com">zimrilopez2006@gmail.com</a></div>
        <div className="info-pill"><MdSchool /> <strong>Educación:</strong> Técnico en Informática, Fundación Kinal</div>
        <div className="info-pill"><FaLaptopCode /> <strong>Experiencia:</strong> 3 años entregando soluciones web y móviles.</div>
        <div className="info-pill"><MdWork /> <strong>Enfoque:</strong> entregar productos funcionales, fáciles de mantener y listos para crecer.</div>
      </div>

      <div className="contact-actions">
        <a href="https://github.com/ZimriJahdai" target="_blank" rel="noopener noreferrer" className="button primary">
          Ver mi GitHub
        </a>
      </div>
    </section>
  );
}
