import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./Carousel.css";

const slides = [
  {
    id: 1,
    image: "/src/assets/img/carousel-1.png",
    title: "Reinventamos la experiencia veterinaria desde el amor por las mascotas",
  },
  {
    id: 2,
    image: "/src/assets/img/carousel-2.png",
    title: "Reinventamos la experiencia veterinaria desde el amor por las mascotas",
  },
];

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="carousel-container">
      <div className="carousel">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="slide-content">
              <h1>{slide.title}</h1>
              <a 
                href="https://wa.me/51955785805" 
                className="whatsapp-button"
                target="_blank" 
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="whatsapp-icon" />
                <span>Agendar tu cita</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}