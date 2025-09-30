import React, { useState } from 'react';
import { FaWhatsapp, FaPlus, FaMinus } from 'react-icons/fa';
import './Servicios.css';
import serviciosBg from '/src/assets/img/servicios-bg.png';

const Servicios = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const servicios = [
    {
      title: "Consultas médicas",
      content: "Las consultas médicas nos ayudan a monitorear el estado de salud de tu mascota y detectar cualquier malestar o enfermedad por la que pueda estar atravesando. De ser necesario, nuestro equipo veterinario le brindará a tu mascota la atención y cuidados oportunos para facilitar su recuperación."
    },
    {
      title: "Consultas de especialidad",
      content: "Contamos con los mejores especialistas en diversas ramas de la medicina veterinaria. La medicina especializada facilita encontrar el diagnóstico específico y efectivo para mascotas con condiciones médicas complejas."
    },
    {
      title: "Exámenes complementarios",
      content: "Los exámenes complementarios contribuyen a la atención veterinaria y nos permiten conocer mejor el estado de salud de tu mascota. En algunos casos se indican pruebas de laboratorio, imagenología u otros, que nos facilitan llegar a un diagnóstico y con ello, brindar un tratamiento específico para tu engreído."
    },
    {
      title: "Vacunas",
      content: "Las vacunas son fundamentales como parte de la atención preventiva integral en la salud de nuestras mascotas a lo largo de su vida. Nos ayudan a prevenir y evitar complicaciones en las enfermedades más comunes y peligrosas en perros y gatos. En HeyVet, te ayudamos a crear un plan de vacunación personalizado según la edad, estilo de vida y entorno de tu engreído."
    },
    {
      title: "Sala de cuidados",
      content: "Cuando tu mascota necesita recuperarse de una enfermedad, un accidente o un procedimiento, te ofrecemos hospitalización con un equipo médico disponible las 24 horas, en espacios separados para perros y gatos para reducir el estrés de tu mascota durante su estancia."
    },
    {
      title: "Procedimientos",
      content: "Tenemos la mejor sala de procedimientos en el Perú. Nuestra sala de procedimientos está equipada con tecnología de vanguardia y múltiples sistemas de control de bioseguridad, reduciendo el riesgo de complicaciones post-quirúrgicas. Trabajamos con los mejores cirujanos veterinarios del país para garantizar el mejor cuidado de tu mascota."
    },
    {
      title: "Laboratorio",
      content: "Los análisis de laboratorio son esenciales para detectar enfermedades y sus posibles causas. Por eso, ofrecemos diferentes exámenes para monitorear la salud de tu mascota. Con equipos propios de marcas reconocidas, proporcionamos resultados de laboratorio en el menor tiempo posible, evitando demoras innecesarias en el diagnóstico."
    },
    {
      title: "Pruebas de imagenología",
      content: (
        <>
          En HeyVet, contamos con tecnología avanzada en imagenología que nos ayuda a identificar afecciones de salud de manera eficaz. Entre las pruebas que ofrecemos destacan:
          <ul>
            <li>Radiografía digital de alta definición</li>
            <li>Ecografía abdominal</li>
            <li>Ecocardiografía</li>
            <li>Ecografía gestacional</li>
            <li>Ecografía torácica</li>
            <li>Endoscopía y colonoscopía</li>
            <li>Tomografía y resonancia magnética</li>
          </ul>
        </>
      )
    },
    {
      title: "Anestesia y monitoreo constante",
      content: "En HeyVet, adaptamos el protocolo anestésico de acuerdo a las necesidades específicas de cada paciente. Con nuestros equipos avanzados podemos realizar diversos tipos de anestesia, incluyendo la inhalatoria. Nuestro compromiso es el monitoreo constante y riguroso de tu mascota durante los procedimientos y su recuperación, buscando su seguridad y bienestar en todo momento."
    },
    {
      title: "Emergencias 24 horas",
      content: "Cuando tu mascota nos necesite, queremos estar ahí para ayudar. Contamos con un laboratorio, una máquina de rayos X, un ecógrafo y una sala de procedimientos activos las 24 horas, los siete días de la semana."
    }
  ];

  return (
    <div className="servicios-container">
      {/* Sección Hero */}
      <section 
        className="servicios-hero" 
        style={{ backgroundImage: `url(${serviciosBg})` }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h4>NUESTROS SERVICIOS</h4>
          <h1>Todo lo que necesitas para el bienestar de tu mascota en un solo lugar</h1>
          <a 
            href="https://wa.me/51955785805" 
            className="whatsapp-button"
            target="_blank" 
            rel="noopener noreferrer"
          >
            <FaWhatsapp className="whatsapp-icon" />
            <span>Agenda una cita</span>
          </a>
        </div>
      </section>

      {/* Sección Acordeón */}
      <section className="servicios-accordion">
        <div className="accordion-container">
          <div className="accordion">
            {servicios.map((servicio, index) => (
              <div className="accordion-item" key={index}>
                <button
                  className={`accordion-header ${activeAccordion === index ? 'active' : ''}`}
                  onClick={() => toggleAccordion(index)}
                >
                  <div className="accordion-icon-container">
                    {activeAccordion === index ? (
                      <FaMinus className="accordion-icon" />
                    ) : (
                      <FaPlus className="accordion-icon" />
                    )}
                  </div>
                  <span className="accordion-title">{servicio.title}</span>
                </button>
                <div
                  className={`accordion-content ${activeAccordion === index ? 'show' : ''}`}
                >
                  <div className="accordion-body">
                    {typeof servicio.content === 'string' ? (
                      <p>{servicio.content}</p>
                    ) : (
                      servicio.content
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Servicios;