import { useNavigate } from "react-router-dom";
import "./AboutSection.css";

export default function AboutSection() {
  const navigate = useNavigate();

  return (
    <section className="about-section">
      <div className="about-content">
        <h2>Sobre nosotros</h2>
        <p className="subtitle">Nos mueve el amor por las mascotas</p>
        <p className="description">
          En HeyVet tenemos un propósito: construir un mundo donde más mascotas disfruten de bienestar integral. Por eso, hemos desarrollado un nuevo modelo de cuidado veterinario, honesto y transparente, con tecnología de vanguardia y un equipo médico experto.
        </p>
        <button 
          className="learn-more-btn"
          onClick={() => navigate('/sobre-nosotros')}
        >
          Conoce más
        </button>
      </div>
      <div className="about-image">
        <img src="/src/assets/img/about-us.png" alt="Veterinario con mascota" />
      </div>
    </section>
  );
}