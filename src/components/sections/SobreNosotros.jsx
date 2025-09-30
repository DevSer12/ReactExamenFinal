import React from 'react';
import './SobreNosotros.css';
import aboutUsBg from '/src/assets/img/about-us-bg.png'; // Imagen de fondo
import manifestoImage from '/src/assets/img/manifesto-image.webp'; // Imagen para la sección del manifiesto

const AboutUs = () => {
  return (
    <div className="about-us-container">
      {/* Sección Hero con imagen de fondo */}
      <section className="about-us-hero" style={{ backgroundImage: `url(${aboutUsBg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h4>SOBRE NOSOTROS</h4>
          <h1>Reinventamos el cuidado veterinario desde el amor por las mascotas</h1>
        </div>
      </section>

      {/* Sección del Manifiesto */}
      <section className="manifesto-section">
        <div className="manifesto-content">
          <div className="manifesto-text">
            <h1><span className="highlight-blue">Nuestro manifiesto</span></h1>
            <p className="manifesto-paragraph">
              Las mascotas son uno más de la familia y por eso en HeyVet tenemos una misión: 
              <strong> construir un mundo donde más mascotas disfruten del bienestar integral y el cuidado que se merecen</strong>.
            </p>
            <p className="manifesto-paragraph">
              Por ello, vamos a <strong>reinventar el sector veterinario</strong> creando una red integrada de salud donde la pasión por cuidar, 
              la excelencia médica y la innovación se unen para ofrecer una atención veterinaria con los más altos estándares de calidad.
            </p>
            <p className="manifesto-paragraph">
              Creemos en una industria veterinaria honesta y transparente, guiada por el amor por las mascotas, la empatía por sus familias 
              y el desarrollo profesional de nuestros veterinarios. <strong>En HeyVet, estamos comprometidos a poner siempre a las mascotas 
              y a sus familias en primer lugar.</strong>
            </p>
            <p className="manifesto-paragraph">
              Si también sueñas con cambiar el mundo para que las mascotas disfruten del bienestar que se merecen por ser parte de nuestra familia, 
              ¡únete a nuestra comunidad!
            </p>
          </div>
          <div className="manifesto-image">
            <img src={manifestoImage} alt="Manifiesto HeyVet" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;